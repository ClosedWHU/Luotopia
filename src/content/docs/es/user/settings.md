---
title: "Ajustes"
description: "Aspecto, inicio, tiempo, widgets y opciones de desarrollo"
sidebar:
  order: 9
  label: "Ajustes"
---

Arriba de **Ajustes** están las [cuentas de Luotopia y WHU](/es/docs/user/accounts/).

## General

Configura el idioma, las notificaciones y la [navegación principal](/es/docs/user/getting-started/#navegación-principal). Puedes ocultar el foro y ordenar las pestañas. La primera visible se abre al iniciar. Borrar la caché normalmente conserva cuentas y horarios. Lee el aviso antes de confirmar.

## Aspecto e Inicio

Elige tema claro u oscuro y colores. Cada pantalla (Inicio, Campus, Ajustes, Agenda, Foro e IA) admite su propio fondo, una foto local, la imagen diaria de Bing o ninguno. En Inicio, Cuadrícula, Grupos de horarios y Avisos de clases ajusta los bloques, la hora de inicio, altura, descanso de mediodía, transparencia, área en pantallas anchas, horarios y recordatorios.

## Notificaciones y privacidad

Revisa canales y permisos disponibles. En Privacidad, gestiona datos locales y telemetría opcional. El análisis, los informes de fallos y el rendimiento están desactivados inicialmente. Para modelos y asistentes consulta [IA](/es/docs/user/ai/).

## Tiempo, widgets y enlaces

La app consulta directamente a OpenMeteo, Xiaomi, AccuWeather u otros proveedores para mostrar el tiempo en Campus. Algunos requieren clave de API. Configura ubicación, intervalo y escala de calidad del aire. Sincroniza el estilo del horario con el widget y añádelo desde la página si es posible o sigue la guía. Los enlaces a proyectos proceden de un JSON estático del sitio oficial.

## Actualización de scripts

En **Ajustes → Actualización de scripts**, compara versiones locales y remotas de los analizadores académicos y del campus. Desliza hacia abajo para buscar y descargar, incluso si aún no hay copia local. La app se actualiza aparte.

## Acerca de

Incluye versión, descripción, documentos legales y licencias. **Buscar actualizaciones** consulta el sitio oficial e incluye betas de forma predeterminada. Android descarga en la app. Los demás sistemas abren la página de versiones. Toca varias veces el número de versión para activar el modo de desarrollo.

| Opción de desarrollo | Uso |
|---|---|
| Servidor personalizado | Probar autenticación y API de Luotopia |
| Recibir betas | Si se desactiva y no hay versión estable, la app puede indicar que está al día o que no puede comprobarlo |
| Depuración de WebView | Diagnóstico |

Usa `http://10.0.2.2:6262` en el emulador Android y `http://IP_LOCAL_DEL_PC:6262` en un dispositivo físico. Para el uso normal conserva los valores iniciales.
