import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, cpSync, mkdtempSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";

const root = resolve(process.argv[3] ?? ".");
const out = resolve(process.argv[2] ?? "_site");

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const listDir = (path) => (path && existsSync(path) ? readdirSync(path) : []);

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

const checkouts = mkdtempSync(join(tmpdir(), "coders-clan-picks-"));

const gitUrl = (source) => (source.source === "github" ? `https://github.com/${source.repo}.git` : source.url);

const sourceLink = (source) => `${gitUrl(source).replace(/\.git$/, "")}/tree/${source.sha}${source.path ? "/" + source.path : ""}`;

function fetchPinned(name, source) {
  const dir = join(checkouts, name);
  const git = (...args) => execFileSync("git", args, { cwd: dir, stdio: ["ignore", "ignore", "pipe"], timeout: 120000 });
  try {
    mkdirSync(dir);
    git("init", "-q");
    git("fetch", "-q", "--depth", "1", "--filter=blob:limit=1m", gitUrl(source), source.sha);
    git("-c", "advice.detachedHead=false", "checkout", "-q", "FETCH_HEAD");
    return source.path ? join(dir, source.path) : dir;
  } catch (error) {
    console.warn(`Could not fetch ${name} at ${source.sha}: ${error.message}`);
    return null;
  }
}

const plugins = marketplace.plugins.map((entry) => {
  const external = typeof entry.source === "object";
  const dir = external ? fetchPinned(entry.name, entry.source) : join(root, entry.source);
  const manifestPath = dir ? join(dir, ".claude-plugin", "plugin.json") : "";
  const manifest = manifestPath && existsSync(manifestPath) ? readJson(manifestPath) : {};
  const author = entry.author ?? manifest.author ?? {};
  const at = (...parts) => (dir ? join(dir, ...parts) : "");
  return {
    name: entry.name,
    displayName: entry.displayName || manifest.displayName || entry.name,
    description: entry.description || manifest.description || "",
    version: manifest.version || entry.version || "",
    author: typeof author === "string" ? author : author.name || "",
    authorUrl: typeof author === "string" ? "" : author.url || "",
    license: entry.license || manifest.license || "",
    category: entry.category || "",
    tags: entry.tags || manifest.keywords || [],
    external,
    url: external ? sourceLink(entry.source) : `https://github.com/coders-clan/marketplace/tree/main/${entry.source.replace(/^\.\//, "")}`,
    skills: skills(at("skills")),
    agents: markdownItems(at("agents")),
    commands: markdownItems(at("commands")),
    hooks: Boolean(dir) && (existsSync(at("hooks", "hooks.json")) || Boolean(manifest.hooks)),
    mcp: Boolean(dir) && (existsSync(at(".mcp.json")) || Boolean(manifest.mcpServers)),
  };
});

rmSync(checkouts, { recursive: true, force: true });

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
