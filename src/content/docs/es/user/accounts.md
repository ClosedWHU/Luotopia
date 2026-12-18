---
title: "Cuentas"
description: "La cuenta de WHU y la de Luotopia"
sidebar:
  order: 3
  label: "Cuentas"
---

Luotopia tiene dos cuentas independientes.

| | WHU | Luotopia |
|---|---|---|
| Uso | Horario, notas, progreso, reservas, deportes, tarjeta, correo, mensajes y hospital | Foro, reseñas, sesiones y seguridad |
| Acceso | Parte superior de Ajustes o al abrir un servicio | Parte superior de Ajustes, donde aparece «Sin iniciar sesión» |
| Servidor de Luotopia | No recibe contraseñas ni cookies académicas | Procesa el acceso y las API en la nube |

## Cuenta de WHU

En **Ajustes → Cuenta de WHU**, sigue los pasos para iniciar sesión o vincular la cuenta. Después puedes consultar tu facultad, carrera y grupo, volver a vincularla o cerrar sesión.

La sesión y las credenciales académicas se quedan en el dispositivo. La tarjeta y el portal Smart Luojia usan esa sesión para abrir páginas de WHU. Sin ella no puedes importar clases ni notas o reservar plazas de estudio.

## Cuenta de Luotopia

1. Abre **Ajustes → Cuenta de Luotopia**.
2. Entra con tu nombre de usuario o correo y tu contraseña.
3. Para registrarte, usa al menos tres caracteres para el usuario y seis para la contraseña. El correo es opcional. El servidor determina los dominios admitidos, como `@whu.edu.cn`.
4. Si se solicita, completa el captcha, el segundo factor o la verificación con clave de acceso.

Puedes editar tu perfil, cerrar sesiones propias y de otros dispositivos, configurar la seguridad y gestionar credenciales de API.

### API de datos abiertos

Cualquier cuenta de Luotopia puede solicitar lectura. Para editar «¿Qué comemos hoy?», vincula primero tu identidad de WHU.

Entra en **Ajustes → Cuenta de Luotopia → Credenciales de API** o [abre la gestión de credenciales](https://luotopia.whu.sb/settings/luotopia-auth/api-credentials). Selecciona datos y permisos. Solo la app permite crear y gestionar credenciales. Guarda la clave y el secreto, que solo se muestra una vez. Envíalos en `X-Api-Key` y `X-Api-Secret`. Al rotarlos o revocarlos el cambio es inmediato.

[Datos abiertos](/es/open-data/) incluye el catálogo, los permisos y ejemplos. Consulta `GET https://data.whu.sb/v1/me` con tus credenciales para ver permisos, vinculación, límites y uso.

### Otras cuentas

**Ajustes → Otras cuentas** indica el estado de cada servicio. Los adaptadores de `features/account_center/` agrupan WHU CAS, Luotopia, correo, VPN, Zhiyin, Mango y Ham. Xiji, CS Yiban, Lepao, Chaoxing y el registro complementario de vehículos eléctricos usan almacenes propios. Las credenciales se guardan por separado y se usan cuando hace falta.

| Servicio | Uso |
|---|---|
| Coremail | Correo universitario |
| aTrust | VPN |
| Zhiyin / Mango | Bicicletas eléctricas compartidas |
| Ham | Inicio de sesión social |
| Chaoxing Xuexitong | Clases, asistencia y vídeos |
| Lepao | Carreras |
| Xiji / CS Yiban | Laboratorios y premios |

## Requisitos para las reseñas

Para casi todo basta WHU. Las reseñas requieren además iniciar sesión en Luotopia y acreditar la matrícula con una credencial de un solo uso del acceso unificado de WHU. El servidor comprueba el curso sin recibir cookies locales. Consulta [Expediente académico](/es/docs/user/scores/) y [Calificaciones y reseñas](/es/docs/user/campus/#calificaciones-y-reseñas).
