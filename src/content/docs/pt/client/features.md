---
title: "Mapa de módulos"
description: "Recursos disponíveis e em desenvolvimento conforme app/README.md"
sidebar:
  order: 14
  label: "Módulos"
---

## Recursos disponíveis

| Recurso | Local |
|---|---|
| Grade (WHU, WakeUp, edição) | `pages/campus/sub_apps/timetable` + Início |
| Notas | `sub_apps/score` |
| Progresso acadêmico | `sub_apps/study_status` |
| Salas livres | `sub_apps/empty_classroom` |
| Assentos | `sub_apps/seat_reservation` |
| Esportes | `sub_apps/sports_reservation` |
| Cartão e código de pagamento | `luojia_ecard`, `ecard_paycode` |
| Ônibus | `campus_bus` + `sub_apps/bus`. Exibição em `campus_page` |
| Relatórios do hospital | `sub_apps/medical_service` + scripts medical |
| Rede e recargas | `sub_apps/school_net` |
| Código de água | `sub_apps/water_control` |
| Água e luz | `sub_apps/water_electric_fee` |
| E-mail e mensagens | `sub_apps/email`, `messages` |
| Smart Luojia | `sub_apps/zhihui_luojia` |
| Calendário | `sub_apps/calendar` |
| Mapa vetorial e satélite, POI, ônibus e bicicletas | `sub_apps/campus_map` |
| Cursos e planos de estudo | `sub_apps/major_info` |
| Empréstimos OPAC e avisos | `sub_apps/library` |
| Chaoxing, aulas, presença e vídeos | `sub_apps/chaoxing` |
| Premiações CS Yiban | `sub_apps/cs_eban` |
| Laboratórios Xiji | `sub_apps/cg` |
| Bicicletas Zhiyin e Mango | `sub_apps/ebike` |
| Restaurantes | `features/dining` + `sub_apps/dining` |
| Clima | `features/weather` |
| Listas, atividades e lembretes | `pages/list`, `item_editor`, `item_detail` |
| Chat com IA e voz em tempo real (ASR) | `pages/ai` + configurações da IA |
| Pagamentos de água, luz e rede com IA | `pages/ai` + `lib/toolkit` + caixa |
| Colaboração verificada por turma | `features/course_space` |
| Seguidores, bloqueios e mensagens privadas | `features/social` |
| Adaptadores de contas e credenciais | `features/account_center` |
| aTrust VPN | `sub_apps/vpn` (`flutter_sangfor_atrust`) |
| Papéis de parede e temas | Configurações |
| Atualizações | `features/app_update` → `GET /api/releases/latest` |
| Scripts JS | `features/hot_update` → `/hot-update/manifest.json` |
| Configuração remota | `core/cloud_control` + `core/config/sub_app_config.dart` |

## Em desenvolvimento

| Recurso | Estado |
|---|---|
| Fórum | Servidor `forum` + `features/forum/` com listas, publicações, avisos, perfil e administração. Aba oculta por padrão, configurável na navegação. |
| Aulas como ouvinte | Sem atalho próprio. A grade geral e as aulas compartilhadas seguem em evolução. |

Cada novo serviço deve incluir atalho, rota, tela, dados e erros.

[Campus](/pt/docs/client/campus/) · [Atualizações](/pt/docs/client/updates/) · [Diretórios](/pt/docs/client/project-structure/) · [Guia do usuário](/pt/docs/user/)
