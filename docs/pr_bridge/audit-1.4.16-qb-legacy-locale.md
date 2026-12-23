# PR Bridge 1.4.16 — QB legacy locale / Locale legado QB

Sources / Fontes: [shared/locale.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/shared/locale.lua) blob d4b75940e02ebe979f66a3d216cc0f19b8e65ffe; [bridge/compat/qb/locale.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/compat/qb/locale.lua) blob 51c61e43a2140856ef998479ae371e1b51a2b5f1; fxmanifest.lua blob 16451bce0e7e07e370cc9c168fc015ce52aa99b4.

## Architecture / Arquitetura

PT-BR: O caminho legado @qb-core/shared/locale.lua é disponibilizado quando PR possui a identidade qb-core. O wrapper carrega a implementação de pr_bridge em modo textual no _ENV do consumidor, com assert para leitura e compilação. A classe é atribuída ao global Locale e retornada pela implementação; o wrapper não propaga esse retorno. QB/QBX originais mantêm seus próprios arquivos. Não confundir com bridge/locale.lua. Nenhum export Cfx declarado nestes dois arquivos.

EN-US: The legacy @qb-core/shared/locale.lua path is available when PR owns the qb-core identity. The wrapper loads the pr_bridge implementation in text mode in the importing resource's _ENV, asserting file read and compilation. The implementation assigns the class to global Locale and returns it; the wrapper does not propagate that return. Original QB/QBX retain their own files. Distinct from bridge/locale.lua. Neither file declares Cfx exports.

## Coverage / Cobertura

Eight callable methods, static audit, consumer environment, no explicit aliases besides the global class binding. IDs below are module-local; reconciliation with the 1,341 public signatures remains pending.
Oito métodos invocáveis, auditoria estática, ambiente consumidor, sem aliases explícitos além da classe global. IDs locais ao módulo; reconciliação com as 1.341 assinaturas públicas pendente.

| ID | Signature | PT-BR: parâmetros e retorno | EN-US: parameters and return |
|---|---|---|---|
| QBLOC01 | Locale:new(options) | Tabela opcional: locale (padrão en), warnOnMissing (ativo salvo false), fallbackLang (objeto com método t), phrases (tabela). Retorna instância com metatable da classe e frases próprias. | Optional table: locale (default en), warnOnMissing (enabled unless false), fallbackLang (object with t method), phrases (table). Returns instance with class metatable and its own phrases. |
| QBLOC02 | Locale:extend(phrases, prefix) | Tabela de frases, prefixo textual opcional. Achata tabelas aninhadas com pontos, sobrescreve chaves existentes. Sem retorno. | Phrase table, optional string prefix. Flattens nested tables using dots, overwrites existing keys. No return. |
| QBLOC03 | Locale:clear() | Sem parâmetros; substitui mapa de frases por tabela vazia. Sem retorno. | No arguments; replaces phrase map with empty table. No return. |
| QBLOC04 | Locale:replace(phrases) | Tabela opcional; limpa e estende com frases fornecidas ou tabela vazia. Sem retorno. | Optional table; clears and extends with supplied phrases or empty table. No return. |
| QBLOC05 | Locale:locale(value) | Valor opcional; se truthy, atualiza currentLocale. Retorna currentLocale. Não recarrega frases. | Optional value; if truthy, updates currentLocale. Returns currentLocale. Does not reload phrases. |
| QBLOC06 | Locale:has(key) | Chave do mapa; retorna booleano de existência local (inclusive valores false). Não consulta fallback. | Map key; returns boolean for local existence (including false values). Does not consult fallback. |
| QBLOC07 | Locale:delete(key) | Chave textual; remove chave exata e descendentes com prefixo key seguido de ponto. Sem retorno. | String key; removes exact key and descendants prefixed by key plus dot. No return. |
| QBLOC08 | Locale:t(key, substitutions) | Chave e tabela opcional de substituições. Retorna texto interpolado, retorno do fallback ou chave original. Valores não textuais são tratados como ausentes. | Key and optional substitution table. Returns interpolated text, fallback result or original key. Nonstring values are treated as missing. |

PT-BR: t substitui marcadores %{nome} por tostring do valor não nil (inclusive false); mantém marcadores sem valor. Se frase não textual, delega ao fallback quando distinto da própria instância; sem fallback imprime aviso se habilitado e retorna a chave. Não há proteção contra ciclos indiretos de fallback. A classe não valida tipos de opções ou frases; use tabelas acíclicas e chaves textuais.

EN-US: t replaces %{name} markers with tostring of non-nil values (including false); preserves unresolved markers. For nonstring phrases, delegates to fallback if different from self; without fallback prints a warning if enabled and returns the key. No indirect fallback cycle protection. The class does not validate option or phrase types; use acyclic tables and string keys.

## Lua examples / Exemplos Lua

Static review only; assumes legacy import already loaded in the consumer. / Revisão estática; pressupõe import legado já carregado no consumidor.

```lua
local fallback = Locale:new({phrases = {common = {bye = 'Bye'}}})
local lang = Locale:new({
    locale = 'pt-br',
    fallbackLang = fallback,
    phrases = {common = {hello = 'Olá, %{name}!'}}
})
assert(lang:t('common.hello', {name = 'Pierre'}) == 'Olá, Pierre!')
assert(lang:t('common.bye') == 'Bye')
assert(not lang:has('common.bye'))
lang:extend({extra = 'OK'}, 'common')
assert(lang:has('common.extra'))
assert(lang:locale('en') == 'en')
lang:delete('common')
assert(not lang:has('common.hello'))
lang:replace({ready = 'Ready'})
assert(lang:t('ready') == 'Ready')
lang:clear()
assert(not lang:has('ready'))
```

Status: source reviewed; runtime, catalog integration and site publication not validated by this batch. / Fonte revisada; runtime, integração ao catálogo e publicação não validados neste lote.
