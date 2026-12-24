# PR Bridge — Persistence and settings / Persistência e configurações

Sources / Fontes: [persistence.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/persistence.lua) blob d3a14eba1a0a4f2cdd7aa348a4037704e5007e13; [settings.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/settings.lua) blob fd574c8582722d86f00751e6558cd00e78297dbf.

## Persistence / Persistência

Server-only opt-in factory (core, resolve); attaches methods to core, returns no value. resolve(path, '.json', true) supplies resource and filename. No Cfx exports or aliases declared here.
Fábrica opcional exclusiva do servidor (core, resolve); instala métodos em core, sem retorno. resolve(path, '.json', true) fornece recurso e nome do arquivo. Sem exports Cfx ou aliases declarados aqui.

| ID | Signature | PT-BR | EN-US |
|---|---|---|---|
| PS01 | core.jsonDraft(value, branches) | Copia valores recursivamente se branches=nil; caso contrário copia tabela superficialmente e seleciona ramos true (profundo), shallow (superficial) ou tabela de seleção recursiva. Retorna cópia; sem tratamento de ciclos. | Recursively copies values if branches=nil; otherwise shallow-copies table and selects branches true (deep), shallow or recursive selection table. Returns copy; no cycle handling. |
| PS02 | core.withJsonLock(path, action, ...) | Caminho, função e argumentos variáveis; retorna resultados da função, ou false, busy se outra corrotina detém o lock. Reentrada pelo mesmo dono permitida; exceções propagadas após liberar lock. | Path, function and variadic arguments; returns function results or false, busy if another coroutine holds lock. Same-owner reentry allowed; exceptions propagated after releasing lock. |
| PS03 | core.wrapJsonMutations(path, service, methods) | Substitui métodos nomeados da tabela service por wrappers com lock; exige métodos existentes; sem retorno. | Replaces named service methods with locking wrappers; requires existing methods; no return. |
| PS04 | core.loadJsonRecovery(path) | Retorna JSON primário válido, ou valor do backup e recovered_backup; nil se ambos ausentes; erro se arquivos presentes mas inválidos. | Returns valid primary JSON, or backup value and recovered_backup; nil if both absent; throws if files exist but neither is valid. |
| PS05 | core.saveJsonRecovery(path, value, options) | Serializa valor; options opcional, backup=on_failure reduz escritas de backup. Retorna true e metadados resource/path/bytes ou unchanged=true; false e motivo busy, encode_failed, invalid_previous_json, backup_failed ou save_failed. | Encodes value; optional options, backup=on_failure reduces backup writes. Returns true and resource/path/bytes metadata or unchanged=true; false and reason busy, encode_failed, invalid_previous_json, backup_failed or save_failed. |
| PS06 | core.saveJsonBatch(changes) | Mapa caminho→valor; ordena caminhos, adquire locks, captura valores anteriores e salva; retorna true ou false e motivo. Tenta restaurar arquivos anteriores em falha; reconciliation_required se restauração falhar. | Path→value map; sorts paths, acquires locks, captures previous values and saves; returns true or false and reason. Attempts to restore earlier files on failure; reconciliation_required if restoration fails. |
| PS07 | core.recordJsonIncident(path, key, details) | Registra detalhes sob chave no arquivo path..'.incidents.json'; retorna resultado da gravação (booleano e metadados/motivo). | Records details under key in path..'.incidents.json'; returns save result (boolean and metadata/reason). |
| PS08 | location(path) | Privada: resolve e memoriza recurso/nome; retorna ambos. | Private: resolves and caches resource/name; returns both. |
| PS09 | copy(value, deep) | Privada: retorna valor não tabela ou cópia superficial/profunda conforme deep. | Private: returns non-table value or shallow/deep copy according to deep. |
| PS10 | decode(content) | Privada: aceita string não vazia; retorna JSON decodificado não nil ou nil. | Private: accepts nonempty string; returns decoded non-nil JSON or nil. |
| PS11 | write(resource, name, content) | Privada: grava string via SaveResourceFile; retorna booleano, aceita true ou 1 da native; registra falhas. | Private: writes string via SaveResourceFile; returns boolean, accepts native true or 1; logs failures. |
| PS12 | commit() | Privada de lote: captura estado anterior e executa gravações/restauração; retorna resultado do lote. | Private batch helper: captures prior state and executes writes/restoration; returns batch result. |
| PS13 | locked(index) | Privada de lote: índice numérico; adquire locks recursivamente e retorna resultado de commit ou lock. | Private batch helper: numeric index; recursively acquires locks and returns commit or lock result. |

PT-BR: Não é transação de banco nem garantia de atomicidade em queda de energia. A restauração do lote usa JSON recodificado e substitui valores anteriores ausentes ou falsos por tabela vazia. O journal pode lançar erro de leitura. Não presumir que os métodos sejam exports públicos.

EN-US: Not a database transaction or power-loss atomicity guarantee. Batch restoration uses re-encoded JSON and substitutes an empty table for absent or false prior values. Journal reads can throw. Do not assume these methods are public exports.

Example / Exemplo (internal server core already initialized; isolated test path / core interno servidor já inicializado; caminho de teste isolado):

```lua
local draft = core.jsonDraft({ count = 1 })
draft.count = 2
local ok, info = core.saveJsonRecovery('audit_example.json', draft)
if ok then
    local loaded = core.loadJsonRecovery('audit_example.json')
    assert(loaded.count == 2)
end
```

## Settings / Configurações

Factory / Fábrica: (api) → settings table / tabela settings. Host = resource pr_bridge; server = IsDuplicityVersion(). Domains / domínios: locale, interface. No automatic bootstrap or network push / Sem bootstrap automático ou push de rede.

| ID | Signature | Context | PT-BR | EN-US |
|---|---|---|---|---|
| ST01 | settings.get(domain, fallback) | Shared | Retorna cópia de data ou fallback; consumidor consulta export protegido por pcall. | Returns copy of data or fallback; consumer queries export under pcall. |
| ST02 | settings.snapshot(domain) | Shared | Retorna cópia do registro completo ou nil; consumidor consulta export. | Returns copy of complete record or nil; consumer queries export. |
| ST03 | settings.receive(domain, record) | Host shared | Exige host; retorna booleano de aceitação do registro. | Requires host; returns record acceptance boolean. |
| ST04 | settings.publish(domain, data) | Host server | Exige domínio válido e tabela; gera epoch/revision, tenta aceitar e retorna cópia do registro mesmo se rejeitado. | Requires valid domain and table; generates epoch/revision, attempts acceptance and returns record copy even if rejected. |
| ST05 | copy(value) | Private shared | Cópia recursiva dos valores de tabelas; sem tratamento de ciclos. | Recursive copy of table values; no cycle handling. |
| ST06 | accept(domain, record) | Private shared | Valida domínio, data, epoch, revision e ordem; retorna false se inválido/antigo; true após atualizar cache e estado. | Validates domain, data, epoch, revision and ordering; returns false if invalid/stale; true after updating cache and state. |
| ST07 | GetCachedState(domain) | Cfx export, host shared | Export aponta para settings.snapshot; retorna registro ou nil. | Export points to settings.snapshot; returns record or nil. |
| ST08 | pr_bridge:settings:snapshot | Callback, host server | Handler sem parâmetros declarados; retorna cópia de todos os registros. | Handler with no declared parameters; returns copy of all records. |

PT-BR: Registro contém data (tabela), epoch (string timestamp:timer) e revision (inteiro positivo finito). locale exige data.name string não vazia de até 32 bytes. Rejeita revisão igual/inferior no mesmo epoch e epoch anterior. Atualiza api.cache.set com pr_bridge_locale ou pr_bridge_ui_config e api.cache.SetResourceState('pr_bridge', domain, data). Não há alias adicional declarado.

EN-US: Record contains data (table), epoch (timestamp:timer string) and revision (finite positive integer). locale requires nonempty data.name string up to 32 bytes. Rejects equal/lower revision in same epoch and older epoch. Updates api.cache.set with pr_bridge_locale or pr_bridge_ui_config and api.cache.SetResourceState('pr_bridge', domain, data). No additional alias declared.

Consumer example / Exemplo consumidor:

```lua
local record = exports.pr_bridge:GetCachedState('locale')
if record then
    print(record.data.name, record.revision)
end
```

## Coverage / Cobertura

PS01–PS13 and ST01–ST08: 21 individually identified records, including private helpers, export alias and callback; factory signatures described separately. Static source review only; examples not runtime-tested. Reconcile against the 1,341 catalog before counting; anonymous closures not enumerated in this batch. Public integration, images, navigation, build and deployment not verified here.

PS01–PS13 e ST01–ST08: 21 registros identificados individualmente, incluindo auxiliares privados, alias de export e callback; assinaturas das fábricas descritas separadamente. Apenas revisão estática; exemplos sem teste em runtime. Reconciliar com catálogo de 1.341 antes de contabilizar; closures anônimas não enumeradas neste lote. Integração pública, imagens, navegação, build e publicação não verificados aqui.
