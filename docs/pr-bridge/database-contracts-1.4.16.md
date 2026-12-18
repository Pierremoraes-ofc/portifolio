# Database adapters, backup and Forge await — 1.4.16

Source: [bridge/database](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/database). Static audit of seven Lua files. Native driver behavior is not independently verified.

## SQL adapters

All active SQL server adapters expose driver, resource, context='server'; each returns early unless ActiveBridges.database matches its backend key.

| Backend | driver/resource | isReady() |
|---|---|---|
| oxmysql | oxmysql | Resource state contains start (includes starting) |
| mysql_async | mysql-async | Exact started and protected is_ready() literal true |
| ghmattimysql | ghmattimysql | Resource state contains start |
| default | driver none, resource nil | false |

GetResourceName() returns resource. All active adapters use callback mode when cb is function (returns nil), otherwise promise.new and Citizen.Await. Protected startup errors log ERROR and resolve nil or call cb(nil). No timeout; missing callback can leave await pending. Parameters default {}. Except transaction, callback shorthand in second argument is not normalized.

| Method (sql,parameters,cb) | oxmysql export | mysql-async export | ghmattimysql export |
|---|---|---|---|
| query | query | mysql_fetch_all | execute |
| execute | execute | mysql_execute | execute |
| insert | insert | mysql_insert | execute, extracts insertId/insert_id/[1] if table |
| scalar | scalar | mysql_fetch_scalar | first pairs value of first row |
| single | query then first row | query then first row | query then first row |
| prepare | prepare | emulated | emulated |
| rawExecute | rawExecute | emulated | emulated |
| update | execute then numeric affected rows | same | same |
| run | query or execute | same | same |

Native results passed through unless transformation specified. single returns first row or nil; ghm scalar first field order unspecified and false can collapse to nil. update uses tonumber(result.affectedRows or result.affected_rows) for tables, tonumber(result) otherwise. execute/write preserve provider payload. run recognizes first alphabetic token after whitespace, case-insensitive SELECT/SHOW/DESCRIBE/EXPLAIN only; comments and WITH not recognized. Aliases read/fetch/fetchAll=query, write=execute, auto=run.

### prepare and rawExecute emulation

mysql-async and ghmattimysql: if parameters[1] is table, executes sequential parameter sets and returns indexed results; otherwise executes one set. prepare uses run classification; read result with exactly one row and at most one field collapses to value (empty row nil); other results preserved. Writes use execute. rawExecute wraps numeric result as {affectedRows=result}, otherwise preserves payload. Callback mode runs in CreateThread and invokes cb with result; no transaction, rollback or batch atomicity; nil results may create holes. OX forwards native prepare/rawExecute instead.

### transaction(queries,parameters,cb)

Supports transaction(queries,cb). OX forwards queries and parameters or {} to native transaction, preserving result. Legacy drivers transform ipairs queries: string or table.query, per-statement values or parameters override shared parameters, default {}; each statement includes query,values,parameters. Calls mysql_transaction or transaction with statements,{},callback; normalizes native success to literal true. Startup error still nil. Atomicity depends on native driver.

### ready(cb)

Without function returns isReady(). With function starts thread polling every 50ms until ready then cb() without arguments; returns nil. No timeout or cancellation.

## Default client/server

driver='none', resource=nil, context client/server. isReady false, GetResourceName nil. query/execute/insert/scalar/single/prepare/rawExecute/transaction log warning, call third-argument callback with nil if function, return nil. ready(cb) calls cb(false) and returns false. Aliases read/fetch/fetchAll=query; run/update/write=execute. No auto alias directly declared. Client warning says server-only or unavailable; server warning says no supported resource. No SQL execution.

## Backup factory

backup/server.lua returns factory(database,defaultResource) -> backup table. create(options), run and export same function. Non-table options converted to {mode=options}.

| Option | Contract |
|---|---|
| mode/type | schema aliases table/tables/schema/structure; data aliases insert/inserts/data/dados; otherwise both; lowercases and strips spaces/underscore/hyphen |
| resource/targetResource | destination resource, default defaultResource |
| path/file | default backups/database.sql; backslash normalized, leading slash stripped, rejects empty, any '..' or colon; appends .sql if needed |
| tables | string or nonempty array of names; otherwise discovers base tables via SHOW FULL TABLES, sorts |
| dropTable | emits DROP TABLE IF EXISTS unless false |
| rowsPerInsert | floor numeric, min 1, default 100 |

Schema uses SHOW CREATE TABLE via single; data uses SHOW COLUMNS and SELECT *; emits explicit column INSERT batches. Identifier quoting doubles backticks, rejects empty/NUL. Values nil/nonfinite numbers -> NULL; booleans 1/0; numbers tostring; strings escape backslash, NUL, LF, CR, Ctrl-Z and double apostrophes. Other values tostring. Output wraps foreign key checks off/on. Saves via SaveResourceFile(resource,path,content,#content).

Success true,{resource,path,mode,tables,rows,bytes}. Failure false,reason: write_unavailable, database_unavailable, database_not_ready, invalid_resource, invalid_path, invalid_table, tableName:invalid_table, tableName:schema_unavailable, save_failed. Only literal false from SaveResourceFile counts as failure. Query nil may become empty table and yield apparently successful incomplete backup. No protected exception handling, consistent snapshot, streaming, compression, encryption, restore API, directory creation or access authorization in this module. Full rows and output held in memory. SQL mode and binary/complex values not validated. Default schema includes destructive DROP statements; review before restore. Restrict backup access because it may contain sensitive player data.

## Forge native await

forge_native_await.lua factory(ports) requires ports.database and ports.isCurrent; asserts driver oxmysql and context server. Captures query,execute,insert,update,scalar,single,transaction,prepare,rawExecute,isReady references. No SQL at construction. Returns api with Database table and OperationalReady=false.

Each Database method is callable table: Database.query(sql,params,callback), Database.query(sql,callback), Database.query.await(sql,params); same shapes for all nine methods. Dot syntax. Calls installed PR method with sql,params,wrapped callback; preserves all returns. Before call asserts scope not closed, protected isCurrent literal true, and all captured references unchanged. Pending increments for invocation and separately for callback; decrements on return and first callback completion. Provider/callback exceptions rethrown. Repeated callback still invokes consumer but only first decrements pending. No callback timeout; late callback after Close still delivered. IsReady()/Database.isReady() validates scope then calls captured ready function. Close() marks closed and returns pending==0. Progress() returns {closed,pending,complete=closed and pending==0,operationalReady=false}. No cancellation or reopen. OperationalReady remains false.

## Examples

```lua
local rows = Bridge.db.query('SELECT id FROM players WHERE id = ?', { id })
Bridge.db.query('SELECT id FROM players WHERE id = ?', { id }, function(rows)
    -- nil may indicate a startup failure
end)
local affected = Bridge.db.update('UPDATE players SET name = ? WHERE id = ?', { name, id })
```

Examples assume installed Bridge.db alias and matching driver placeholder syntax/schema; not executed.

## Notas PT-BR

OX e GHM consideram starting como pronto; MySQL Async exige started e is_ready true. Await não possui timeout. prepare/rawExecute legados são emulações sequenciais, não transações. update normaliza linhas afetadas, execute mantém retorno nativo. Backup pode interpretar consulta nil como tabela vazia, não garante snapshot consistente e inclui DROP TABLE por padrão. Forge await valida identidade das funções e escopo, contabiliza callbacks pendentes e não cancela operações. Auditoria estática dos sete arquivos, sem testes SQL, restauração ou validação dos exports externos.
