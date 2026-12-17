# PR Bridge 1.4.16 — Version check / Verificação de versão

Fonte / Source: [bridge/version.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/version.lua), blob `e83b659aa85d170a7673f01ebd3fb8ed3bfe8703`. Manifest / Manifesto: `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

O manifesto carrega este módulo como primeiro script exclusivamente server, depois dos shared scripts. O próprio módulo também exige `IsDuplicityVersion()` verdadeiro. Define duas constantes locais string, REPO_OWNER (`Pierremoraes-ofc`) e REPO_NAME (`pr_bridge`), usadas para construir o identificador do repositório. Cria uma única thread, aguarda 5000 ms e consulta `Config.VersionCheck` naquele momento. Se a configuração for truthy e `pr_lib` e `pr_lib.versionCheck` existirem como valores truthy, delega a verificação. Não há loop, retry, atualização automática, tratamento local de erros ou retorno público. O módulo pressupõe Config inicializado; o teste de presença de versionCheck não verifica seu tipo. Não depende diretamente de ESX, QB ou QBX.

| ID | Contrato | Parâmetros | Retorno / comportamento |
|---|---|---|---|
| VER01 | Callback anônimo de CreateThread | Nenhum | Sem retorno explícito; aguarda e verifica os gates uma vez |
| VER02 | Chamada delegada `pr_lib.versionCheck(repo)` | repo: string `Pierremoraes-ofc/pr_bridge` | Resultado descartado; contrato do provider não definido neste arquivo |

Exemplo ilustrativo de configuração, antes da inicialização do módulo (não é um export):

```lua
Config.VersionCheck = false -- desativa a chamada delegada
```

A thread ainda é criada e aguarda; a configuração apenas impede a chamada após a espera. Para habilitar, use true e assegure a disponibilidade da biblioteca. O comentário de release 1.4.16 não é usado como argumento da chamada; a lógica de comparação de versões pertence à biblioteca.

## EN-US

The manifest loads this module as the first server-only script, after shared scripts. The module additionally requires a truthy `IsDuplicityVersion()`. It defines two local string constants, REPO_OWNER (`Pierremoraes-ofc`) and REPO_NAME (`pr_bridge`), used to construct the repository identifier. It creates a single thread, waits 5000 ms, then reads `Config.VersionCheck`. If the setting is truthy and both `pr_lib` and `pr_lib.versionCheck` are truthy, it delegates the check. There is no loop, retry, automatic update, local error handling or public return. The module assumes Config has been initialized; the presence check does not validate the type of versionCheck. It does not directly depend on ESX, QB or QBX.

| ID | Contract | Parameters | Return / behavior |
|---|---|---|---|
| VER01 | Anonymous CreateThread callback | None | No explicit return; waits and evaluates gates once |
| VER02 | Delegated call `pr_lib.versionCheck(repo)` | repo: string `Pierremoraes-ofc/pr_bridge` | Result discarded; provider contract not defined in this file |

Illustrative configuration before module initialization (not an export):

```lua
Config.VersionCheck = false -- disables the delegated call
```

The thread is still created and waits; the setting only prevents the call after the wait. To enable it, use true and ensure library availability. The 1.4.16 release comment is not passed as an argument; version comparison belongs to the library.

## Coverage / Cobertura

Full static review of this source blob / Revisão estática integral deste blob. Server context. One internal callback (VER01), one delegated reference (VER02), zero declared public functions, exports, events or aliases. No additions to the 1,341 public catalog entries. Example not runtime-tested / Exemplo não executado. Site integration and global reconciliation pending / Integração ao site e reconciliação global pendentes.
