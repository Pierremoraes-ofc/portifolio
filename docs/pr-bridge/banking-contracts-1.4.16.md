# Banking adapters and Forge society — 1.4.16

Source: [bridge/banking](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/banking). Static audit of 17 Lua files. Contracts below describe PR wrappers, not verified upstream exports.

## Shared factory

factory(resourceName,methods) returns banking table. External exports resolved by mapping, called with receiver under pcall; only first result retained. Missing mapping or exception returns nil; exception optionally logs WARNING. Framework path instead calls Bridge.framework[method] dynamically using canonical method name, not mapping value; no pcall and false collapses to nil through and/or expression.

| Signature | Return |
|---|---|
| GetResourceName() | resourceName |
| GetPlayerAccountBalance(player,accountType) | tonumber(result) or 0 |
| AddPlayerAccountBalance(player,accountType,amount,reason) | result ~= false |
| RemovePlayerAccountBalance(player,accountType,amount,reason) | result ~= false |
| GetJobAccountBalance(account) | tonumber(result) or 0 |
| AddJobAccountBalance(account,amount,reason) | result ~= false |
| RemoveJobAccountBalance(account,amount,reason) | result ~= false |

Player mutations also accept (player,amount,reason) when second argument numeric. Default accountType bank, reason pr_bridge. External player reads pass player only; mutations pass player,amount,reason, ignoring accountType. Framework reads pass player,accountType; mutations pass player,accountType,amount,reason. Job reads pass account; mutations account,amount,reason. Aliases GetAccountBalance/AddAccountBalance/RemoveAccountBalance point to player methods, not job methods. No amount validation, transaction atomicity, or balance verification in factory. Nil including missing export or caught exception becomes true for mutations; framework false also collapses to nil. Table balances become 0 unless convertible by tonumber.

## Provider export mappings

Each row lists native read/add/remove in that order. All seven client.lua files return empty tables.

| Backend | Resource | Player exports | Job exports |
|---|---|---|---|
| fd | fd_banking | GetAccount / AddMoney / RemoveMoney | GetAccount / AddMoney / RemoveMoney |
| kartik | kartik-banking | GetAccountBalance / AddAccountBalance / RemoveAccountBalance | GetAccountBalance / AddAccountBalance / RemoveAccountBalance |
| okok | okokBanking | GetAccount / AddMoney / RemoveMoney | GetAccount / AddMoney / RemoveMoney |
| qb_banking | qb-banking | GetAccountBalance / AddMoney / RemoveMoney | GetAccountBalance / AddMoney / RemoveMoney |
| renewed | Renewed-Banking | getAccountMoney / addAccountMoney / removeAccountMoney | getAccountMoney / addAccountMoney / removeAccountMoney |
| tgiann | tgiann-bank | GetAccountBalance / AddMoney / RemoveMoney | GetJobAccountBalance / AddJobMoney / RemoveJobMoney |
| default | framework / Renewed-Banking | Canonical framework methods | Framework canonical methods or Renewed getAccountMoney / addAccountMoney / removeAccountMoney |

All external adapters expose the seven factory functions and three aliases above, without overrides.

## Default adapter

GetResourceName() returns Renewed-Banking when its resource state contains 'start' (including starting), otherwise framework. Player operations always delegate framework factory, even when resource name is Renewed. Job operations dynamically choose Renewed when state contains start; read tonumber or 0, mutations require literal true (unlike factory). No fallback to framework after failed Renewed call. Protected Renewed call retains first result, logs warning on error. Default passes lower-case mapping values to framework factory but framework path ignores mapping and resolves canonical names. Same three player aliases.

## Private Forge society extension

forge_society.lua returns factory(ports). Requires ports.banking, ports.renewed, ports.resourceState, ports.isCurrent; asserts public GetResourceName and raw GetJobAccount/CreateJobAccount/handleTransaction functions plus three public job operations. Captures functions at construction. Initial phase prepared, entered=0, OperationalReady=false (never changed in this module).

| Signature | Contract |
|---|---|
| Open() | true on prepared/current scope, exact Renewed-Banking state started and public resource name Renewed-Banking; otherwise false,banking_scope_not_repeatable or renewed_provider_not_ready |
| Close() | phase closed; true; no waiting |
| Progress() | {phase,pending=entered,complete=(closed and entered==0)} |
| JobAccountExists(name) | true if raw GetJobAccount returns matching record, false if nil |
| EnsureJobAccount(name,label,balance) | true,exists for existing record; otherwise raw CreateJobAccount({name=name,label=label},balance), asserts matching acknowledged record, true,created |
| RecordJobTransaction(name,data) | asserts table; forwards name,title,amount,message,issuer,receiver,type to raw handleTransaction; preserves returns |
| GetJobAccountBalance(...) | delegates captured public operation |
| AddJobAccountBalance(...) | delegates captured public operation |
| RemoveJobAccountBalance(...) | delegates captured public operation |

All operational methods use invoke: requires phase open and isCurrent() protected result literal true, otherwise nil,banking_scope_closed. Tracks pending count around protected invocation; rethrows original error with level 0, preserves all returns. Account records must be nil or table with id==name; unexpected values assert. Ensure rechecks live after lookup, before creation. Close does not cancel in-flight operation; no atomic create lock or post-create live check. Open not repeatable after success or close; failed readiness while prepared may be retried. Transaction recording is separate from balance mutation. Private extension does not change public money semantics.

renewed/forge_control.lua factory(e) returns {Readiness=function() return e.exports['Renewed-Banking']:ForgeBankingReadiness() end}. Lazy native call, no protection or normalization; external readiness implementation not audited.

## Notas PT-BR

Os sete adapters client retornam tabelas vazias. O factory aceita assinatura abreviada para movimentações de conta pessoal, mas ignora accountType nos providers externos. Retorno nil pode ser interpretado como sucesso inclusive após exceção capturada; no framework até false pode virar nil. Default usa Renewed somente para contas empresariais, mantendo contas pessoais no framework. A extensão Forge exige estado started e escopo atual, valida registros pelo id, contabiliza chamadas pendentes e não cancela operações em andamento. Registro de transação não equivale a movimentação financeira. Não há garantia de atomicidade ou persistência. Auditoria estática; nenhum teste de saldo real, nenhuma alteração funcional.
