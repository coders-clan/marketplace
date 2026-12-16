import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, cpSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(process.argv[3] ?? ".");
const out = resolve(process.argv[2] ?? "_site");

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const listDir = (path) => (existsSync(path) ? readdirSync(path) : []);

function frontmatter(path) {
  const text = readFileSync(path, "utf8");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pair = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (pair) fields[pair[1]] = pair[2].replace(/^["']|["']$/g, "").trim();
  }
  return fields;
}

function markdownItems(dir) {
  return listDir(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const meta = frontmatter(join(dir, file));
      return { name: meta.name || file.replace(/\.md$/, ""), description: meta.description || "" };
    });
}

function skills(dir) {
  return listDir(dir)
    .filter((name) => existsSync(join(dir, name, "SKILL.md")))
    .map((name) => {
      const meta = frontmatter(join(dir, name, "SKILL.md"));
      return { name: meta.name || name, description: meta.description || "" };
    });
}

const marketplace = readJson(join(root, ".claude-plugin", "marketplace.json"));

const plugins = marketplace.plugins.map((entry) => {
  const dir = join(root, entry.source);
  const manifestPath = join(dir, ".claude-plugin", "plugin.json");
  const manifest = existsSync(manifestPath) ? readJson(manifestPath) : {};
  const author = entry.author ?? manifest.author ?? {};
  return {
    name: entry.name,
    displayName: manifest.displayName || entry.name,
    description: entry.description || manifest.description || "",
    version: entry.version || manifest.version || "",
    author: typeof author === "string" ? author : author.name || "",
    authorUrl: typeof author === "string" ? "" : author.url || "",
    license: manifest.license || "",
    category: entry.category || "",
    tags: entry.tags || manifest.keywords || [],
    path: entry.source.replace(/^\.\//, ""),
    skills: skills(join(dir, "skills")),
    agents: markdownItems(join(dir, "agents")),
    commands: markdownItems(join(dir, "commands")),
    hooks: existsSync(join(dir, "hooks", "hooks.json")),
    mcp: existsSync(join(dir, ".mcp.json")),
  };
});

const catalog = {
  name: marketplace.name,
  description: marketplace.description,
  repository: "coders-clan/marketplace",
  plugins,
};

mkdirSync(out, { recursive: true });
cpSync(join(root, "site"), out, { recursive: true });
writeFileSync(join(out, "catalog.json"), JSON.stringify(catalog, null, 2));

const total = plugins.reduce((sum, plugin) => sum + plugin.skills.length, 0);
console.log(`Built ${out} with ${plugins.length} plugins and ${total} skills`);
