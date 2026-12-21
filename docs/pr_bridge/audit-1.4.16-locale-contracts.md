# Locale — PR Bridge 1.4.16

Source / Fonte: [bridge/locale.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/locale.lua), blob SHA `83976b3f815ed362b7c97ab833fef3bb71a3d378`. Manifest blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4` loads this as a shared script after core. Static review / Revisão estática, 2026-12-21. No runtime tests / Sem testes em runtime.

## PT-BR

O módulo reutiliza PRBridgeLocale no ambiente Lua quando já existe; Locale é o alias da classe. Funciona nos contextos compartilhados cliente/servidor. Não declara exports Cfx próprios. Depende de PRCore.loadJson para JSON, natives de recursos e convars, e opcionalmente Debug e cache de configurações. A configuração prioriza cache, pr_bridge:locale, locale e qb_locale; normaliza nomes e usa en-us como padrão.

| ID | Assinatura | Contrato |
|---|---|---|
| L01 | Locale.new(_, opts?) | Constrói instância; use Locale:new(opts). Opções: fallbackLang (objeto com phrases/currentLocale), currentLocale ou locale, warnOnMissing (boolean, padrão true), phrases (tabela). Retorna instância. |
| L02 | Locale:extend(phrases, prefix?) | Tabela de frases; prefixo opcional. Achata tabelas aninhadas em chaves pontuadas e sobrescreve entradas. Sem retorno. |
| L03 | Locale:clear() | Esvazia frases próprias; não remove fallback. Sem retorno. |
| L04 | Locale:replace(phrases?) | Limpa e estende com tabela ou vazio. Sem retorno. |
| L05 | Locale:locale(newLocale?) | Define nome se truthy; retorna nome atual, possivelmente nil. Não recarrega arquivo. |
| L06 | Locale:t(key, subs?, ...) | Busca chave; substitui tokens literais %{key} com tabela ou usa string.format com argumentos posicionais. Retorna texto, fallback ou chave; formato inválido preserva frase. Aviso opcional via Debug. |
| L07 | Locale:has(key) | Booleano de existência local, sem consultar fallback. |
| L08 | Locale:delete(phraseTarget, prefix?) | String remove chave exata; tabela percorre recursivamente chaves, prefixo opcional. Sem retorno. |
| L09 | Locale.getConfiguredName() | Alias de getConfiguredLocale; retorna nome normalizado. |
| L10 | Locale.init(invokingResource?) | Resolve recurso explícito, invocador ou atual. Procura locale/locales, na raiz ou bridge/, em Lua ou JSON; candidatos configurados, inglês e português. Retorna fachada pública; lança erro se arquivo ausente ou inválido. |
| L11 | public:t(key, subs?, ...) / public.t(key, subs?, ...) | Tradução delegada; aceita ponto ou dois-pontos com chave string. Retorna texto ou chave. |
| L12 | public:has(key) / public.has(key) | Existência local; retorna booleano. |
| L13 | public:extend(newPhrases, prefix?) | Estende frases; sem retorno. Usar dois-pontos. |
| L14 | public:replace(newPhrases?) | Substitui frases; sem retorno. Usar dois-pontos. |
| L15 | public:locale(newLoc?) / public.locale(newLoc?) | Normaliza nome string não vazio e sincroniza currentLocale; retorna nome. Não recarrega arquivo. |
| L16 | public:delete(target, prefix?) | Remove chave ou tabela de chaves; sem retorno. Usar dois-pontos. |
| L17 | public.getAll() | Retorna cópia superficial da tabela de frases achatadas. |
| L18 | public(key, ...) | Metamétodo __call; traduz chave. |
| L19 | tostring(public) | Metamétodo __tostring; nome atual ou string vazia. |
| L20 | translateKey(phrase, subs?, ...) | Privada; exige phrase string; substituição literal ou formatação protegida; retorna string. |
| L21 | normalizeLocaleName(localeName) | Privada; retorna en-us para entrada inválida/vazia, troca underscore por hífen, minúsculas e normaliza ptbr/enus. |
| L22 | addLocaleCandidate(list, seen, localeName) | Privada; adiciona variantes únicas, idioma base e variantes regionais; modifica tabelas, sem retorno. |
| L23 | getCachedLocale() | Privada; consulta Bridge.settings.get ou export GetCachedState do host iniciado via pcall; retorna nome não vazio ou nenhum valor. |
| L24 | getConfiguredLocale() | Privada; aplica precedência cache/convars e normalização; retorna string. |

Arquivos Lua podem retornar tabela ou definir Translations, Phrases, Locales ou outra tabela no ambiente de execução; instâncias Locale são reduzidas a phrases. A fachada expõe currentLocale, resource e path. Alterar locale não troca automaticamente as frases.

## EN-US

The module reuses PRBridgeLocale when already present in the Lua environment; Locale aliases the class. Shared client/server context. It declares no Cfx exports of its own. JSON loading requires PRCore.loadJson; resource and convar natives are used, with optional Debug and settings cache. Configuration precedence is cache, pr_bridge:locale, locale, qb_locale; names are normalized and default to en-us.

| ID | Signature | Contract |
|---|---|---|
| L01 | Locale.new(_, opts?) | Constructs an instance; call Locale:new(opts). Options: fallbackLang (object with phrases/currentLocale), currentLocale or locale, warnOnMissing (boolean, defaults true), phrases (table). Returns instance. |
| L02 | Locale:extend(phrases, prefix?) | Phrase table and optional prefix; flattens nested tables into dotted keys and overwrites entries. No return. |
| L03 | Locale:clear() | Clears own phrases, retaining fallback. No return. |
| L04 | Locale:replace(phrases?) | Clears and extends with table or empty table. No return. |
| L05 | Locale:locale(newLocale?) | Sets name if truthy; returns current name, possibly nil. Does not reload files. |
| L06 | Locale:t(key, subs?, ...) | Looks up key; substitutes literal %{key} tokens with table or uses string.format with positional arguments. Returns text, fallback or key; invalid formatting preserves phrase. Optional Debug warning. |
| L07 | Locale:has(key) | Boolean local existence check, excluding fallback. |
| L08 | Locale:delete(phraseTarget, prefix?) | String removes exact key; table recursively traverses keys with optional prefix. No return. |
| L09 | Locale.getConfiguredName() | Alias of getConfiguredLocale; returns normalized name. |
| L10 | Locale.init(invokingResource?) | Resolves explicit, invoking or current resource. Searches locale/locales at root or bridge/, Lua or JSON, configured candidates then English and Portuguese. Returns public facade; throws for missing or invalid translation file. |
| L11 | public:t(key, subs?, ...) / public.t(key, subs?, ...) | Delegated translation; dot or colon with string key. Returns text or key. |
| L12 | public:has(key) / public.has(key) | Local existence; returns boolean. |
| L13 | public:extend(newPhrases, prefix?) | Extends phrases; no return. Use colon. |
| L14 | public:replace(newPhrases?) | Replaces phrases; no return. Use colon. |
| L15 | public:locale(newLoc?) / public.locale(newLoc?) | Normalizes nonempty string name and synchronizes currentLocale; returns name. Does not reload files. |
| L16 | public:delete(target, prefix?) | Removes key or table of keys; no return. Use colon. |
| L17 | public.getAll() | Returns shallow copy of flattened phrase table. |
| L18 | public(key, ...) | __call metamethod; translates key. |
| L19 | tostring(public) | __tostring metamethod; current name or empty string. |
| L20 | translateKey(phrase, subs?, ...) | Private; requires string phrase; literal substitution or protected formatting; returns string. |
| L21 | normalizeLocaleName(localeName) | Private; returns en-us for invalid/empty input, replaces underscores with hyphens, lowercases and normalizes ptbr/enus. |
| L22 | addLocaleCandidate(list, seen, localeName) | Private; adds unique variants, base language and regional variants; mutates tables, no return. |
| L23 | getCachedLocale() | Private; reads Bridge.settings.get or started host GetCachedState export via pcall; returns nonempty name or no value. |
| L24 | getConfiguredLocale() | Private; applies cache/convar precedence and normalization; returns string. |

Lua files may return a table or define Translations, Phrases, Locales or another table in the execution environment; Locale instances are reduced to phrases. The facade exposes currentLocale, resource and path. Changing locale does not automatically replace phrases.

## Lua examples / Exemplos Lua

Shared context, after loading Locale / Contexto compartilhado, após carregar Locale. Static examples / Exemplos estáticos.

```lua
local lang = Locale:new({currentLocale = 'pt-br', phrases = {
    greeting = 'Olá %{name}', nested = { count = 'Total: %d' }
}})
assert(lang:t('greeting', {name = 'Pierre'}) == 'Olá Pierre')
assert(lang:t('nested.count', 3) == 'Total: 3')
lang:extend({extra = 'OK'})
assert(lang:has('extra'))
lang:delete('extra')
lang:locale('en-us')
lang:replace({hello = 'Hello'})
lang:clear()
local configured = Locale.getConfiguredName()
```

With a valid translation file in the calling resource / Com arquivo de tradução válido no recurso chamador:

```lua
local public = Locale.init(GetCurrentResourceName())
public:extend({demo = 'Hello %{name}'})
assert(public('demo', {name = 'Pierre'}) == 'Hello Pierre')
assert(public.t('demo', {name = 'Pierre'}) == public:t('demo', {name = 'Pierre'}))
assert(public.has('demo'))
local snapshot = public.getAll()
public:locale('pt-BR')
local name = tostring(public)
public:delete('demo')
-- replace intentionally replaces the entire local phrase table
-- replace substitui intencionalmente toda a tabela local de frases
public:replace(snapshot)
```

## Coverage ledger / Registro de cobertura

L01–L10: class and public entry points (L09 alias); L11–L17: returned facade methods; L18–L19: metamethods; L20–L24: private helpers (L24 same implementation as L09). All 24 records statically reviewed in both languages. No direct Cfx exports declared. Do not add 24 blindly to the 1341 public-signature total: reconcile against existing catalog IDs and alias policy first. Public website integration and runtime verification pending.

L01–L10: classe e entradas públicas (L09 alias); L11–L17: métodos da fachada retornada; L18–L19: metamétodos; L20–L24: auxiliares privadas (L24 mesma implementação de L09). Os 24 registros foram revisados estaticamente nos dois idiomas. Nenhum export Cfx direto declarado. Não somar 24 automaticamente às 1341 assinaturas públicas: reconciliar IDs existentes e política de aliases primeiro. Integração ao site e validação em runtime pendentes.
