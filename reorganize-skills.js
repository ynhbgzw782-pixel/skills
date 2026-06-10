const fs = require("fs");
const path = require("path");

const root = process.cwd();
const skillsRoot = path.join(root, "skills");

const categoryMap = {
  core: [
    "context-engineering",
    "context-optimizer",
    "context-compression",
    "context-engineering-collection",
    "opencontext",
    "brainstorming",
    "security-guardian",
    "performance",
    "using-superpowers",
    "find-skills",
    "playwright",
  ],
  office: ["docx", "pdf", "ppt-master", "xlsx"],
  writing: ["copywriting", "baoyu-translate", "baoyu-format-markdown", "baoyu-markdown-to-html"],
  reading: ["defuddle", "baoyu-url-to-markdown", "baoyu-youtube-transcript"],
  media: [
    "baoyu-article-illustrator",
    "baoyu-comic",
    "baoyu-cover-image",
    "baoyu-image-gen",
    "baoyu-infographic",
    "baoyu-xhs-images",
    "baoyu-slide-deck",
    "baoyu-compress-image",
    "baoyu-diagram",
  ],
  publishing: ["baoyu-post-to-wechat", "baoyu-post-to-weibo", "baoyu-post-to-x"],
  special: [
    "baoyu-danger-gemini-web",
    "baoyu-danger-x-to-markdown",
    "baoyu-electron-extract",
    "baoyu-wechat-summary",
  ],
  obsidian: ["obsidian-cli", "obsidian-markdown", "obsidian-bases", "json-canvas"],
  code: [
    "add-lang",
    "agent-eval",
    "code-simplifier",
    "design-patterns",
    "issue-triage",
    "mcp-builder",
    "pr-review",
    "pr-triage",
    "repo-recap",
    "rtk-tdd",
    "ship",
    "skill-creator",
    "tdd-rust",
  ],
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function findSkillSource(skillName) {
  const direct = path.join(skillsRoot, skillName);
  if (fs.existsSync(direct)) return direct;

  for (const entry of fs.readdirSync(skillsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (entry.name === ".system") continue;
    const nested = path.join(skillsRoot, entry.name, skillName);
    if (fs.existsSync(nested)) return nested;
  }

  return direct;
}

function moveSkill(skillName, category) {
  const src = findSkillSource(skillName);
  const destDir = path.join(skillsRoot, category);
  const dest = path.join(destDir, skillName);
  if (!fs.existsSync(src)) {
    if (fs.existsSync(dest)) return;
    throw new Error(`Missing skill directory: ${src}`);
  }
  ensureDir(destDir);
  if (fs.existsSync(dest)) {
    return;
  }
  fs.renameSync(src, dest);
}

function walkDirs(dir) {
  const entries = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) entries.push(full);
  }
  return entries;
}

for (const [category, skills] of Object.entries(categoryMap)) {
  for (const skill of skills) moveSkill(skill, category);
}

const manifestPath = path.join(root, "skills-manifest.json");
const manifestText = fs.readFileSync(manifestPath, "utf8").replace(/^\uFEFF/, "");
const manifest = JSON.parse(manifestText);
const categorizedSkills = [];
for (const [category, skills] of Object.entries(categoryMap)) {
  for (const skill of skills) {
    const skillPath = path.posix.join("skills", category, skill);
    const skillDir = path.join(skillsRoot, category, skill);
    const hasSkillMd = fs.existsSync(path.join(skillDir, "SKILL.md"));
    const fileCount = walkFiles(skillDir).length;
    categorizedSkills.push({
      category,
      name: skill,
      path: skillPath,
      hasSkillMd,
      fileCount,
    });
  }
}

manifest.generatedAt = new Date().toISOString();
manifest.total = categorizedSkills.length;
manifest.excluded = [".system"];
manifest.skills = categorizedSkills;
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");

function walkFiles(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkFiles(full));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

const summary = {
  categories: Object.keys(categoryMap),
  total: categorizedSkills.length,
};
fs.writeFileSync(path.join(root, "category-summary.json"), JSON.stringify(summary, null, 2) + "\n", "utf8");
