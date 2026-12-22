# PR Bridge 1.4.16 — Configuration registry / Registro de configuração

Source / Fonte: [bridge/config.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/config.lua) blob `839ae910b6a3598feff7e225b3dd960546f81ab7`; [fxmanifest.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/fxmanifest.lua) blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`. Static review / Revisão estática: 2026-12-22.

## Provider registry / Registro de providers

PT-BR: Cada lista declara pares resource/folder em ordem de prioridade configurada. A seleção efetiva depende do core e das opções explícitas; a presença na lista não comprova disponibilidade nem implementação de todos os contratos.

EN-US: Each list declares resource/folder pairs in configured priority order. Actual selection depends on the core and explicit options; registry membership does not prove availability or implementation of every contract.

| Categoria / Category | Ordem declarada / Declared order |
|---|---|
| frameworks | `core` → `tmc`; `ND_Core` → `nd`; `ox_core` → `ox`; `es_extended` → `esx`; `qbx_core` → `qbx`; `qbx-core` → `qbx`; `qb-core` → `qb` |
| inventories | `ox_inventory` → `ox`; `tgiann-inventory` → `tgiann`; `core_inventory` → `core`; `ps-inventory` → `ps`; `ak47_inventory` → `ak47`; `jaksam_inventory` → `jaksam`; `qs-inventory` → `quasar`; `codem-inventory` → `codem`; `minventory` → `codem`; `origen_inventory` → `origen`; `qb-inventory` → `qb` |
| notifications | `ox_lib` → `ox_lib`; `okokNotify` → `okok`; `mythic_notify` → `mythic`; `pNotify` → `pnotify`; `17mov_Hud` → `hud17`; `codem-notification` → `codem_notification`; `es_extended` → `esx`; `qb-core` → `qb` |
| menus | `ox_lib` → `ox_lib` |
| targets | `ox_target` → `ox`; `core_focus` → `core_focus`; `qb-target` → `qb`; `pr_bridge` → `native` |
| textui | `ox_lib` → `ox_lib`; `jg-textui` → `jg`; `okokTextUI` → `okok`; `cd_drawtextui` → `cd`; `codem-textui` → `codem`; `brutal_textui` → `brutal` |
| banking | `Renewed-Banking` → `renewed`; `qb-banking` → `qb_banking`; `okokBanking` → `okok`; `tgiann-bank` → `tgiann`; `kartik-banking` → `kartik`; `fd_banking` → `fd` |
| phones | `qs-smartphone-pro` → `qs_smartphone`; `lb-phone` → `lb_phone`; `okokPhone` → `okok_phone`; `yseries` → `y_phone` |
| progressbar | `pr_bridge` → `native`; `ox_lib` → `qbx`; `qb-core` → `qb`; `es_extended` → `esx` |
| minigames | `glitch-minigames` → `glitch`; `glitch-minigame` → `glitch`; `mhacking` → `mhacking`; `ox_lib` → `ox_lib` |
| weather | `Renewed-Weathersync` → `renewed`; `cd_easytime` → `cd_easytime`; `qb-weathersync` → `qb`; `default` → `default` |
| database | `oxmysql` → `oxmysql`; `ghmattimysql` → `ghmattimysql`; `mysql-async` → `mysql_async` |
| fuel | `cdn-fuel` → `cdn`; `lc_fuel` → `lc_fuel`; `LegacyFuel` → `legacyfuel` |
| vehicle_key | `mm_carkeys` → `mm_carkeys`; `pr_carkeys` → `pr_carkeys`; `mri_Qcarkeys` → `mri_Qcarkeys`; `qb-vehiclekeys` → `qb-vehiclekeys`; `qbx_vehiclekeys` → `qbx_vehiclekeys`; `wasabi_carlock` → `wasabi_carlock` |

## Configuration contracts / Contratos de configuração

| Campo / Field | Default | PT-BR | EN-US |
|---|---|---|---|
| ui_interface | svelte | Seleciona Svelte ou Vue. | Selects Svelte or Vue. |
| Debug | false | Controle de diagnóstico. | Diagnostic switch. |
| Framework | auto | Seleção automática, custom ou nome de recurso/pasta. | Automatic, custom or resource/folder selection. |
| Database | auto | Seleção automática do banco. | Automatic database selection. |
| Target | native | Prioriza implementação nativa por configuração explícita. | Explicit native target selection. |
| compatOx_lib | true | Habilita camada compatível; mudança exige reinício dos consumidores e bridge. | Enables compatibility layer; changing requires restarting bridge and consumers. |
| compatFramework | forge | Destino da fachada; false desliga. | Facade destination; false disables it. |
| compatQBCore | true | Preserva QB/QBX nativo e redireciona nos demais destinos. | Preserves native QB/QBX and redirects on other backends. |
| compatQBAccounts | cash→cash, bank→bank | Mapeamento de carteiras reais. | Real wallet mapping. |
| compatQBConfig | {} | Campos legados opcionais, sem copiar credenciais. | Optional legacy fields, without copying credentials. |
| compatESXAccounts | money→cash, bank→bank | Contas adicionais exigem mapeamento explícito. | Additional accounts require explicit mapping. |
| compatESXComponentItems | {} | Mapeamento opcional de componentes equivalentes, com validação de hash. | Optional equivalent component mapping, with hash validation. |
| compatServices | frameworks={}, inventories={} | Entrada false ou tabela resource/export; AddItems registra definições, não entrega itens. | Entry false or resource/export table; AddItems registers definitions, not item grants. |
| compatCommitJobs | false | Persistência em shared/jobs.lua somente no cenário QBX indicado no fonte. | Persistence in shared/jobs.lua only in the QBX scenario specified by source. |
| compatMetadata | ssn→ssn | SSN real, sem substituição por citizenid/license. | Real SSN, not replaced by citizenid/license. |
| compatPickupAccounts | money→money | Contas extras exigem item equivalente explícito. | Extra accounts require explicit equivalent item. |
| compatDiscordWebhookConvars | {} | Canal aponta para convar privada set, nunca setr. | Channel points to private set convar, never setr. |
| VersionCheck | true | Habilita opção de verificação de versão. | Enables version-check option. |
| Fivem.VehiclePropertiesStateBag | false | Opção de propriedades veiculares via state bag. | Vehicle properties state bag option. |
| Fivem.VehiclePropertiesBroadcastFallback | false | Opção de fallback de broadcast. | Broadcast fallback option. |
| OxCirclePosition | bottom | Posição configurada do círculo. | Configured circle position. |

PT-BR: O guard final verifica a existência de GetConvar e compara forge:kernel com a string true; se corresponder, substitui Config.Framework por forge. Os provides do manifest são estáticos: desligar compatOx_lib não os remove automaticamente. Ao usar os recursos originais, desative as declarações conflitantes conforme comentários do manifest. A fachada ESX não implica que o backend seja ESX.

EN-US: The final guard checks whether GetConvar exists and compares forge:kernel with the string true; on match it overrides Config.Framework with forge. Manifest provides are static: disabling compatOx_lib does not remove them automatically. When using original resources, disable conflicting declarations as instructed by manifest comments. An ESX facade does not imply an ESX backend.

## Coverage / Cobertura

- Module: bridge/config.lua; shared configuration / configuração compartilhada.
- Registry categories / Categorias: 14.
- Registry entries / Entradas: 71.
- Public callable signatures added / Assinaturas públicas adicionadas: 0.
- Configuration tables are not callable exports / Tabelas de configuração não são exports invocáveis.
- Adapter implementations, runtime selection and catalog integration remain separate verification tasks / Implementações, seleção em runtime e integração ao catálogo permanecem verificações separadas.
- No functional changes or runtime tests / Sem alterações funcionais ou testes em runtime.
