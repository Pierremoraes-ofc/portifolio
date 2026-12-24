# PR Bridge 1.4.16 — QB Locale compatibility / Compatibilidade QB Locale

Sources / Fontes: [shared/locale.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/shared/locale.lua) blob d4b75940e02ebe979f66a3d216cc0f19b8e65ffe; [bridge/compat/qb/locale.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/compat/qb/locale.lua) blob 51c61e43a2140856ef998479ae371e1b5f1; fxmanifest.lua blob 16451bce0e7e07e370cc9c168fc015ce52aa99b4.

## Coverage ledger / Registro de cobertura

All eight methods below are statically reviewed in both languages; shared/client/server importing environment, not Cfx exports. Colon syntax passes self. Global Locale aliases Class; Class.__index points to Class. The import entrypoint is a separate loader, not a ninth callable method. Reconciliation with the 1,341-entry public catalog remains pending.

Os oito métodos abaixo foram revisados estaticamente nos dois idiomas; ambiente importador compartilhado/cliente/servidor, sem exports Cfx. A sintaxe com dois-pontos passa self. Locale global referencia Class; Class.__index aponta para Class. O ponto de importação é um carregador separado, não um nono método. Reconciliação com o catálogo público de 1.341 entradas pendente.

| ID | Signature | PT-BR | EN-US |
|---|---|---|---|
| qb-locale:01 | Locale:new(options) | options: tabela opcional; locale padrão en, warnOnMissing ativo salvo false, fallbackLang objeto de fallback, phrases tabela inicial. Retorna instância com metatable e frases próprias. | options: optional table; locale defaults to en, warnOnMissing enabled unless false, fallbackLang fallback object, phrases initial table. Returns instance with metatable and independent phrases. |
| qb-locale:02 | Locale:extend(phrases,prefix) | phrases: tabela; prefix: string opcional. Achata tabelas aninhadas em chaves separadas por ponto, sobrescreve folhas existentes. Sem retorno. | phrases: table; prefix: optional string. Flattens nested tables into dotted keys, overwrites existing leaves. No return. |
| qb-locale:03 | Locale:clear() | Substitui tabela de frases por tabela vazia. Sem retorno. | Replaces phrase table with an empty table. No return. |
| qb-locale:04 | Locale:replace(phrases) | Limpa e estende com tabela fornecida ou vazia. Sem retorno. | Clears and extends with supplied or empty table. No return. |
| qb-locale:05 | Locale:locale(value) | value opcional; se truthy, define idioma atual. Retorna idioma atual; não recarrega traduções. | Optional value; if truthy, sets current locale. Returns current locale; does not reload translations. |
| qb-locale:06 | Locale:has(key) | key: chave de frase; retorna booleano indicando valor diferente de nil, inclusive false. Não consulta fallback. | key: phrase key; returns boolean indicating non-nil value, including false. Does not consult fallback. |
| qb-locale:07 | Locale:delete(key) | key: string; remove chave exata e descendentes com prefixo key seguido de ponto. Sem retorno. | key: string; removes exact key and descendants prefixed by key followed by a dot. No return. |
| qb-locale:08 | Locale:t(key,substitutions) | key: chave; substitutions: tabela opcional. Retorna texto com marcadores substituídos, ou resultado do fallback, ou a própria chave. | key: phrase key; substitutions: optional table. Returns interpolated text, fallback result, or key itself. |

## PT-BR

O caminho legado @qb-core/shared/locale.lua é destinado à identidade QB fornecida pelo PR Bridge. O arquivo shared/locale.lua lê bridge/compat/qb/locale.lua do recurso pr_bridge, compila em modo textual com _ENV do consumidor e executa o chunk. As duas chamadas assert propagam falhas de leitura ou compilação. QB/QBX originais continuam proprietários dos respectivos arquivos quando utilizados. O manifest declara provide("qb-core") e inclui shared/locale.lua; a identidade estática deve ser desativada quando coexistir com o framework original, conforme comentários do manifest.

O módulo não consulta o core QB nem a locale do host. A tradução usa frases string; valores de outros tipos seguem o caminho de ausência. fallbackLang deve oferecer método t; a proteção evita somente fallback direto para a própria instância, não ciclos indiretos. Sem fallback, pode imprimir aviso e retorna a chave original. Marcadores %{name} sem valor permanecem intactos; valores false e zero são convertidos em texto. O retorno de gsub é limitado a um valor pelos parênteses. Não há validação geral dos tipos de argumentos.

## EN-US

The legacy @qb-core/shared/locale.lua path targets the QB identity provided by PR Bridge. shared/locale.lua reads bridge/compat/qb/locale.lua from pr_bridge, compiles it in text mode using the consumer's _ENV and executes the chunk. Both assert calls propagate read or compilation failures. Original QB/QBX retain ownership of their respective files when used. The manifest declares provide("qb-core") and includes shared/locale.lua; the static identity must be disabled when coexisting with the original framework, as described in manifest comments.

The module does not query the QB core or host locale. Translation uses string phrases; other value types follow the missing-phrase path. fallbackLang must offer a t method; the guard prevents only direct self-fallback, not indirect cycles. Without fallback, it may print a warning and returns the original key. Unresolved %{name} placeholders remain intact; false and zero values are converted to text. Parentheses restrict gsub to one return value. No general argument type validation is performed.

## Lua examples / Exemplos Lua

After importing the legacy locale file in the consumer manifest / Após importar o arquivo legado de locale no manifest consumidor:

```lua
local fallback = Locale:new({ locale = 'en', phrases = { menu = { close = 'Close' } } })
local lang = Locale:new({
    locale = 'pt-br',
    fallbackLang = fallback,
    phrases = { menu = { hello = 'Olá, %{name}' } }
})
local greeting = lang:t('menu.hello', { name = 'Pierre' })
local close = lang:t('menu.close')
lang:extend({ menu = { open = 'Abrir' } })
local exists = lang:has('menu.open')
lang:delete('menu.open')
local current = lang:locale()
lang:replace({ menu = { open = 'Abrir' } })
lang:clear()
```

Static example, not runtime tested. No existing examples, functional code or layout modified. / Exemplo estático, sem teste em runtime. Nenhum exemplo existente, código funcional ou layout alterado.
