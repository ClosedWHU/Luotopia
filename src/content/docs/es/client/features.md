---
title: "Mapa de módulos"
description: "Funciones disponibles y en desarrollo según app/README.md"
sidebar:
  order: 14
  label: "Módulos"
---

## Funciones disponibles

| Función | Ubicación |
|---|---|
| Horario (WHU, WakeUp, edición) | `pages/campus/sub_apps/timetable` + Inicio |
| Notas | `sub_apps/score` |
| Progreso académico | `sub_apps/study_status` |
| Aulas libres | `sub_apps/empty_classroom` |
| Asientos | `sub_apps/seat_reservation` |
| Deportes | `sub_apps/sports_reservation` |
| Tarjeta y código de pago | `luojia_ecard`, `ecard_paycode` |
| Autobús | `campus_bus` + `sub_apps/bus`. Vista en `campus_page` |
| Informes del hospital | `sub_apps/medical_service` + scripts medical |
| Red y recargas | `sub_apps/school_net` |
| Código de agua | `sub_apps/water_control` |
| Agua y luz | `sub_apps/water_electric_fee` |
| Correo y mensajes | `sub_apps/email`, `messages` |
| Smart Luojia | `sub_apps/zhihui_luojia` |
| Calendario | `sub_apps/calendar` |
| Mapa vectorial y satélite, POI, autobuses y bicicletas | `sub_apps/campus_map` |
| Titulaciones y planes de estudio | `sub_apps/major_info` |
| Préstamos OPAC y avisos | `sub_apps/library` |
| Chaoxing, clases, asistencia y vídeos | `sub_apps/chaoxing` |
| Premios CS Yiban | `sub_apps/cs_eban` |
| Laboratorios Xiji | `sub_apps/cg` |
| Bicicletas Zhiyin y Mango | `sub_apps/ebike` |
| Comedores | `features/dining` + `sub_apps/dining` |
| Tiempo | `features/weather` |
| Listas, actividades y avisos | `pages/list`, `item_editor`, `item_detail` |
| Chat IA y voz en tiempo real (ASR) | `pages/ai` + ajustes de IA |
| Pagos de suministros y red con IA | `pages/ai` + `lib/toolkit` + pasarela |
| Colaboración verificada por grupo | `features/course_space` |
| Seguimiento, bloqueo y mensajes privados | `features/social` |
| Adaptadores de cuentas y credenciales | `features/account_center` |
| aTrust VPN | `sub_apps/vpn` (`flutter_sangfor_atrust`) |
| Fondos y temas | Ajustes |
| Actualizaciones | `features/app_update` → `GET /api/releases/latest` |
| Scripts JS | `features/hot_update` → `/hot-update/manifest.json` |
| Configuración remota | `core/cloud_control` + `core/config/sub_app_config.dart` |

## En desarrollo

| Función | Estado |
|---|---|
| Foro | Servidor `forum` + `features/forum/` con listas, publicaciones, avisos, perfil y administración. Pestaña oculta por defecto, configurable en navegación. |
| Asistencia como oyente | Sin acceso propio. El horario general y las clases compartidas siguen evolucionando. |

Cada servicio nuevo debe incluir acceso, ruta, pantalla, datos y errores.

[Campus](/es/docs/client/campus/) · [Actualizaciones](/es/docs/client/updates/) · [Directorios](/es/docs/client/project-structure/) · [Guía de uso](/es/docs/user/)
