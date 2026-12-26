import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
import openapiTS, { astToString } from 'openapi-typescript';

// The checked-in snapshot keeps SDK builds independent of a running Nest app.
// Pass --schema <backend>/contracts/openapi.json to import or compare a new one.
const dir = fileURLToPath(new URL('../generated/', import.meta.url));
const schemaArg = process.argv.indexOf('--schema');
const check = process.argv.includes('--check');
const input = schemaArg < 0 ? resolve(dir, 'openapi.json') : resolve(process.argv[schemaArg + 1]);
const doc = JSON.parse(await readFile(input, 'utf8'));
assert.equal(doc.openapi, '3.1.0');
const operations = {};
const inputs = [];
for (const [path, methods] of Object.entries(doc.paths)) {
  for (const [method, operation] of Object.entries(methods)) {
    const { operationId: id, tags, responses, parameters, requestBody } = operation;
    assert(id && !Object.hasOwn(operations, id), 'Duplicate or missing operationId: ' + id);
    const status = Object.keys(responses).find((s) => /^[23]\d\d$/.test(s));
    const contentType = Object.keys(responses[status].content ?? {})[0] ?? null;
    assert(operation['x-guard'] && operation.security, 'Missing access policy: ' + id);
    const pathParams = parameters.filter((p) => p.in === 'path').map((p) => p.name).sort();
    assert.deepEqual(pathParams, [...path.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort());
    const op = 'operations[' + JSON.stringify(id) + ']';
    const fields = [];
    if (pathParams.length) fields.push("path: " + op + "['parameters']['path']");
    const query = parameters.filter((p) => p.in === 'query');
    if (query.length) fields.push((query.some((p) => p.required) ? 'query' : 'query?') + ": " + op + "['parameters']['query']");
    if (requestBody?.content['multipart/form-data']) fields.push('body: FormData');
    if (requestBody?.content['application/json']) fields.push("body: " + op + "['requestBody']['content']['application/json']");
    const params = fields.length ? ' & { ' + fields.join('; ') + ' }' : '';
    inputs.push('  ' + id + ': Options' + params + ';');
    operations[id] = {
      method: method.toUpperCase(), path, group: tags[0], groupLabel: operation['x-group-label'],
      guard: operation['x-guard'], roles: operation['x-roles'],
      requestType: Object.keys(requestBody?.content ?? {})[0] ?? null, status: Number(status), contentType,
    };
  }
}
const header = '// Generated from contracts/openapi.json. Run api:generate to refresh.\n';
const ast = await openapiTS(doc, { alphabetize: true });
const types = header + astToString(ast);
const template = await readFile(new URL('client.ts.template', import.meta.url), 'utf8');
const catalog = Object.entries(operations).map(([id, op]) =>
  '  ' + JSON.stringify(id) + ': ' + JSON.stringify(op) + ',').join('\n');
const files = {
  'openapi.json': JSON.stringify(doc, null, 2) + '\n',
  'types.ts': types,
  'client.ts': header + template.replace('/* OPERATIONS */', () => catalog).replace('  /* INPUTS */', () => inputs.join('\n')),
  'operations.ts': header + "export { apiOperations, type ApiOperationId } from './client';\n",
  'index.ts': header + "export * from './client';\nexport type { components, operations, paths } from './types';\n",
};
if (!check) await mkdir(dir, { recursive: true });
for (const [name, content] of Object.entries(files)) {
  const path = resolve(dir, name);
  if (check) {
    if ((await readFile(path, 'utf8')) !== content) throw Error('Generated file is stale: ' + name);
  } else {
    await writeFile(path, content);
  }
}
console.log((check ? 'Verified ' : 'Generated ') + Object.keys(operations).length + ' API operations.');
