#!/usr/bin/env node
/**
 * 全站页脚同步脚本
 * ---------------------------------------------------------------------------
 * 目的：页脚原本只有首页有，内页读完就直接结束；且没有任何版本/更新日期，
 *      读者和评审都无法判断"这份材料是什么时候的"。本脚本把
 *      scripts/site.meta.json（站点版本、更新日期、维护者信息）与
 *      sim/version.json（仿真内核版本）合成统一页脚，写入全部页面。
 *
 * 用法（在仓库根目录执行）：
 *   node scripts/sync-footer.mjs            # 实际写入
 *   node scripts/sync-footer.mjs --dry      # 只报告会改哪些文件
 *   node scripts/sync-footer.mjs --check    # 只检查是否一致，不一致 exit 1（可挂 CI）
 *   node scripts/sync-footer.mjs --bump     # 先把 updated 改成今天、version 改成 YYYY.MM，再写入
 *
 * 规则：
 *   - 已有 SITE-FOOTER 标记的页面原地替换；
 *   - 只有旧 <footer class="footer"> 的页面（首页）整块替换，并去掉旧的「页脚」注释；
 *   - 两者都没有的页面，插入到 <button class="back-to-top"> 之前（全站统一位置）；
 *   - lab/sim.html 是 iframe 包装页，跳过。
 */
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, resolve, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const META = join(ROOT, 'scripts', 'site.meta.json');
const SIM_VERSION = join(ROOT, 'sim', 'version.json');

const args = new Set(process.argv.slice(2));
const DRY = args.has('--dry');
const CHECK = args.has('--check');
const BUMP = args.has('--bump');

const SKIP_DIRS = new Set(['node_modules', 'sim', 'remotion-videos', '.git', 'test_output', 'ref', 'slides']);
const SKIP_FILES = new Set(['lab/sim.html']);   // iframe 包装页，无导航也无页脚

async function walk(dir, out = []) {
  for (const ent of await readdir(dir, { withFileTypes: true })) {
    if (ent.name.startsWith('.')) continue;
    const full = join(dir, ent.name);
    if (ent.isDirectory()) {
      if (SKIP_DIRS.has(ent.name)) continue;
      await walk(full, out);
    } else if (ent.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

function today() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

async function readSim() {
  try {
    const j = JSON.parse(await readFile(SIM_VERSION, 'utf8'));
    return { version: j.version || '', experiments: j.experiments || 0 };
  } catch {
    return { version: '', experiments: 0 };
  }
}

function buildFooter(meta, sim, eol) {
  const metaBits = [`站点版本 v${meta.version}`, `内容更新 ${meta.updated}`];
  if (sim.version) {
    metaBits.push(`仿真内核 ${sim.version}${sim.experiments ? `（${sim.experiments} 个实验）` : ''}`);
  }
  const lines = [
    '<!-- SITE-FOOTER:start 由 scripts/sync-footer.mjs 生成，勿手改；内容改 scripts/site.meta.json -->',
    '<footer class="footer">',
    `  <p>${meta.title}</p>`,
    `  <p>本教程托管于 GitHub，欢迎 Star / Fork / Issue 反馈 · <a href="${meta.repo}">GitHub 仓库</a></p>`,
    `  <p>${meta.maintainer}</p>`,
    `  <p class="footer-meta">${metaBits.join(' · ')}</p>`,
    '</footer>',
    '<!-- SITE-FOOTER:end -->',
  ];
  return lines.join(eol);
}

const MARKED_RE = /[ \t]*<!-- SITE-FOOTER:start[\s\S]*?<!-- SITE-FOOTER:end -->/;
const LEGACY_RE = /(?:[ \t]*<!-- =+ 页脚 =+ -->[ \t]*\r?\n)?[ \t]*<footer class="footer">[\s\S]*?<\/footer>/;
const ANCHOR_RE = /^[ \t]*<button class="back-to-top"/m;

async function main() {
  const meta = JSON.parse(await readFile(META, 'utf8'));
  if (BUMP) {
    const t = today();
    meta.updated = t;
    meta.version = t.slice(0, 7);           // YYYY.MM
    if (!DRY) {
      const pretty = { _说明: meta._说明, version: meta.version, updated: meta.updated,
                       title: meta.title, repo: meta.repo, maintainer: meta.maintainer };
      await writeFile(META, JSON.stringify(pretty, null, 2) + '\n', 'utf8');
    }
    console.log(`版本已更新为 v${meta.version}，日期 ${meta.updated}`);
  }

  const sim = await readSim();
  const files = (await walk(ROOT)).sort();

  let changed = 0, same = 0, skipped = 0;
  const changedList = [];

  for (const abs of files) {
    const rel = relative(ROOT, abs).split(sep).join('/');
    if (SKIP_FILES.has(rel)) { skipped++; continue; }

    const html = await readFile(abs, 'utf8');
    const CR = String.fromCharCode(13);
    const eol = html.includes(CR) ? CR + String.fromCharCode(10) : String.fromCharCode(10);
    const footer = buildFooter(meta, sim, eol);

    let next;
    if (MARKED_RE.test(html)) {
      next = html.replace(MARKED_RE, footer);
    } else if (LEGACY_RE.test(html)) {
      next = html.replace(LEGACY_RE, footer);
    } else {
      const m = html.match(ANCHOR_RE);
      if (!m) { skipped++; continue; }
      next = html.slice(0, m.index) + footer + eol + eol + html.slice(m.index);
    }

    if (next === html) { same++; continue; }
    changed++;
    changedList.push(rel);
    if (!DRY && !CHECK) await writeFile(abs, next, 'utf8');
  }

  console.log(`扫描 ${files.length} 个 HTML：已一致 ${same}，需更新 ${changed}，跳过 ${skipped}`);
  if (changedList.length && (DRY || CHECK)) {
    for (const f of changedList.slice(0, 20)) console.log('  -', f);
    if (changedList.length > 20) console.log(`  … 共 ${changedList.length} 个`);
  }
  if (CHECK && changed) {
    console.error('页脚不一致，请运行 node scripts/sync-footer.mjs');
    process.exit(1);
  }
  if (!DRY && !CHECK) console.log(`已写入 ${changed} 个文件`);
}

main().catch((e) => { console.error(e); process.exit(1); });
