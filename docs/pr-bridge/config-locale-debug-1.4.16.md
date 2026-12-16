# PR Bridge 1.4.16 — Configuração, localização e diagnóstico / Configuration, localization and diagnostics

Static source review / Revisão estática; examples not executed / exemplos não executados. Shared context, no direct exports declared in these files / contexto compartilhado, sem exports diretos nestes arquivos.

## Source coverage / Cobertura

- bridge/config.lua: `839ae910b6a3598feff7e225b3dd960546f81ab7`
- bridge/debug.lua: `744c5c445eab597608953d6d03eac25ce3ffebe5`
- bridge/locale.lua: `83976b3f815ed362b7c97ab833fef3bb71a3d378`
- bridge/player_lifecycle.lua: `6bdce71bef617eb966e18688717a038b032c0119`

## PT-BR

ConfigBridge define prioridades por categoria; a ordem importa. Config.Framework e Database usam auto, Target usa native, interface svelte. compatFramework forge seleciona destino ativo; compatQBCore preserva QB/QBX nativo. Contas ESX money→cash e bank→bank; não inventa black_money. compatServices aceita false ou resource/export; AddItems registra definições, não entrega itens. compatCommitJobs permite persistência QBX explicitamente; SSN não é citizenid. Webhooks usam convars privadas. forge:kernel=true força Framework=forge. Lifecycle é passivo: produtores publicam snapshots via pr_lib.cache.set; não há assinaturas ou eventos derivados nesse arquivo.

Locale.init procura idioma configurado, inglês e português, com variantes de região e idioma base, em locale/locales sob raiz ou bridge/, Lua antes de JSON conforme ordem do código. Lua aceita tabela retornada, Translations, Phrases, Locales ou outra tabela do ambiente. A fachada guarda resource, path e currentLocale. Debug usa níveis DEBUG, INFO, SUCCESS, WARNING, ERROR e aliases log/warn; não lança erro apenas por chamar error.

## EN-US

ConfigBridge defines ordered category priorities. Config.Framework and Database default to auto, Target to native, interface to svelte. compatFramework forge selects active backend; compatQBCore preserves native QB/QBX. ESX accounts map money→cash and bank→bank; black_money is not invented. compatServices accepts false or resource/export; AddItems registers definitions, not item delivery. compatCommitJobs explicitly enables QBX persistence; SSN is not citizenid. Webhooks use private convars. forge:kernel=true forces Framework=forge. Lifecycle is passive: producers publish snapshots through pr_lib.cache.set; this file declares no signatures or derived events.

Locale.init searches configured language, English and Portuguese, including regional and base variants, in locale/locales under root or bridge/, Lua before JSON according to source order. Lua accepts returned table, Translations, Phrases, Locales or another environment table. The facade stores resource, path and currentLocale. Debug uses DEBUG, INFO, SUCCESS, WARNING, ERROR and log/warn aliases; calling error does not itself raise an exception.

## Signature coverage / Cobertura de assinaturas

Examples assume loaded shared globals, `l` is a Locale instance and `p` is an initialized facade. / Exemplos pressupõem globais compartilhadas carregadas, `l` é instância Locale e `p` é fachada inicializada.

| Signature | Lua example | PT-BR | EN-US |
|---|---|---|---|
| `Locale.new(_, opts)` | `Locale:new({phrases={hello='Hi'}})` | Cria instância; opts aceita fallbackLang, currentLocale/locale, warnOnMissing e phrases. Avisos ativos por padrão. | Creates instance; opts accepts fallbackLang, currentLocale/locale, warnOnMissing and phrases. Warnings enabled by default. |
| `Locale:extend(phrases, prefix)` | `l:extend({menu={open='Open'}})` | Achata tabelas em chaves pontuadas; prefixo opcional; sem retorno explícito. | Flattens tables into dotted keys; optional prefix; no explicit return. |
| `Locale:clear()` | `l:clear()` | Esvazia frases; sem retorno. | Clears phrases; no return. |
| `Locale:replace(phrases)` | `l:replace({hello='Hi'})` | Limpa e substitui frases; nil equivale a tabela vazia; sem retorno. | Clears and replaces phrases; nil means empty table; no return. |
| `Locale:locale(newLocale)` | `l:locale('pt-br')` | Define idioma se argumento truthy e retorna idioma atual; não recarrega frases. | Sets locale if argument is truthy and returns current locale; does not reload phrases. |
| `Locale:t(key, subs, ...)` | `l:t('hello', {name='Ana'})` | Retorna tradução, fallback ou chave; subs tabela substitui tokens %{nome}; outros valores usam string.format protegido. | Returns translation, fallback or key; table subs replaces %{name} tokens; other values use protected string.format. |
| `Locale:has(key)` | `l:has('hello')` | Booleano de presença, inclusive valores não string. | Presence boolean, including non-string values. |
| `Locale:delete(phraseTarget, prefix)` | `l:delete('hello')` | Remove chave string ou árvore de chaves; sem retorno. | Removes string key or key tree; no return. |
| `Locale.getConfiguredName()` | `Locale.getConfiguredName()` | Retorna idioma normalizado; cache, pr_bridge:locale, locale, qb_locale; padrão en-us. | Returns normalized locale; cache, pr_bridge:locale, locale, qb_locale; default en-us. |
| `Locale.init(invokingResource)` | `local p = Locale.init(GetCurrentResourceName())` | Retorna fachada pública ou lança erro se arquivo ausente/inválido; recurso explícito, invocador ou atual. | Returns public facade or raises error for missing/invalid file; explicit, invoking or current resource. |
| `public.t(self, key, subs, ...)` | `p:t('hello')` | Aceita ponto ou dois-pontos; retorna tradução. | Accepts dot or colon; returns translation. |
| `public.has(self, key)` | `p.has('hello')` | Aceita ponto ou dois-pontos; retorna booleano. | Accepts dot or colon; returns boolean. |
| `public.extend(_, newPhrases, prefix)` | `p:extend({hello='Hi'})` | Encaminha extensão; use dois-pontos; sem retorno. | Delegates extension; use colon; no return. |
| `public.replace(_, newPhrases)` | `p:replace({hello='Hi'})` | Substitui frases; use dois-pontos; sem retorno. | Replaces phrases; use colon; no return. |
| `public.locale(self, newLoc)` | `p.locale('pt_BR')` | Normaliza idioma não vazio, atualiza currentLocale e retorna nome; não recarrega arquivo. | Normalizes nonempty locale, updates currentLocale and returns name; does not reload file. |
| `public.delete(_, target, prefix)` | `p:delete('hello')` | Remove frases; use dois-pontos; sem retorno. | Deletes phrases; use colon; no return. |
| `public.getAll()` | `p.getAll()` | Retorna cópia superficial da tabela de frases. | Returns shallow copy of phrase table. |
| `public.__call(_, key, ...)` | `p('hello')` | Encaminha tradução. | Delegates translation. |
| `public.__tostring()` | `tostring(p)` | Retorna idioma atual ou string vazia. | Returns current locale or empty string. |
| `PRDebug.isEnabled()` | `PRDebug.isEnabled()` | Retorna Config.Debug == true quando Config existe; nil se ausente. | Returns Config.Debug == true when Config exists; nil if absent. |
| `PRDebug.setEnabled(state)` | `PRDebug.setEnabled(true)` | Altera Config.Debug apenas se Config existe; retorna estado. | Changes Config.Debug only if Config exists; returns state. |
| `PRDebug.log(...)` | `PRDebug.log('message')` | Imprime argumentos no nível log; somente quando Debug ativo; sem retorno. warning é alias de warn. | Prints arguments at log level only when Debug enabled; no return. warning aliases warn. |
| `PRDebug.info(...)` | `PRDebug.info('message')` | Imprime argumentos no nível info; somente quando Debug ativo; sem retorno. warning é alias de warn. | Prints arguments at info level only when Debug enabled; no return. warning aliases warn. |
| `PRDebug.success(...)` | `PRDebug.success('message')` | Imprime argumentos no nível success; somente quando Debug ativo; sem retorno. warning é alias de warn. | Prints arguments at success level only when Debug enabled; no return. warning aliases warn. |
| `PRDebug.warn(...)` | `PRDebug.warn('message')` | Imprime argumentos no nível warn; somente quando Debug ativo; sem retorno. warning é alias de warn. | Prints arguments at warn level only when Debug enabled; no return. warning aliases warn. |
| `PRDebug.warning(...)` | `PRDebug.warning('message')` | Imprime argumentos no nível warning; somente quando Debug ativo; sem retorno. warning é alias de warn. | Prints arguments at warning level only when Debug enabled; no return. warning aliases warn. |
| `PRDebug.error(...)` | `PRDebug.error('message')` | Imprime argumentos no nível error; somente quando Debug ativo; sem retorno. warning é alias de warn. | Prints arguments at error level only when Debug enabled; no return. warning aliases warn. |
| `PRDebug.__call(_, ...)` | `PRDebug('message')` | Equivale a log. | Equivalent to log. |
| `Debug(level, ...)` | `Debug('WARNING', 'message')` | Nível reconhecido seleciona cor; caso contrário imprime primeiro argumento em DEBUG; sem retorno. | Recognized level selects color; otherwise prints first argument at DEBUG; no return. |

## Pending / Pendente

Private helpers, full provider priority table, individual config field coverage, site integration and catalog reconciliation remain pending. / Helpers privados, tabela completa de prioridades, cobertura individual de campos, integração ao site e reconciliação do catálogo permanecem pendentes.
