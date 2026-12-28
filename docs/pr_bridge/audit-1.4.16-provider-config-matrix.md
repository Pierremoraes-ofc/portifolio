# PR Bridge 1.4.16 — Matriz de configuração / Configuration matrix

Source / Fonte: `bridge/config.lua`, blob `839ae910b6a3598feff7e225b3dd960546f81ab7`.

## PT-BR

A tabela abaixo registra a ordem declarada de candidatos por categoria. O comentário da configuração especifica verificação sequencial e prioridade pela posição. A presença de um candidato não prova que o recurso está instalado, ativo ou que todos os métodos do adapter estão implementados. A seleção efetiva deve ser conferida no core. Os nomes de recursos e pastas são literais, inclusive variantes de QBX e os dois nomes de glitch. O candidato default de weather não implica dependência externa.

## EN-US

The table records declared candidate order per category. The configuration comment specifies sequential checks and priority by position. A candidate entry does not prove installation, active state or implementation of every adapter method. Effective selection must be checked against the core. Resource and folder names are literal, including QBX variants and both glitch names. The default weather candidate does not imply an external dependency.

| Categoria / Category | Prioridade / Priority | Resource | Folder |
|---|---:|---|---|
| frameworks | 1 | `core` | `tmc` |
| frameworks | 2 | `ND_Core` | `nd` |
| frameworks | 3 | `ox_core` | `ox` |
| frameworks | 4 | `es_extended` | `esx` |
| frameworks | 5 | `qbx_core` | `qbx` |
| frameworks | 6 | `qbx-core` | `qbx` |
| frameworks | 7 | `qb-core` | `qb` |
| inventories | 1 | `ox_inventory` | `ox` |
| inventories | 2 | `tgiann-inventory` | `tgiann` |
| inventories | 3 | `core_inventory` | `core` |
| inventories | 4 | `ps-inventory` | `ps` |
| inventories | 5 | `ak47_inventory` | `ak47` |
| inventories | 6 | `jaksam_inventory` | `jaksam` |
| inventories | 7 | `qs-inventory` | `quasar` |
| inventories | 8 | `codem-inventory` | `codem` |
| inventories | 9 | `minventory` | `codem` |
| inventories | 10 | `origen_inventory` | `origen` |
| inventories | 11 | `qb-inventory` | `qb` |
| notifications | 1 | `ox_lib` | `ox_lib` |
| notifications | 2 | `okokNotify` | `okok` |
| notifications | 3 | `mythic_notify` | `mythic` |
| notifications | 4 | `pNotify` | `pnotify` |
| notifications | 5 | `17mov_Hud` | `hud17` |
| notifications | 6 | `codem-notification` | `codem_notification` |
| notifications | 7 | `es_extended` | `esx` |
| notifications | 8 | `qb-core` | `qb` |
| menus | 1 | `ox_lib` | `ox_lib` |
| targets | 1 | `ox_target` | `ox` |
| targets | 2 | `core_focus` | `core_focus` |
| targets | 3 | `qb-target` | `qb` |
| targets | 4 | `pr_bridge` | `native` |
| textui | 1 | `ox_lib` | `ox_lib` |
| textui | 2 | `jg-textui` | `jg` |
| textui | 3 | `okokTextUI` | `okok` |
| textui | 4 | `cd_drawtextui` | `cd` |
| textui | 5 | `codem-textui` | `codem` |
| textui | 6 | `brutal_textui` | `brutal` |
| banking | 1 | `Renewed-Banking` | `renewed` |
| banking | 2 | `qb-banking` | `qb_banking` |
| banking | 3 | `okokBanking` | `okok` |
| banking | 4 | `tgiann-bank` | `tgiann` |
| banking | 5 | `kartik-banking` | `kartik` |
| banking | 6 | `fd_banking` | `fd` |
| phones | 1 | `qs-smartphone-pro` | `qs_smartphone` |
| phones | 2 | `lb-phone` | `lb_phone` |
| phones | 3 | `okokPhone` | `okok_phone` |
| phones | 4 | `yseries` | `y_phone` |
| progressbar | 1 | `pr_bridge` | `native` |
| progressbar | 2 | `ox_lib` | `qbx` |
| progressbar | 3 | `qb-core` | `qb` |
| progressbar | 4 | `es_extended` | `esx` |
| minigames | 1 | `glitch-minigames` | `glitch` |
| minigames | 2 | `glitch-minigame` | `glitch` |
| minigames | 3 | `mhacking` | `mhacking` |
| minigames | 4 | `ox_lib` | `ox_lib` |
| weather | 1 | `Renewed-Weathersync` | `renewed` |
| weather | 2 | `cd_easytime` | `cd_easytime` |
| weather | 3 | `qb-weathersync` | `qb` |
| weather | 4 | `default` | `default` |
| database | 1 | `oxmysql` | `oxmysql` |
| database | 2 | `ghmattimysql` | `ghmattimysql` |
| database | 3 | `mysql-async` | `mysql_async` |
| fuel | 1 | `cdn-fuel` | `cdn` |
| fuel | 2 | `lc_fuel` | `lc_fuel` |
| fuel | 3 | `LegacyFuel` | `legacyfuel` |
| vehicle_key | 1 | `mm_carkeys` | `mm_carkeys` |
| vehicle_key | 2 | `pr_carkeys` | `pr_carkeys` |
| vehicle_key | 3 | `mri_Qcarkeys` | `mri_Qcarkeys` |
| vehicle_key | 4 | `qb-vehiclekeys` | `qb-vehiclekeys` |
| vehicle_key | 5 | `qbx_vehiclekeys` | `qbx_vehiclekeys` |
| vehicle_key | 6 | `wasabi_carlock` | `wasabi_carlock` |

## Configuração / Configuration

PT-BR: Framework e Database usam auto por padrão; Target usa native e ui_interface usa svelte. A ordem de progressbar começa com o próprio pr_bridge. Não confundir a seleção de backend com as identidades estáticas do manifesto. Os mapeamentos compatESXAccounts e compatQBAccounts representam contas reais; não presumir contas extras. compatServices permite false ou uma tabela resource/export para serviços auxiliares, distinguindo registro de definições AddItems da entrega AddItem. compatCommitJobs é false por padrão. compatMetadata mapeia ssn para ssn, não citizenid ou license. Webhooks devem usar convars privadas, não replicadas.

EN-US: Framework and Database default to auto; Target defaults to native and ui_interface to svelte. Progressbar order starts with pr_bridge itself. Do not confuse backend selection with static manifest identities. compatESXAccounts and compatQBAccounts map real accounts; do not assume extra accounts. compatServices permits false or a resource/export table for auxiliary services, distinguishing AddItems definition registration from AddItem delivery. compatCommitJobs defaults to false. compatMetadata maps ssn to ssn, not citizenid or license. Webhooks must use private, non-replicated convars.

## Cobertura / Coverage

- 71 candidate entries across 14 categories, extracted from the pinned source / entradas extraídas da fonte identificada.
- Zero new callable signatures; configuration data only / zero novas assinaturas, apenas dados de configuração.
- Adapter implementations, runtime selection, catalog reconciliation and public site integration remain separate verification tasks / implementações, seleção em runtime, reconciliação e integração pública ainda exigem verificação.
- Static review only; no functional changes / revisão estática, sem alterações funcionais.
