import { readdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

const projectRoot = process.cwd();
const require = createRequire(path.join(projectRoot, "package.json"));
const ts = require("typescript");
const tripRoot = path.join(projectRoot, "src", "app", "cycling-trips", "trip");

const renderer = `function renderTourHighlight(item: unknown): ReactNode {
  if (isValidElement(item)) return item;
  if (typeof item === "string" || typeof item === "number") return item;
  if (Array.isArray(item)) return item.map(renderTourHighlight);
  if (item && typeof item === "object") {
    const highlight = item as { title?: unknown; text?: unknown };
    if (typeof highlight.title === "string") {
      return (
        <>
          <strong>{highlight.title}</strong>
          {typeof highlight.text === "string" ? <> — {highlight.text}</> : null}
        </>
      );
    }
    if (typeof highlight.text === "string") return highlight.text;
  }
  return null;
}
`;

async function findPages(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) result.push(...(await findPages(filePath)));
    else if (entry.isFile() && entry.name === "page.tsx") result.push(filePath);
  }
  return result;
}

function reactNodeDiagnostics() {
  console.log("Checking tour page JSX types...");
  const configPath = path.join(projectRoot, "tsconfig.json");
  const configFile = ts.readConfigFile(configPath, ts.sys.readFile);
  if (configFile.error) {
    throw new Error(ts.flattenDiagnosticMessageText(configFile.error.messageText, "\n"));
  }
  const parsed = ts.parseJsonConfigFileContent(configFile.config, ts.sys, projectRoot);
  const program = ts.createProgram({ rootNames: parsed.fileNames, options: parsed.options });
  return ts.getPreEmitDiagnostics(program).filter((diagnostic) => {
    if (diagnostic.code !== 2322 || !diagnostic.file) return false;
    const filePath = path.resolve(diagnostic.file.fileName);
    const insideTripPages = filePath.startsWith(`${tripRoot}${path.sep}`);
    const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, " ");
    return insideTripPages && message.includes("ReactNode");
  });
}

function jsxExpressionAt(sourceFile, position) {
  let best = null;
  function visit(node) {
    if (
      ts.isJsxExpression(node) &&
      node.expression &&
      node.getStart(sourceFile) <= position &&
      position <= node.end
    ) {
      if (!best || node.end - node.getStart(sourceFile) < best.end - best.getStart(sourceFile)) {
        best = node;
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sourceFile);
  return best;
}

function ensureRenderer(source, sourceFile) {
  if (source.includes("function renderTourHighlight(")) return source;

  const reactImport = /import\s*\{[^}]*\bisValidElement\b[^}]*\bReactNode\b[^}]*\}\s*from\s*["']react["']/;
  const prefix = `${reactImport.test(source) ? "" : 'import { isValidElement, type ReactNode } from "react";\n\n'}${renderer}\n`;
  const imports = sourceFile.statements.filter(ts.isImportDeclaration);
  const directive = sourceFile.statements.find(
    (statement) => ts.isExpressionStatement(statement) && ts.isStringLiteral(statement.expression)
  );
  const anchor = imports.at(-1) ?? directive;
  if (!anchor) return `${prefix}\n${source}`;
  return `${source.slice(0, anchor.end)}\n\n${prefix}${source.slice(anchor.end)}`;
}

const pages = await findPages(tripRoot);
const pending = new Map();
for (const diagnostic of reactNodeDiagnostics()) {
  const filePath = path.resolve(diagnostic.file.fileName);
  const source = await readFile(filePath, "utf8");
  const sourceFile = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const expression = jsxExpressionAt(sourceFile, diagnostic.start ?? 0);
  if (!expression?.expression) continue;
  const expressionText = expression.expression.getText(sourceFile);
  if (expressionText.startsWith("renderTourHighlight(")) continue;
  const list = pending.get(filePath) ?? [];
  list.push({
    start: expression.expression.getStart(sourceFile),
    end: expression.expression.getEnd(),
    text: `renderTourHighlight(${expressionText})`,
  });
  pending.set(filePath, list);
}

let changedFiles = 0;
let wrappedExpressions = 0;
for (const [filePath, replacements] of pending) {
  let source = await readFile(filePath, "utf8");
  const originalSourceFile = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const unique = [...new Map(replacements.map((replacement) => [replacement.start, replacement])).values()]
    .sort((a, b) => b.start - a.start);
  for (const replacement of unique) {
    source = source.slice(0, replacement.start) + replacement.text + source.slice(replacement.end);
  }
  const updatedSourceFile = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  source = ensureRenderer(source, updatedSourceFile);
  await writeFile(filePath, source, "utf8");
  changedFiles += 1;
  wrappedExpressions += unique.length;
}

console.log(`Tour pages scanned: ${pages.length}. ReactNode TS2322 errors fixed: ${wrappedExpressions} in ${changedFiles} files.`);
if (wrappedExpressions === 0) {
  console.log("No matching ReactNode TS2322 errors were found in this project copy.");
}
