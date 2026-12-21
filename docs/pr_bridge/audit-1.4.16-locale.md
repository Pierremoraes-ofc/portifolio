# Locale — PR Bridge 1.4.16

Source / Fonte: [bridge/locale.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/locale.lua), blob `83976b3f815ed362b7c97ab833fef3bb71a3d378`. Shared client/server script; no direct exports declared in this file. / Script compartilhado cliente/servidor; nenhum export direto declarado neste arquivo.

## Coverage / Cobertura

Each row is a source-level signature record, not a claim of a unique public catalog entry. / Cada linha registra uma assinatura da fonte, sem afirmar equivalência a uma entrada única do catálogo público. Static review only / revisão estática.

| ID | Signature | PT-BR: parâmetros e retorno | EN-US: parameters and return |
|---|---|---|---|
| LOC-01 | Locale:new(opts) | Opções opcionais: phrases, fallbackLang, currentLocale ou locale, warnOnMissing (padrão true). Retorna instância. | Optional options: phrases, fallbackLang, currentLocale or locale, warnOnMissing (default true). Returns instance. |
| LOC-02 | Locale:extend(phrases, prefix) | Tabela de frases e prefixo opcional; achata tabelas aninhadas com pontos. Sem retorno. | Phrase table and optional prefix; flattens nested tables with dots. No return. |
| LOC-03 | Locale:clear() | Remove todas as frases locais. Sem retorno. | Removes all local phrases. No return. |
| LOC-04 | Locale:replace(phrases) | Substitui frases locais por tabela ou tabela vazia. Sem retorno. | Replaces local phrases with table or empty table. No return. |
| LOC-05 | Locale:locale(newLocale) | Nome opcional; atualiza se truthy e retorna idioma atual, possivelmente nil. | Optional name; updates if truthy and returns current locale, possibly nil. |
| LOC-06 | Locale:t(key, subs, ...) | Chave, substituições opcionais em tabela ou argumentos de string.format. Retorna texto, fallback ou chave. | Key, optional table substitutions or string.format arguments. Returns text, fallback or key. |
| LOC-07 | Locale:has(key) | Retorna booleano de presença local, sem consultar fallback. | Returns local presence boolean, without checking fallback. |
| LOC-08 | Locale:delete(phraseTarget, prefix) | Chave string ou tabela aninhada; prefixo opcional para tabela. Sem retorno. | String key or nested table; optional prefix for table. No return. |
| LOC-09 | Locale.getConfiguredName() | Retorna nome normalizado do idioma configurado. Alias de getConfiguredLocale. | Returns normalized configured locale name. Alias of getConfiguredLocale. |
| LOC-10 | Locale.init(invokingResource) | Nome opcional do recurso; retorna fachada pública ou lança erro se arquivo ausente/inválido. | Optional resource name; returns public facade or raises on missing/invalid file. |
| LOC-11 | public:t(key, subs, ...) | Mesmo contrato de tradução; aceita também public.t(key, subs, ...). | Same translation contract; also accepts public.t(key, subs, ...). |
| LOC-12 | public:has(key) | Presença local; aceita public.has(key). Retorna booleano. | Local presence; accepts public.has(key). Returns boolean. |
| LOC-13 | public:extend(newPhrases, prefix) | Acrescenta tabela e prefixo opcional. Sem retorno. Usar dois pontos. | Adds table and optional prefix. No return. Use colon syntax. |
| LOC-14 | public:replace(newPhrases) | Substitui tabela. Sem retorno. Usar dois pontos. | Replaces table. No return. Use colon syntax. |
| LOC-15 | public:locale(newLoc) | Nome string não vazio opcional; normaliza e atualiza currentLocale; retorna nome. Aceita chamada por ponto com string. | Optional nonempty string; normalizes and updates currentLocale; returns name. Accepts dot call with string. |
| LOC-16 | public:delete(target, prefix) | Remove chave ou tabela; prefixo opcional. Sem retorno. Usar dois pontos. | Removes key or table; optional prefix. No return. Use colon syntax. |
| LOC-17 | public.getAll() | Retorna cópia superficial das frases achatadas. | Returns shallow copy of flattened phrases. |
| LOC-18 | public(key, ...) | Alias invocável de tradução via __call. Retorna texto ou chave. | Callable translation alias via __call. Returns text or key. |
| LOC-19 | tostring(public) | __tostring retorna idioma atual ou string vazia. | __tostring returns current locale or empty string. |

## Resolution / Resolução

PT-BR: A classe reutiliza PRBridgeLocale se já existir no ambiente. O idioma é obtido do cache Bridge.settings ou, em outro recurso quando iniciado, de GetCachedState("locale"). Depois consulta as convars pr_bridge:locale, locale e qb_locale, nessa ordem. O padrão é en-us. Normaliza underscores, caixa e os aliases ptbr/enus. Locale.init procura no recurso explícito, invocador ou atual, nos diretórios locale/ e locales/, com e sem prefixo bridge/, em Lua e JSON. Tenta variantes do idioma configurado, inglês e português. JSON usa PRCore.loadJson; Lua usa ambiente com Locale e acesso a _G. A fachada expõe currentLocale, resource e path. Alterar locale na fachada não recarrega arquivos. Substituições %{chave} são literais; falhas de string.format preservam a frase. Chaves ausentes podem gerar Debug WARNING e consultar fallback.

EN-US: The class reuses PRBridgeLocale if already present in the environment. Locale comes from Bridge.settings cache or, in another resource when started, GetCachedState("locale"). Then it checks pr_bridge:locale, locale and qb_locale convars in that order. Default is en-us. It normalizes underscores, case and ptbr/enus aliases. Locale.init searches the explicit, invoking or current resource, in locale/ and locales/, with and without bridge/ prefix, in Lua and JSON. It tries configured language variants, English and Portuguese. JSON uses PRCore.loadJson; Lua uses an environment with Locale and access to _G. The facade exposes currentLocale, resource and path. Changing facade locale does not reload files. %{key} substitutions are literal; string.format failures preserve the phrase. Missing keys may generate a Debug WARNING and consult fallback.

## Lua examples / Exemplos Lua

Run where Locale is loaded / Executar onde Locale estiver carregado. These examples are statically reviewed, not runtime-tested / Exemplos revisados estaticamente, sem teste em runtime.

```lua
local lang = Locale:new({ currentLocale = "pt-br", phrases = {
    greeting = "Olá, %{name}!", count = "%d itens"
}})
assert(lang:t("greeting", { name = "Pierre" }) == "Olá, Pierre!")
assert(lang:t("count", 2) == "2 itens")
lang:extend({ menu = { close = "Fechar" } })
assert(lang:has("menu.close"))
lang:delete("menu.close")
assert(not lang:has("menu.close"))
lang:replace({ ready = "Pronto" })
lang:clear()
```

With an existing translation file in the resource / Com arquivo de tradução existente no recurso:

```lua
local public = Locale.init(GetCurrentResourceName())
public:extend({ audit = { ready = "Ready" } })
assert(public("audit.ready") == "Ready")
assert(public.has("audit.ready"))
local snapshot = public.getAll()
public:delete("audit.ready")
print(tostring(public))
```

Coverage status / Estado: 19 source-level public/class/metamethod records; internal helpers described in resolution, not counted as public signatures. Public catalog integration and runtime verification pending. / 19 registros de classe, fachada e metamétodos; auxiliares internos descritos na resolução, sem contagem como assinaturas públicas. Integração ao catálogo e validação em runtime pendentes.
