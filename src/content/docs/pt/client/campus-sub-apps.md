---
title: "Catálogo de aplicativos do Campus"
description: "Estrutura de sub_apps, serviços e dependências"
sidebar:
  order: 12
  label: "Catálogo do campus"
---

Caminhos relativos a `app/lib/`.

## Organização

- `features/pages/campus/presentation/pages/campus_page.dart`: clima, ônibus e grade.
- `features/pages/campus/sub_apps/`: um aplicativo real por diretório principal, com seus processos auxiliares.
- `features/campus_bus/`: dados e cartão do ônibus fora de `sub_apps`.
- `features/pages/campus/README.md`: regras.

## Catálogo de `sub_apps/`

| Diretório | Função |
|---|---|
| `timetable/` | Grade com `course_import/` |
| `score/` | Notas e histórico |
| `study_status/` | Progresso acadêmico |
| `empty_classroom/` | Salas livres |
| `seat_reservation/` | Reservas na biblioteca |
| `sports_reservation/` | Instalações esportivas |
| `lepao/` | Histórico, trajetos e envio de corridas |
| `luojia_ecard/` | Cartão Luojia em WebView |
| `water_control/` | Código de água |
| `school_net/` | Rede universitária |
| `medical_service/` | Relatórios do hospital com scripts atualizáveis |
| `calendar/` | Calendário |
| `email/` | E-mail |
| `messages/` | Mensagens |
| `bus/` | Página completa do ônibus |
| `zhihui_luojia/` | Smart Luojia WebView |
| `library/` | Empréstimos OPAC e avisos |
| `vpn/` | aTrust (`flutter_sangfor_atrust`). `flutter_sangfor` só serve de proxy HTTP interno |
| `water_electric_fee/` | Pagamento de água e luz |
| `campus_map/` | Mapa do campus |
| `major_info/` | Cursos e planos de estudo |
| `dining/` | Restaurantes. Domínio e dados em `features/dining/` |
| `chaoxing/` | Aulas, presença e vídeos |
| `cs_eban/` | Premiações da Computação |
| `cg/` | Laboratórios e aulas do Xiji |
| `ebike/` | Bicicletas elétricas Zhiyin e Mango |

Os identificadores e a ordem dependem de `gridApps` em `campus_page.dart` e das preferências pessoais. Crie `presentation/` para páginas, widgets e ViewModel, `domain/` para modelos, casos de uso e interfaces de repositórios e `data/` para serviços, adaptadores, fontes e repositórios. Omita diretórios vazios.

## Dependências compartilhadas

Os aplicativos podem depender destes módulos, nunca o contrário.

- `features/whu_auth/`, `features/luotopia_auth/`
- `features/hot_update/`
- `features/components/wallpaper/`
- `shared/presentation/widgets/app_web_view_page.dart`
- `shared/domain/`, `shared/data/` (agenda e aulas)

## Migração de caminhos

| Antes | Agora |
|---|---|
| `features/components/course_import/...` | `.../sub_apps/timetable/course_import/...` |
| `.../campus/presentation/pages/campus_timetable_page.dart` | `.../sub_apps/timetable/...` |
| `.../campus/presentation/pages/score_page.dart` | `.../sub_apps/score/...` |
| `.../campus/data/whu_score_service.dart` | `.../sub_apps/score/data/...` |

## Adicionar um aplicativo

1. Implemente o fluxo completo em `sub_apps/<name>/`.
2. Adicione o atalho a `gridApps` em `campus_page.dart`.
3. Registre a rota em `app_route_paths.dart` e `campus_*_routes`. Preserve os links diretos e atualize os imports.
4. Se houver scripts remotos, sincronize `ParserNames` e o manifesto oficial. Veja [Atualizações](/pt/docs/client/updates/).

[Campus](/pt/docs/client/campus/) · [Módulos](/pt/docs/client/features/)
