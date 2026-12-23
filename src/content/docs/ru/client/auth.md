---
title: "Аутентификация и аккаунты"
description: "JWT Luotopia, сеансы WHU и сервер разработки"
sidebar:
  order: 8
  label: "Аутентификация и аккаунты"
---

Две системы независимы. Не смешивайте их учётные данные.

| | WHU | Luotopia |
|---|---|---|
| Код | `features/whu_auth/` | `features/luotopia_auth/` |
| Назначение | Расписание, оценки, места, спорт, E-карта | Сообщество и отзывы |
| Хранение | Локальная сессия и cookie | access + refresh token |
| API Luotopia | Нет | Bearer |

[Руководство пользователя](/ru/docs/user/)

## JWT Luotopia

1. Вход и регистрация — `LuotopiaAuthRepository` → identity.
2. Токены в защищённом хранилище (`core/security`).
3. `api_providers.dart` добавляет `Authorization: Bearer …`.
4. При 401 вызвать `refreshSession`, повторить при успехе, иначе очистить сессию.

`/api/v1/*` по умолчанию требует входа, исключения задаёт сервер.

## Base URL

| Параметр | URL |
|---|---|
| `AppConfig.apiBaseUrl` | `https://luotopia-api-prod.tsinbei.cn`, при сборке заменяется через `LUOTOPIA_API_URL` |
| `customServerUrl` | Эмулятор `http://10.0.2.2:6262`, устройство `http://<LAN-IP>:6262` |
| `AppConfig.siteBaseUrl` | `https://www.whu.sb` (обновления, скрипты, правовые документы и ссылки) |

**Настройки → Для разработчиков** доступны в debug/profile по умолчанию, в стабильной сборке через `developer.channel`. `customServerUrl` меняет только сервер API, адрес сайта сохраняется.

## Безопасность Luotopia

`features/luotopia_auth/` отвечает за ключи доступа (вход без пароля, второй фактор, дополнительная проверка), TOTP, коды восстановления MFA, завершение сеансов других устройств, выдачу и управление API Key и Secret, привязку и отвязку Ham OAuth2.

## WHU

`whu_auth` поддерживает экран входа и настройки, нативный CAS, TOTP, доверенные устройства, учебную систему datarepo и направление за свой счёт zyfzzd. После длительного пребывания в фоне можно обновить сессию. Для cookie и заголовков используйте `AppWebViewPage`. [Подробнее](/ru/docs/client/campus-whu-auth/)

> [!IMPORTANT]
> Не помещайте cookie WHU в тело и заголовки REST Luotopia для запросов через сервер.

[API](/ru/docs/client/api-integration/) · [Кампус](/ru/docs/client/campus/) · [Миграция HMAC и каталогов](/ru/docs/client/removed-and-migrated/)
