import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const inputPath = path.resolve(process.argv[2] ?? path.join(repositoryRoot, 'src', 'data', 'products.js'));
const outputPath = path.resolve(process.argv[3] ?? path.join(repositoryRoot, 'src', 'data', 'products.cleaned.js'));
const source = await readFile(inputPath, 'utf8');
const arrayStartMatch = /export\s+const\s+PRODUCTS\s*=\s*\[/.exec(source);

if (!arrayStartMatch) {
  throw new Error(`Não foi encontrada a declaração "export const PRODUCTS = [" em ${inputPath}`);
}

function skipTrivia(text, initialIndex) {
  let index = initialIndex;

  while (index < text.length) {
    if (/\s/.test(text[index]) || text[index] === ',') {
      index += 1;
      continue;
    }
    if (text.startsWith('//', index)) {
      const newline = text.indexOf('\n', index + 2);
      return newline === -1 ? text.length : skipTrivia(text, newline + 1);
    }
    if (text.startsWith('/*', index)) {
      const end = text.indexOf('*/', index + 2);
      return end === -1 ? text.length : skipTrivia(text, end + 2);
    }
    break;
  }

  return index;
}

function readObject(text, start) {
  const closers = ['}'];
  let quote = null;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;

  for (let index = start + 1; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];

    if (lineComment) {
      if (char === '\n') lineComment = false;
      continue;
    }
    if (blockComment) {
      if (char === '*' && next === '/') {
        blockComment = false;
        index += 1;
      }
      continue;
    }
    if (quote) {
      if (escaped) {
        escaped = false;
      } else if (char === '\\') {
        escaped = true;
      } else if (char === quote) {
        quote = null;
      }
      continue;
    }
    if (char === '/' && next === '/') {
      lineComment = true;
      index += 1;
    } else if (char === '/' && next === '*') {
      blockComment = true;
      index += 1;
    } else if (char === "'" || char === '"' || char === '`') {
      quote = char;
    } else if (char === '{') {
      closers.push('}');
    } else if (char === '[') {
      closers.push(']');
    } else if (char === '(') {
      closers.push(')');
    } else if (char === '}' || char === ']' || char === ')') {
      if (closers.at(-1) !== char) {
        return { end: index + 1, error: `Delimitador inesperado "${char}"` };
      }
      closers.pop();
      if (closers.length === 0) {
        return { end: index + 1 };
      }
    }
  }

  return { end: text.length, error: 'Objeto incompleto: fim do ficheiro antes do fecho' };
}

function lineAt(text, offset) {
  return text.slice(0, offset).split('\n').length;
}

const products = [];
const errors = [];
const duplicateIds = new Map();
const seenIds = new Set();
let entryCount = 0;
let cursor = arrayStartMatch.index + arrayStartMatch[0].length;
let arrayClosed = false;

while (cursor < source.length) {
  cursor = skipTrivia(source, cursor);
  if (cursor >= source.length) break;
  if (source[cursor] === ']') {
    arrayClosed = true;
    break;
  }
  if (source[cursor] !== '{') {
    errors.push(`Linha ${lineAt(source, cursor)}: esperado um objeto de produto, encontrado "${source[cursor]}".`);
    const nextComma = source.indexOf(',', cursor);
    const nextObject = source.indexOf('{', cursor);
    if (nextObject !== -1 && (nextComma === -1 || nextObject < nextComma)) {
      cursor = nextObject;
    } else if (nextComma !== -1) {
      cursor = nextComma + 1;
    } else {
      break;
    }
    continue;
  }

  const start = cursor;
  const parsedObject = readObject(source, start);
  const snippet = source.slice(start, parsedObject.end);
  const line = lineAt(source, start);
  entryCount += 1;
  cursor = parsedObject.end;

  if (parsedObject.error) {
    errors.push(`Linha ${line}: ${parsedObject.error}.`);
    break;
  }

  let product;
  try {
    const script = new vm.Script(`(${snippet})`, { filename: inputPath });
    product = script.runInNewContext({}, { timeout: 100 });
  } catch (error) {
    errors.push(`Linha ${line}: ${error.name}: ${error.message.split('\n')[0]}`);
    continue;
  }

  if (!product || typeof product !== 'object' || typeof product.id !== 'string') {
    errors.push(`Linha ${line}: objeto ignorado porque não tem um ID textual.`);
    continue;
  }

  if (seenIds.has(product.id)) {
    const lines = duplicateIds.get(product.id) ?? [];
    lines.push(line);
    duplicateIds.set(product.id, lines);
    continue;
  }

  seenIds.add(product.id);
  products.push(snippet);
}

if (!arrayClosed) {
  errors.push('Declaração PRODUCTS incompleta: não foi encontrado o fecho do array (]).');
}

const cleanedSource = `export const PRODUCTS = [\n${products.join(',\n')}\n];\n`;
await writeFile(outputPath, cleanedSource, 'utf8');

const duplicateSummary = [...duplicateIds.entries()]
  .map(([id, lines]) => `${id} (${lines.length} removida(s), linha(s) ${lines.join(', ')})`);

console.log(`Relatório de limpeza de produtos`);
console.log(`Ficheiro de entrada: ${inputPath}`);
console.log(`Ficheiro de saída: ${outputPath}`);
