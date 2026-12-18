---
title: "Catálogo de aplicaciones de Campus"
description: "Estructura de sub_apps, servicios y dependencias"
sidebar:
  order: 12
  label: "Catálogo del campus"
---

Rutas relativas a `app/lib/`.

## Distribución

- `features/pages/campus/presentation/pages/campus_page.dart`: tiempo, autobús y cuadrícula.
- `features/pages/campus/sub_apps/`: una aplicación real por directorio principal, con sus procesos auxiliares.
- `features/campus_bus/`: datos y tarjeta del autobús fuera de `sub_apps`.
- `features/pages/campus/README.md`: reglas.

## Catálogo de `sub_apps/`

| Directorio | Función |
|---|---|
| `timetable/` | Horario con `course_import/` |
| `score/` | Notas y expediente |
| `study_status/` | Progreso académico |
| `empty_classroom/` | Aulas libres |
| `seat_reservation/` | Reservas en la biblioteca |
| `sports_reservation/` | Instalaciones deportivas |
| `lepao/` | Historial, rutas y carga de carreras |
| `luojia_ecard/` | Tarjeta Luojia en WebView |
| `water_control/` | Código de agua |
| `school_net/` | Red universitaria |
| `medical_service/` | Informes del hospital con scripts actualizables |
| `calendar/` | Calendario |
| `email/` | Correo |
| `messages/` | Mensajes |
| `bus/` | Página completa del autobús |
| `zhihui_luojia/` | Smart Luojia WebView |
| `library/` | Préstamos OPAC y avisos |
| `vpn/` | aTrust (`flutter_sangfor_atrust`). `flutter_sangfor` solo sirve de proxy HTTP interno |
| `water_electric_fee/` | Pago de suministros |
| `campus_map/` | Mapa del campus |
| `major_info/` | Titulaciones y planes de estudio |
| `dining/` | Comedores. Dominio y datos en `features/dining/` |
| `chaoxing/` | Clases, asistencia y vídeos |
| `cs_eban/` | Premios de Informática |
| `cg/` | Laboratorios y clases de Xiji |
| `ebike/` | Bicicletas eléctricas Zhiyin y Mango |

Los identificadores y el orden dependen de `gridApps` en `campus_page.dart` y de las preferencias personales. Crea `presentation/` para páginas, widgets y ViewModel, `domain/` para modelos, casos de uso e interfaces de repositorios y `data/` para servicios, adaptadores, orígenes y repositorios. Omite directorios vacíos.

## Dependencias compartidas

Las aplicaciones pueden depender de estos módulos, nunca a la inversa.

- `features/whu_auth/`, `features/luotopia_auth/`
- `features/hot_update/`
- `features/components/wallpaper/`
- `shared/presentation/widgets/app_web_view_page.dart`
- `shared/domain/`, `shared/data/` (agenda y clases)

## Migración de rutas

| Anterior | Actual |
|---|---|
| `features/components/course_import/...` | `.../sub_apps/timetable/course_import/...` |
| `.../campus/presentation/pages/campus_timetable_page.dart` | `.../sub_apps/timetable/...` |
| `.../campus/presentation/pages/score_page.dart` | `.../sub_apps/score/...` |
| `.../campus/data/whu_score_service.dart` | `.../sub_apps/score/data/...` |

## Añadir una aplicación

1. Implementa el flujo completo en `sub_apps/<name>/`.
2. Añade el acceso a `gridApps` en `campus_page.dart`.
3. Registra la ruta en `app_route_paths.dart` y `campus_*_routes`. Conserva los enlaces profundos y actualiza los imports.
4. Si hay scripts remotos, sincroniza `ParserNames` y el manifiesto oficial. Consulta [Actualizaciones](/es/docs/client/updates/).

[Campus](/es/docs/client/campus/) · [Módulos](/es/docs/client/features/)
