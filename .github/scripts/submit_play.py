#!/usr/bin/env python3
"""Submit the release asset; reuse an identical version after a failed edit."""
import hashlib
import json
import os
from pathlib import Path
import re

from google.oauth2 import service_account
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload


def main():
    tag = os.environ['TAG']
    match = re.fullmatch(r'v?(\d+\.\d+\.\d+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?)\+([1-9]\d*)', tag)
    if not match:
        raise ValueError('Play release tag must include a positive build number')
    version = int(match[2])
    package = 'sb.whu.luotopia'
    track = os.environ['PLAY_TRACK']
    bundle = Path('play') / f"luotopia-{match[1]}-{version}-android.aab"
    payload = json.loads(Path('play/play-release.json').read_text(encoding='utf-8'))
    credentials = service_account.Credentials.from_service_account_info(
        json.loads(os.environ['PLAY_SERVICE_ACCOUNT_JSON']),
        scopes=['https://www.googleapis.com/auth/androidpublisher'],
    )
    service = build('androidpublisher', 'v3', credentials=credentials, cache_discovery=False)
    edits = service.edits()
    edit_id = edits.insert(packageName=package, body={}).execute()['id']
    committed = False
    try:
        args = dict(packageName=package, editId=edit_id)
        with bundle.open('rb') as stream:
            digest = hashlib.file_digest(stream, 'sha256').hexdigest()
        bundles = edits.bundles().list(**args).execute().get('bundles', [])
        existing = next((item for item in bundles if int(item['versionCode']) == version), None)
        if existing:
            if existing.get('sha256', '').lower() != digest:
                raise ValueError('Play already has different bytes for this versionCode; publish a new build number')
            print(f'Reusing uploaded versionCode {version}')
        else:
            uploaded = edits.bundles().upload(
                **args, media_body=MediaFileUpload(str(bundle), mimetype='application/octet-stream', resumable=True),
            ).execute()
            if int(uploaded['versionCode']) != version:
                raise ValueError('AAB versionCode does not match the release tag')
        payload.update(versionCodes=[str(version)], status='completed')
        edits.tracks().update(**args, track=track, body={'releases': [payload]}).execute()
        edits.validate(**args).execute()
        edits.commit(**args).execute()
        committed = True
        print(f'Committed {tag} to Google Play track {track}')
    finally:
        if not committed:
            edits.delete(packageName=package, editId=edit_id).execute()


if __name__ == '__main__':
    main()
