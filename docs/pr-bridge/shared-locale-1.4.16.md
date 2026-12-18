# PR Bridge 1.4.16 — Legacy QB Locale

## Coverage / Cobertura

| Source / Fonte | Blob SHA |
|---|---|
| shared/locale.lua | d4b75940e02ebe979f66a3d216cc0f19b8e65ffe |
| bridge/compat/qb/locale.lua | 51c61e43a2140856ef998479ae371e1b51a2b5f1 |
| fxmanifest.lua | 16451bce0e7e07e370cc9c168fc015ce52aa99b4 |

Static source review / Revisão estática. Eight methods and one import entrypoint; IDs below are local coverage identifiers, not additions to the 1,341 public-signature baseline. / Oito métodos e um ponto de importação; IDs locais de cobertura, não acréscimos à base de 1.341 assinaturas.

## PT-BR

O manifesto disponibiliza shared/locale.lua em files, sem executá-lo automaticamente como shared_script. Quando PR Bridge fornece a identidade qb-core, o consumidor pode importar @qb-core/shared/locale.lua. QL00 carrega bridge/compat/qb/locale.lua via LoadResourceFile, compila em modo texto com _ENV e executa imediatamente; assert propaga falhas de leitura ou compilação. Não recebe parâmetros nem retorna valor pelo arquivo wrapper. A implementação atribui Locale=Class no ambiente do consumidor e retorna Class ao carregador. Não modifica o namespace de tradução do host. Em instalações com QB/QBX originais, estes mantêm seus próprios arquivos; não confundir identidade provide com seleção dinâmica de provider.

Todos os métodos abaixo usam self implícito (sintaxe de dois pontos), no contexto client ou server do recurso importador. Não são exports FiveM nem aliases de Bridge.locale. Não dependem diretamente de um objeto ESX ou QBCore.

| ID | Assinatura | Parâmetros e retorno |
|---|---|---|
| QL01 | Locale:new(options) | options opcional: locale (padrão en), warnOnMissing (desativado somente com false), fallbackLang (objeto com t), phrases (tabela). Retorna nova instância com metatable da classe e tabela própria. |
| QL02 | Locale:extend(phrases, prefix) | phrases tabela, prefix string opcional. Achata tabelas aninhadas em chaves separadas por ponto, sobrescreve folhas existentes; sem retorno explícito. |
| QL03 | Locale:clear() | Sem argumentos; substitui tabela phrases por tabela vazia; sem retorno explícito. |
| QL04 | Locale:replace(phrases) | Tabela opcional; limpa e estende com tabela fornecida ou vazia; sem retorno explícito. |
| QL05 | Locale:locale(value) | Valor opcional; se truthy altera currentLocale. Retorna currentLocale; não recarrega traduções. |
| QL06 | Locale:has(key) | Chave de consulta; retorna booleano indicando valor local diferente de nil, sem consultar fallback. |
| QL07 | Locale:delete(key) | Chave string; remove entrada exata e descendentes com prefixo key seguido de ponto; sem retorno explícito. |
| QL08 | Locale:t(key, substitutions) | Chave e tabela opcional de substituições. Retorna string traduzida com tokens %{nome} substituídos por tostring de valores não nil (inclusive false), preservando tokens ausentes. Para folha não string ou ausente, delega ao fallback distinto de self; sem fallback, pode imprimir aviso e retorna a própria chave. |

Não há validação geral de tipos; tabelas cíclicas em phrases ou ciclos entre objetos fallback podem causar recursão. Alterar locale apenas muda metadado; não seleciona automaticamente outro conjunto de frases. O retorno do fallback é propagado diretamente.

## EN-US

The manifest exposes shared/locale.lua through files without automatically running it as a shared_script. When PR Bridge provides the qb-core identity, consumers may import @qb-core/shared/locale.lua. QL00 reads bridge/compat/qb/locale.lua through LoadResourceFile, compiles it in text mode with _ENV and executes it immediately; assert propagates read or compilation failures. The wrapper takes no arguments and returns no value. The implementation assigns Locale=Class in the consumer environment and returns Class to its loader. It does not modify the host translation namespace. Original QB/QBX installations retain their own files; the provide identity is not dynamic provider selection.

All methods below use implicit self (colon syntax), in the importing resource's client or server context. They are neither FiveM exports nor aliases of Bridge.locale. They do not directly depend on an ESX or QBCore object.

| ID | Signature | Parameters and return |
|---|---|---|
| QL01 | Locale:new(options) | Optional options: locale (defaults to en), warnOnMissing (disabled only by false), fallbackLang (object with t), phrases (table). Returns a new instance with the class metatable and its own table. |
| QL02 | Locale:extend(phrases, prefix) | phrases table, optional string prefix. Flattens nested tables into dot-separated keys, overwriting existing leaves; no explicit return. |
| QL03 | Locale:clear() | No arguments; replaces phrases with an empty table; no explicit return. |
| QL04 | Locale:replace(phrases) | Optional table; clears and extends with the supplied or empty table; no explicit return. |
| QL05 | Locale:locale(value) | Optional value; if truthy, updates currentLocale. Returns currentLocale; does not reload translations. |
| QL06 | Locale:has(key) | Lookup key; returns a boolean indicating a non-nil local value, without consulting fallback. |
| QL07 | Locale:delete(key) | String key; removes exact entry and descendants prefixed by key followed by a dot; no explicit return. |
| QL08 | Locale:t(key, substitutions) | Key and optional substitution table. Returns translated string with %{name} tokens replaced by tostring of non-nil values (including false), preserving missing tokens. For missing or non-string leaves, delegates to fallback distinct from self; without fallback, may print a warning and returns the key itself. |

There is no general type validation; cyclic phrase tables or cycles between fallback objects may cause recursion. Changing locale only updates metadata; it does not automatically select another phrase set. Fallback return values are propagated directly.

## Lua example / Exemplo Lua

Illustrative, statically reviewed, not executed in FiveM. / Ilustrativo, revisado estaticamente, não executado no FiveM.

Consumer manifest / Manifesto consumidor (when PR owns qb-core / quando PR fornece qb-core):

```lua
shared_script '@qb-core/shared/locale.lua'
```

Consumer script / Script consumidor:

```lua
local fallback = Locale:new({ phrases = { ui = { close = 'Close' } } })
local lang = Locale:new({
    locale = 'pt-br',
    fallbackLang = fallback,
    warnOnMissing = false,
    phrases = { ui = { hello = 'Olá, %{name}' } }
})
assert(lang:t('ui.hello', { name = 'Pierre' }) == 'Olá, Pierre')
assert(lang:t('ui.close') == 'Close')
assert(not lang:has('ui.close'))
lang:extend({ ui = { save = 'Salvar' } })
assert(lang:locale() == 'pt-br')
lang:delete('ui')
assert(not lang:has('ui.save'))
lang:replace({ ready = 'Pronto' })
lang:clear()
```

Coverage status / Estado de cobertura: QL00–QL08 documented in both languages; integration into site, runtime testing and global catalog reconciliation pending. / QL00–QL08 documentados nos dois idiomas; integração ao site, teste em execução e reconciliação global do catálogo pendentes.
