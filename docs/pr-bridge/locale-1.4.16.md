# PR Bridge 1.4.16 — Locale / Localização

Source / Fonte: [bridge/locale.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/locale.lua), blob `83976b3f815ed362b7c97ab833fef3bb71a3d378`. Manifest / Manifesto: `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

Script compartilhado, client/server, carregado após core e antes de config. Reutiliza PRBridgeLocale se já presente no ambiente, atribuindo Locale e encerrando o chunk. Não declara exports nem eventos próprios. Não depende diretamente de ESX/QB/QBX; usa natives FiveM, PRCore.loadJson para JSON, Debug opcional e cache de configuração. O alias getConfiguredName referencia a função local, não uma nova implementação.

| ID | Contrato | Parâmetros | Retorno / comportamento |
|---|---|---|---|
| LOC01 | `translateKey(phrase, subs, ...)` | phrase: string; subs: nil/table/value; ...: format args | string; erro se phrase não string; nil mantém texto; tabela substitui tokens literais %{key}; outros usam string.format protegido, falha mantém texto |
| LOC02 | `Locale.new(_, opts)` | opts?: table {fallbackLang, currentLocale, locale, warnOnMissing, phrases} | instância Locale; fallback copia frases e idioma, sem avisos; avisos ativos por padrão |
| LOC03 | `Locale:extend(phrases, prefix)` | phrases: table; prefix?: string | sem retorno; achata tabelas em chaves pontuadas e sobrescreve folhas |
| LOC04 | `Locale:clear()` | — | sem retorno; substitui tabela de frases por vazia |
| LOC05 | `Locale:replace(phrases)` | phrases?: table | sem retorno; limpa e estende |
| LOC06 | `Locale:locale(newLocale)` | newLocale?: value | idioma atual; valor truthy altera metadado, não recarrega frases |
| LOC07 | `Locale:t(key, subs, ...)` | key: string; subs?: table/value; ... | tradução; frase ausente/não string avisa via Debug se disponível, consulta fallback ou devolve key |
| LOC08 | `Locale:has(key)` | key: string | boolean; presença não nil apenas na tabela própria |
| LOC09 | `Locale:delete(phraseTarget, prefix)` | phraseTarget: string/table; prefix?: string | sem retorno; string remove chave exata; tabela remove folhas recursivamente |
| LOC10 | `normalizeLocaleName(localeName)` | localeName: any | string; inválido/vazio vira en-us; troca _ por -, minúsculas, ptbr/enus viram pt-br/en-us |
| LOC11 | `addLocaleCandidate(list, seen, localeName)` | list: table; seen: table; localeName: string | sem retorno; acrescenta candidatos únicos em ordem, ignora inválidos |
| LOC12 | `getCachedLocale()` | — | nome não vazio ou nil; Bridge.settings.get tem precedência; senão export protegido se recurso iniciado |
| LOC13 | `getConfiguredLocale() / Locale.getConfiguredName()` | — | string normalizada; cache, pr_bridge:locale, locale, qb_locale, en-us |
| LOC14 | `Locale.init(invokingResource)` | invokingResource?: string | fachada pública com metatable; erros de arquivo ausente, compilação ou tabela ausente |
| LOC15 | `public:t(key, subs, ...) / public.t(key, subs, ...)` | key: string; subs?: table/value; ... | delega tradução; aceita ponto ou dois pontos |
| LOC16 | `public:has(key) / public.has(key)` | key: string | boolean; aceita ponto ou dois pontos |
| LOC17 | `public:extend(newPhrases, prefix)` | newPhrases: table; prefix?: string | sem retorno; delega extensão; usar dois pontos |
| LOC18 | `public:replace(newPhrases)` | newPhrases?: table | sem retorno; delega substituição; usar dois pontos |
| LOC19 | `public:locale(newLoc) / public.locale(newLoc)` | newLoc?: string | idioma atual; normaliza string não vazia e sincroniza public.currentLocale; não recarrega |
| LOC20 | `public:delete(target, prefix)` | target: string/table; prefix?: string | sem retorno; delega remoção; usar dois pontos |
| LOC21 | `public.getAll()` | — | cópia rasa da tabela de frases |
| LOC22 | `public(key, ...) / __call(_, key, ...)` | key: string; ...: substitution args | delega tradução |
| LOC23 | `tostring(public) / __tostring()` | — | public.currentLocale ou string vazia |
| LOC24 | `pcall callback for GetCachedState` | — | resultado de exports.pr_bridge:GetCachedState('locale'); protegido pelo chamador |

A inicialização escolhe recurso explícito, GetInvokingResource ou GetCurrentResourceName. Busca idioma configurado, inglês e português, nessa ordem, sem duplicatas. Para cada idioma tenta grafia original, minúscula, região maiúscula, idioma base e variantes en-US/en-us ou pt-BR/pt-br quando aplicáveis. Para cada candidato procura primeiro na raiz e depois em bridge/, na ordem locale/%s.lua, locales/%s.lua, locale/%s.json, locales/%s.json. O primeiro arquivo encontrado encerra a busca; não há mesclagem de idiomas nem fallback por chave na fachada criada por init. JSON é delegado a PRCore.loadJson com caminho @recurso/arquivo e true. Lua é compilado em modo texto com ambiente contendo Locale e acesso a _G; executa o chunk e aceita tabela retornada, Translations, Phrases, Locales ou primeira tabela do ambiente distinta de Locale. Instância Locale é convertida em phrases. Não é sandbox de segurança. Erros de execução podem propagar; não há validação estrutural completa. A fachada expõe resource, path e currentLocale.

Exemplo ilustrativo em ambiente onde Locale está carregado:

```lua
local l = Locale:new({ phrases = { greeting = "Olá, %{name}!" } })
print(l:t("greeting", { name = "Pierre" }))
assert(l:has("greeting"))
```

## EN-US

Shared client/server script loaded after core and before config. Reuses PRBridgeLocale if already present in the environment, assigns Locale and exits the chunk. Declares no exports or events of its own. No direct ESX/QB/QBX dependency; uses FiveM natives, PRCore.loadJson for JSON, optional Debug and configuration cache. The getConfiguredName alias references the local function, not a separate implementation.

| ID | Contract | Parameters | Return / behavior |
|---|---|---|---|
| LOC01 | `translateKey(phrase, subs, ...)` | phrase: string; subs: nil/table/value; ...: format args | string; errors for non-string phrase; nil preserves text; table replaces literal %{key} tokens; other values use protected string.format, failure preserves text |
| LOC02 | `Locale.new(_, opts)` | opts?: table {fallbackLang, currentLocale, locale, warnOnMissing, phrases} | Locale instance; fallback copies phrases and language without warnings; warnings enabled by default |
| LOC03 | `Locale:extend(phrases, prefix)` | phrases: table; prefix?: string | no return; flattens nested tables into dotted keys and overwrites leaves |
| LOC04 | `Locale:clear()` | — | no return; replaces phrase table with empty table |
| LOC05 | `Locale:replace(phrases)` | phrases?: table | no return; clears and extends |
| LOC06 | `Locale:locale(newLocale)` | newLocale?: value | current language; truthy value changes metadata, does not reload phrases |
| LOC07 | `Locale:t(key, subs, ...)` | key: string; subs?: table/value; ... | translation; missing/non-string phrase warns via Debug if available, queries fallback or returns key |
| LOC08 | `Locale:has(key)` | key: string | boolean; non-nil presence in own table only |
| LOC09 | `Locale:delete(phraseTarget, prefix)` | phraseTarget: string/table; prefix?: string | no return; string removes exact key; table recursively removes leaves |
| LOC10 | `normalizeLocaleName(localeName)` | localeName: any | string; invalid/empty becomes en-us; replaces _ with -, lowercases, ptbr/enus become pt-br/en-us |
| LOC11 | `addLocaleCandidate(list, seen, localeName)` | list: table; seen: table; localeName: string | no return; appends unique candidates in order, ignores invalid values |
| LOC12 | `getCachedLocale()` | — | nonempty name or nil; Bridge.settings.get takes precedence; otherwise protected export if resource started |
| LOC13 | `getConfiguredLocale() / Locale.getConfiguredName()` | — | normalized string; cache, pr_bridge:locale, locale, qb_locale, en-us |
| LOC14 | `Locale.init(invokingResource)` | invokingResource?: string | public facade with metatable; errors for missing file, compilation or missing table |
| LOC15 | `public:t(key, subs, ...) / public.t(key, subs, ...)` | key: string; subs?: table/value; ... | delegates translation; supports dot or colon |
| LOC16 | `public:has(key) / public.has(key)` | key: string | boolean; supports dot or colon |
| LOC17 | `public:extend(newPhrases, prefix)` | newPhrases: table; prefix?: string | no return; delegates extension; use colon |
| LOC18 | `public:replace(newPhrases)` | newPhrases?: table | no return; delegates replacement; use colon |
| LOC19 | `public:locale(newLoc) / public.locale(newLoc)` | newLoc?: string | current language; normalizes nonempty string and synchronizes public.currentLocale; does not reload |
| LOC20 | `public:delete(target, prefix)` | target: string/table; prefix?: string | no return; delegates removal; use colon |
| LOC21 | `public.getAll()` | — | shallow copy of phrase table |
| LOC22 | `public(key, ...) / __call(_, key, ...)` | key: string; ...: substitution args | delegates translation |
| LOC23 | `tostring(public) / __tostring()` | — | public.currentLocale or empty string |
| LOC24 | `pcall callback for GetCachedState` | — | result of exports.pr_bridge:GetCachedState('locale'); protected by caller |

Initialization selects the explicit resource, GetInvokingResource or GetCurrentResourceName. Searches configured language, English and Portuguese in that order without duplicates. For each language it tries original spelling, lowercase, uppercase region, base language and en-US/en-us or pt-BR/pt-br variants when applicable. For each candidate it searches the root first and then bridge/, in the order locale/%s.lua, locales/%s.lua, locale/%s.json, locales/%s.json. The first file found ends the search; no language merging or per-key fallback in the facade created by init. JSON is delegated to PRCore.loadJson with @resource/file path and true. Lua is compiled in text mode with an environment containing Locale and access to _G; executes the chunk and accepts a returned table, Translations, Phrases, Locales or first environment table other than Locale. Locale instances are converted to phrases. This is not a security sandbox. Runtime errors may propagate; full structural validation is absent. The facade exposes resource, path and currentLocale.

Illustrative example in an environment where Locale is loaded:

```lua
local l = Locale:new({ phrases = { greeting = "Hello, %{name}!" } })
print(l:t("greeting", { name = "Pierre" }))
assert(l:has("greeting"))
```

## Coverage / Cobertura

Full static source review / Revisão estática integral: LOC01–LOC24, including private helpers, class methods, facade methods, metamethods and protected callback. LOC13 alias counted once. No new public catalog count asserted; reconcile against existing 1,341 entries. No runtime execution of examples; site integration pending. / Sem execução dos exemplos; integração ao site pendente. Nenhuma alteração funcional.
