# PR Bridge 1.4.16 — Debug / Version

Source audit / Auditoria de fontes: 2026-12-20.

| Source | Blob SHA |
|---|---|
| bridge/debug.lua | 744c5c445eab597608953d6d03eac25ce3ffebe5 |
| bridge/version.lua | e83b659aa85d170a7673f01ebd3fb8ed3bfe8703 |

Coverage / Cobertura: 13 debug records and 1 version lifecycle record; static review, not runtime-tested; global catalog reconciliation pending. / 13 registros de debug e 1 de ciclo de vida de versão; revisão estática, sem teste em execução; reconciliação global pendente.

| ID / Signature | PT-BR | EN-US |
|---|---|---|
| D01 isEnabled() | Interna; retorna nil/false/boolean conforme Config e comparação estrita com true. | Internal; returns nil/false/boolean according to Config and strict comparison with true. |
| D02 normalizeLevel(level) | Interna; recebe qualquer valor; retorna string de nível reconhecido, DEBUG por padrão. | Internal; accepts any value; returns recognized level string, default DEBUG. |
| D03 emit(level, ...) | Interna; nível e argumentos variádicos; imprime prefixo colorido e argumentos somente quando habilitado; sem retorno explícito. | Internal; level and variadic arguments; prints colored prefix and arguments only when enabled; no explicit return. |
| D04 PRDebug.isEnabled() | Sem parâmetros; delega a D01. | No parameters; delegates to D01. |
| D05 PRDebug.setEnabled(state) | Qualquer valor; somente true habilita; altera Config.Debug se Config existir; retorna D01. | Any value; only true enables; changes Config.Debug if Config exists; returns D01. |
| D06 PRDebug.log(...) | Argumentos variádicos; nível DEBUG; sem retorno explícito. | Variadic arguments; DEBUG level; no explicit return. |
| D07 PRDebug.info(...) | Argumentos variádicos; INFO; sem retorno explícito. | Variadic arguments; INFO; no explicit return. |
| D08 PRDebug.success(...) | Argumentos variádicos; SUCCESS; sem retorno explícito. | Variadic arguments; SUCCESS; no explicit return. |
| D09 PRDebug.warn(...) | Argumentos variádicos; WARNING; sem retorno explícito. | Variadic arguments; WARNING; no explicit return. |
| D10 PRDebug.warning(...) | Alias direto de warn; mesmo contrato. | Direct alias of warn; same contract. |
| D11 PRDebug.error(...) | Argumentos variádicos; ERROR; imprime mensagem, não lança erro Lua; sem retorno explícito. | Variadic arguments; ERROR; prints message, does not raise Lua error; no explicit return. |
| D12 PRDebug(...) | Metamétodo __call; argumentos variádicos; DEBUG; sem retorno explícito. | __call metamethod; variadic arguments; DEBUG; no explicit return. |
| D13 Debug(level, ...) | Global; nível reconhecido é consumido; caso contrário primeiro argumento é incluído na mensagem DEBUG; sem retorno explícito. | Global; recognized level is consumed; otherwise first argument is included in DEBUG message; no explicit return. |
| V01 version startup thread | Interna, servidor; aguarda 5000 ms, verifica Config.VersionCheck e disponibilidade de pr_lib.versionCheck, chama com Pierremoraes-ofc/pr_bridge; sem retorno explícito. | Internal, server; waits 5000 ms, checks Config.VersionCheck and availability of pr_lib.versionCheck, calls with Pierremoraes-ofc/pr_bridge; no explicit return. |

PT-BR: Debug opera no ambiente Lua em que o arquivo foi carregado; não há export Cfx declarado nesses dois arquivos. PRDebug reutiliza tabela global existente ou cria uma nova e o módulo retorna essa tabela. Os aliases de nível são debug, log, info, success, warn, warning e error, sem distinção de maiúsculas. A alteração de Config.Debug é local ao ambiente Lua; não há sincronização ou persistência implementada aqui. A verificação de versão depende de Config inicializado e das APIs Cfx IsDuplicityVersion, CreateThread e Wait; não há retry neste arquivo.

EN-US: Debug operates in the Lua environment where the file was loaded; neither file declares a Cfx export. PRDebug reuses an existing global table or creates a new one and the module returns that table. Level aliases are debug, log, info, success, warn, warning and error, case insensitive. Changing Config.Debug is local to the Lua environment; no synchronization or persistence is implemented here. Version checking depends on initialized Config and Cfx IsDuplicityVersion, CreateThread and Wait APIs; this file implements no retry.

Example / Exemplo (same initialized Lua environment / mesmo ambiente Lua inicializado):

```lua
local previous = PRDebug.isEnabled()
PRDebug.setEnabled(true)
PRDebug.info('Bridge initialized')
PRDebug.warning('Optional dependency unavailable')
Debug('success', 'Ready')
PRDebug('Diagnostic message')
PRDebug.setEnabled(previous == true)
```

PT-BR: exemplo derivado da fonte, não executado. A verificação de versão é automática; não expõe uma função pública própria. Não altera exemplos existentes, código funcional ou configuração de animação.

EN-US: source-derived example, not executed. Version checking is automatic; it exposes no public function of its own. Does not modify existing examples, functional code or animation configuration.

## Manifest integration / Integração com manifesto

Source / Fonte: `fxmanifest.lua`, blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`, version 1.4.16.

PT-BR: `bridge/debug.lua` é shared, carregado após core, locale e config e antes de init, player_lifecycle e notifications/cl_events. `bridge/version.lua` é o primeiro script da lista server_scripts, antes de bubble_server, runtime_server, interface/server/config e compat/loader. D01–D13 pertencem ao contexto shared; V01 é exclusivamente servidor. D01–D03 são privadas, D04–D13 são contratos Lua acessíveis no ambiente carregado (D10 alias, D12 metamétodo), V01 é lifecycle interno. Nenhum é export Cfx declarado nesses arquivos; não somar automaticamente ao catálogo público. A disponibilidade em outro resource depende de seu mecanismo de importação, não apenas do manifesto.

EN-US: `bridge/debug.lua` is shared, loaded after core, locale and config and before init, player_lifecycle and notifications/cl_events. `bridge/version.lua` is first in server_scripts, before bubble_server, runtime_server, interface/server/config and compat/loader. D01–D13 belong to the shared context; V01 is server-only. D01–D03 are private, D04–D13 are Lua contracts accessible in the loaded environment (D10 alias, D12 metamethod), V01 is internal lifecycle. None is a Cfx export declared in these files; do not automatically count them toward the public catalog. Availability in another resource depends on its import mechanism, not merely the manifest.
