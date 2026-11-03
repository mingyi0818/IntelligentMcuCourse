#!/usr/bin/env node
/**
 * 全站导航同步脚本
 * ---------------------------------------------------------------------------
 * 目的：导航原本逐文件硬编码（68 个页面各写一份），加一项要改 68 处，极易漏改。
 *      本脚本把 scripts/nav.config.json 作为唯一数据源，生成并替换每个页面的
 *      <nav class="nav-menu">…</nav>，同时按当前页面自动打 active。
 *
 * 用法（在仓库根目录执行）：
 *   node scripts/sync-nav.mjs            # 实际写入
 *   node scripts/sync-nav.mjs --dry      # 只报告会改哪些文件，不写
 *   node scripts/sync-nav.mjs --check    # 只检查是否一致，不一致时 exit 1（可挂 CI）
 *
 * 规则：
 *   - 相对路径按页面深度自动加 ../（根 ""、lab/ "../"、chapters/partX/ "../../"）；
 *   - 位于 lab/ 内的页面，「实验指导」直接指向同目录 index.html，少绕一级；
 *   - 没有 <nav class="nav-menu"> 的页面（如 lab/sim.html iframe 包装页）跳过，不报错。
 */
import { readFile, writeFile } from 'node:fs/promises';
import { readdir } from 'node:fs/promises';
import { join, resolve, dirname, relative, sep, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CONFIG = join(ROOT, 'scripts', 'nav.config.json');

const args = new Set(process.argv.slice(2));
const DRY = args.has('--dry');
const CHECK = args.has('--check');

const SKIP_DIRS = new Set(['node_modules', 'sim', 'remotion-videos', '.git', 'test_output', 'ref', 'slides']);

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

function depthPrefix(relPath) {
  const segs = relPath.split('/').slice(0, -1);      // 去掉文件名
  return segs.length ? '../'.repeat(segs.length) : '';
}

function isActive(relPath, href) {
  const clean = href.split('?')[0];
  if (clean === 'index.html') return relPath === 'index.html';
  // lab/index.html：本身与 lab/ 下所有页都算「实验指导」
  if (clean === 'lab/index.html') {
    return relPath === 'lab/index.html' || relPath.startsWith('lab/');
  }
  return relPath === clean;
}

function buildNav(items, relPath, eol) {
  const prefix = depthPrefix(relPath);
  const inLab = relPath.startsWith('lab/');
  const lines = ['    <nav class="nav-menu">'];
  for (const it of items) {
    // lab 内页指向实验列表时用同目录 index.html（不加 ../ 前缀）
    const full = (inLab && it.href === 'lab/index.html')
      ? 'index.html'
      : prefix + it.href;
    const cls = isActive(relPath, it.href) ? ' class="active"' : '';
    const blank = it.blank ? ' target="_blank" rel="noopener"' : '';
    lines.push(`      <a href="${full}"${cls}${blank}>${it.label}</a>`);
  }
  lines.push('    </nav>');
  return lines.join(eol);
}

const NAV_RE = /[ \t]*<nav class="nav-menu">[\s\S]*?<\/nav>/;

async function main() {
  const cfg = JSON.parse(await readFile(CONFIG, 'utf8'));
  const items = cfg.items;
  const files = (await walk(ROOT)).sort();

  let changed = 0, same = 0, skipped = 0;
  const changedList = [];

  for (const abs of files) {
    const rel = relative(ROOT, abs).split(sep).join('/');
    const html = await readFile(abs, 'utf8');
    const m = html.match(NAV_RE);
    if (!m) { skipped++; continue; }

    const CR = String.fromCharCode(13)
    const eol = html.includes(CR) ? CR + String.fromCharCode(10) : String.fromCharCode(10);
    const want = buildNav(items, rel, eol);
    const next = html.replace(NAV_RE, want);
    if (next === html) { same++; continue; }

    changed++;
    changedList.push(rel);
    if (!DRY && !CHECK) await writeFile(abs, next, 'utf8');
  }

  console.log(`扫描 ${files.length} 个 HTML：已一致 ${same}，需更新 ${changed}，无导航跳过 ${skipped}`);
  if (changedList.length && (DRY || CHECK)) {
    for (const f of changedList.slice(0, 20)) console.log('  -', f);
    if (changedList.length > 20) console.log(`  … 共 ${changedList.length} 个`);
  }
  if (CHECK && changed) {
    console.error('导航不一致，请运行 node scripts/sync-nav.mjs');
    process.exit(1);
  }
  if (!DRY && !CHECK) console.log(`已写入 ${changed} 个文件`);
}

main().catch((e) => { console.error(e); process.exit(1); });
