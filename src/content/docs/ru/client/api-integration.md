---
title: "Интеграция API"
description: "Dio, Bearer JWT, customServerUrl"
sidebar:
  order: 9
  label: "Интеграция API"
---

## Соглашения

| Компонент | Расположение и поведение |
|---|---|
| Dio | `core/api/api_providers.dart` |
| OpenAPI | `core/api_client/`, для обмена данными курсов отдельно `packages/luotopia_course_api` |
| Вход в Luotopia | `features/luotopia_auth/` |
| Авторизация | `Authorization: Bearer <token>` |
| Клиент | `luotopiaClientIdentityInterceptor` добавляет `X-App-Version` (`1.4.0+42`), `X-App-Platform` (android/ios/…) и версию в User-Agent |
| `DPoP` (RFC 9449) | `core/api/dpop_interceptor.dart` подписывает доказательство ключом устройства. При входе и обновлении токен привязывается через `cnf.jkt`. Последующие запросы подтверждают владение. Старые клиенты без ключа используют bearer. |
| 401 | Обновить токен и повторить |
| 426 | `UpgradeGateInterceptor` → `AppUpgradeGate.onUpgradeRequired` → обязательный диалог обновления |
| Deprecation/Sunset | `onDeprecated` — предупреждение не чаще раза в неделю для каждого срока отключения |
| Свой сервер | `customServerUrl` |
| Подпись | Нет общего HMAC. У сторонних сервисов вроде брони мест может быть собственный HMAC. |
| Сайт | `package:http` (обновления, скрипты, ссылки) |

`AltchaInterceptor` (`core/api/altcha_interceptor.dart`) в `luotopiaBaseDioProvider` / Dio решает задачу Altcha при входе, регистрации и отправке кода почтой. Заголовок `X-Altcha` подтверждает проверку человека, не подписывает запрос.

`core/api/upgrade_gate.dart` отслеживает 426 / `Deprecation`. `AppUpdateStartupTask` устанавливает привязку UI из `features/app_update/presentation/upgrade_gate_binding.dart`. Повторно используются проверка выпуска и установщик. Домен сайта остаётся доступным при 426.

## Base URL

[Аутентификация](/ru/docs/client/auth/#base-url) — Dio независим от `siteBaseUrl`.

```dart
final baseUrl = devSettings.customServerUrl?.isNotEmpty == true
    ? devSettings.customServerUrl!
    : config.apiBaseUrl;

final dio = Dio(BaseOptions(baseUrl: baseUrl));
if (token != null) {
  dio.options.headers['Authorization'] = 'Bearer $token';
}
// QueuedInterceptor: 401 → refresh → повтор
```

## Безопасность и проверка

В продакшене используйте HTTPS, пользовательский JWT и серверную авторизацию. Учебные cookie остаются внутри `whu_auth`.

- [ ] `/health` отвечает.
- [ ] Порт URL совпадает с `server.port`.
- [ ] После входа передаётся Bearer.

[Настройка](/ru/docs/client/setup/) · [Аутентификация](/ru/docs/client/auth/)
