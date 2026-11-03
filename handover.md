# 交接说明：IntelligentMcuCourse（《单片机原理及应用》智慧课程网站）

> 写给接手的 AI 工具：**先读「零、速览」和「二、别碰什么」**，再按任务查后面章节。
> 本文件只写"站内可查证的事实 + 已踩过的坑"，不写规划愿景。所有结论都附了文件路径或命令，可自行复核。
> 最后核对：2026-11-04。文中出现的 `D:\` `E:\` 路径是本机绝对路径，仅供在本机接手的 AI 参考，换机器时按实际目录调整。

---

## 零、速览

| 项 | 内容 |
|---|---|
| 项目 | 嘉应学院计算机学院《单片机原理及应用》配套智慧课程网站 |
| 形态 | **纯静态站**（HTML + CSS + 原生 JS），无框架、无构建步骤、无后端 |
| 本地目录 | `D:\IntelligentMcuCourse`（2.4 GB，含 .git 与未推送素材） |
| 线上地址 | https://mingyi0818.github.io/IntelligentMcuCourse/ （2026-11-04 实测可访问） |
| 仓库 | https://github.com/mingyi0818/IntelligentMcuCourse （分支 `main`，GitHub Pages 托管） |
| 规模 | **70 个 HTML**（根页 8 + 章节 46 + 实验页 16），248 个 SVG 图，1079 道练习题，20 个代码工程 |
| 负责人 | 曾镜源（物联网工程专业负责人，`zjy@jyu.edu.cn`） |
| 最近实质更新 | 2026-10-30，把虚拟仿真静态版 `sim/` 接入站点（22 个实验，免登录，支持 `?exp=` 深链） |
| 当前状态 | 线上正常；本地有 6 项未提交改动（见第十二节），其中 `code/stc89c52rc/11-breathing-led/` 是新增工程 |

**接手后 30 秒判断该做什么**：想改教程文字 → 第五节；想改仿真 → 第六节（**别在本仓库改，改另一个项目**）；想加页面/导航 → 第五节的批量脚本；想发版 → 第六节发布两步法。

---

## 一、这个站点到底是什么（三个身份）

它不是"一个练习作品"，同时承担三件事，改动前要清楚会牵动哪一头。

1. **教学资源站**：6 篇 46 章讲义（ch00–ch45）+ 12 个实验指导书 + 1079 题题库 + 课程思政页 + 人才培养方案页 + 应用创意页（78 个物联网案例）。
2. **虚拟仿真的公开入口**：`sim/` 目录是一套独立的仿真实验系统产物，从另一项目构建而来（见第三节）。首页导航、快速卡片、右下浮动按钮三处都指向它。
3. **申报材料的佐证载体**：多份已提交的申报书把本站写成"课程支撑站点 / 有效链接网址"（见第三节表格）。**站点的可访问性和内容完整度直接影响这些材料的可信度**，不是随便能重构的。

---

## 二、别碰什么（红线，按踩坑代价排序）

1. **`sim/` 目录不能手改**。它是 `D:\mytools\McuVirtualLab` 的构建产物，`app.js` 8.75 MB 是打包后的代码。要改仿真功能，去那边改源码重新构建（第六节）。直接在这里改，下次构建就被覆盖，而且会与 CDN 上的哈希版本不一致。
2. **导航是逐文件硬编码，68 个页面各写一份**（除 `lab/sim.html` 这个 iframe 包装页和 `lab/simulator.html` 旧原型）。没有模板引擎、没有 include。手工在几个文件里加导航项，会造成"有的页面有、有的页面没有"。加导航必须用批量脚本（第五节的 `insert_program_nav.py`），并检查三种相对路径深度。
3. **改 `assets/css/style.css` 后必须提版本号**。全站统一引用 `style.css?v=11`，不改 `?v=` 老访客和 CDN 会继续用旧样式。批量改 `v=12 → v=13`（当前为 `v=12`）。
4. **中文文件名不要用资源管理器改名**。Windows + git 的 Unicode 归一化盲点会让 git 完全看不见改名（`git status` 报干净）。必须用 `git mv`。历史上 `slides/` 的 pptx 就踩过这个坑。
5. **公开页面不写开发过程**。不要出现"开发中""暂未建模""待完善""内网地址""本地路径""调试信息""待办清单"。已提交材料定位是"长期畅通的教学资源"，这类措辞会自降可信度（部署方案文档第 9 节有完整清单）。
6. **不造假数据**。不生成合成班级、假成绩、假 AI 对话、预录演示冒充实时运行。这是负责人明确红线，多份材料里都写了"不使用假数据"。
7. **不要 `git push` 敏感目录**。`ref/`（申报材料原件，含个人信息）、`.workbuddy/`、`.trae/`、`test_output/`、`remotion-videos/node_modules|output` 已在 `.gitignore`，别手滑 `git add -f`。

---

## 三、与其它项目 / 申报书的关系（接手必看）

### 3.1 与本机其它项目的依赖关系

| 项目 | 路径 | 与本网站的关系 | 关键约束 |
|---|---|---|---|
| **McuVirtualLab**（单片机虚拟仿真实验系统） | `D:\mytools\McuVirtualLab` | **上游**。`sim/` 是它的静态构建产物，靠 `scripts/build-static.mjs` 直接输出到本站 `sim/` | 改仿真只能在这里改；本站 `sim/` 只是发布目录 |
| **remotion-videos**（教学视频工程） | `D:\IntelligentMcuCourse\remotion-videos` | 站内视频素材的生产地（20 支 3–10 分钟视频计划） | 产物 `output/` 已 gitignore，不进站；Remotion 逐帧逻辑有历史坑（见第十一节） |
| **job_skill_analyzer**（产业技能需求分析） | `D:\job_skill_analyzer` | **无关**。另一条研究线（专业动态调整），不供本站内容 | 不要混用其数据 |
| **课程材料源**（培养方案 md） | `D:\rcpyfa\物联网工程专业本科人才培养方案.md` | `program.html` 的数据源，**只读，禁止修改** | 改页面要重跑 `gen_program.py`，不要反向改那个 md |

### 3.2 与本网站直接相关的申报书 / 项目（已提交或已立项）

| 申报/项目 | 材料位置 | 网站扮演什么角色 | 注意事项 |
|---|---|---|---|
| **2026年度"人工智能+"虚拟仿真实验教学项目** | `E:\2026年度教务部人工智能加项目申报\2026年度"人工智能+"虚拟仿真实验教学项目申报书.docx` | 申报书"有效链接网址"填的就是本站：`https://mingyi0818.github.io/IntelligentMcuCourse/`，并注明"含讲义/实验指导/大纲/习题，长期畅通" | **有一处已过时**：申报书写"实验系统现于校内网运行，公网部署与'实验空间'接口联通列入第一年建设计划"，但 2026-10-30 静态版 `sim/` 已公网上线。对外说明时按实际情况讲（提前完成），不要照抄旧句 |
| **2025 年度校级智慧课程建设项目** | `D:\IntelligentMcuCourse\ref\2025年智慧课程建设-校级\曾镜源-嘉应学院智慧课程建设项目申报书-20251205-1.docx` | 本站是该项目的**核心建设成果**（申报书 + 佐证材料都在 ref/） | 站点改版时注意别破坏"智慧课程"要素：知识图谱、题库、思政、过程性资源 |
| **2025 年度广东省本科高校质量工程（课程教研室）** | `ref\2025年省级质量工程申报\6.广东省本科高校课程教研室建设任务书-20251028-2.docx` | 本站作为课程教研室的教学资源载体 | 任务书里的指标（资源数量、使用情况）要与站点现状对得上 |
| **广东省 2026 年度教育科学规划课题（选题19 专业动态调整）** | `E:\2026年度教务部人工智能加项目申报\广东省2026年度教育科学规划课题\`（内有 `handover.md`） | **无直接依赖**。同一负责人的另一条线，对象是专业动态调整与产业技能；本站可作为"课程侧"配套成果被引用 | 两条线的材料不要互相串数据 |
| 教改项目结题（粤教高函〔2024〕9号） | `ref\曾镜源-10.广东省高等教育教学改革项目申请书20231215-提交系统版.docx` | 本站是该项目"物联网专业特色人才培养"的产出之一 | 结题材料里引用的章节/实验数量需与现站一致 |

> 一句话：**本站同时给 4 份材料做佐证，改动前先想"会不会让已提交材料的表述对不上"**。

---

## 四、文件地图（改什么去哪里）

```
D:\IntelligentMcuCourse\
├── index.html              首页（封面 + 6 个快捷入口 + 课程目录 + 团队）★ 含 3 处 sim 入口
├── syllabus.html           教学大纲（34 次课映射表）
├── resources.html          资源下载（课件/手册/工具链/SDCC 下载）
├── exercises.html          在线题库（读 assets/js/exercises-data.js）
├── faq.html                常见问题
├── ideas.html              应用创意（78 个物联网案例，1 MB，图在 assets/diagrams/ideas-fig*.svg）
├── sizheng.html            课程思政
├── program.html            人才培养方案（物联网工程，源数据见 3.1）
├── chapters/               46 章讲义：part0(1) part1(3) part2(9) part3(11) part4(6) part5(16)
├── lab/                    16 页：index + lab01–lab12 + report-template + sim.html(iframe 包装) + simulator.html(旧原型,孤立)
├── code/                   20 个完整工程：stc89c52rc(10) + stm32f407(10)；另有未提交的 11-breathing-led
├── assets/
│   ├── css/style.css       全站样式（改完记得提 ?v=）
│   ├── js/main.js          导航折叠/代码复制/滚动动画
│   ├── js/exercises-data.js 题库数据（398 KB / 1079 题）
│   └── diagrams/           248 个 SVG（PlantUML 编译产物，2.0 MB）
├── sim/                    ★ 仿真静态版产物（不手改，见第六节）
├── slides/                 课件占位（仅命名规范说明；pptx 本地被改名但 git 仍是旧名）
├── ref/                    申报佐证原件（gitignore，不推送）
├── remotion-videos/        教学视频工程（Remotion + React）
├── test_output/            一次性生成脚本（gitignore，见第八节）
├── .workbuddy/memory/      本项目历史记忆（8 个日志 + MEMORY.md，**接手前值得一读**）
└── scripts/build-plantuml.ps1  图表构建脚本（本机 java 不在 PATH，实际用 test_output/build_svg.py）
```

---

## 五、页面结构与导航机制（改之前必读）

### 5.1 三个"重复粘贴"的结构

| 结构 | 出现范围 | 后果 |
|---|---|---|
| 顶部 navbar（**10 个链接**：首页/教学大纲/实验指导/虚拟仿真/练习题/资源下载/课程思政/应用创意/人才培养方案/FAQ） | **68 个页面**（全部 70 个 HTML 中，只有 `lab/sim.html`（iframe 包装页）和 `lab/simulator.html`（旧原型）没有导航） | 加/改一项要动 68 个文件 |
| 左侧课程目录 sidebar（46 章 + 6 个篇标题） | 46 个章节页 | 改章节名要同步 46 处 + 首页目录 |
| footer（4 行：课程名 / GitHub / 维护者 / 版本信息） | **68 个页面**，由 `scripts/sync-footer.mjs` 统一生成 | 手改无效，下次跑脚本会被覆盖；改内容去 `scripts/site.meta.json` |

### 5.2 相对路径按目录深度分三种

| 位置 | 引用写法 |
|---|---|
| 根目录页 | `assets/css/style.css`、`syllabus.html` |
| `lab/` 下 | `../assets/css/style.css`、`../syllabus.html` |
| `chapters/partN-xxx/` 下 | `../../assets/css/style.css`、`../../syllabus.html` |

**移动文件会破坏引用**。不要在根目录用 `/IntelligentMcuCourse/...` 这类项目站绝对路径——本地预览会 404（部署方案文档 16.1 已明确）。

### 5.3 首页的三处仿真入口（改版别只改一处）

| 位置 | 行号参考 | 形式 |
|---|---|---|
| 顶部导航 | `index.html:724` | `<a href="sim/index.html?exp=lab08_orchard" target="_blank">虚拟仿真</a>` |
| 快捷卡片 | `index.html:820` | `class="quick-link quick-link-sim"` |
| 右下浮动按钮 | `index.html:1190` | `id="sim-float"`，可手动关闭（localStorage 记忆） |

### 5.4 加/改章节、实验的正确姿势

1. **加章节**：复制同 part 下任一 `chXX-*.html` 作模板（须含 navbar + sidebar + 正文），改 `active` 标记与相对路径；再在首页目录和 46 个 sidebar 里加链接（**用脚本，不要手改**）。
2. **加实验**：复制 `lab/labNN-*.html`；同步更新 `lab/index.html` 列表。
3. **加/改导航项**（2026-11-04 起的新做法）：**不要再手改 HTML**。改 `scripts/nav.config.json` 里的 `items` 数组，然后跑：

   ```bash
   node scripts/sync-nav.mjs          # 生成并写入全部 68 个页面（自动按深度加 ../、自动打 active）
   node scripts/sync-nav.mjs --dry    # 只报告会改哪些文件
   node scripts/sync-nav.mjs --check  # 校验是否一致，不一致 exit 1（可挂 CI）
   ```

   脚本会保留各页原有的换行符（CRLF/LF），`lab/sim.html` 这类无导航页自动跳过。

---

## 六、虚拟仿真 `sim/`（跨项目产物，最容易搞错）

### 6.1 它是什么

`sim/` 是 `D:\mytools\McuVirtualLab` 的**公开静态练习版**，不是本站手写的页面。

| 文件 | 说明 |
|---|---|
| `sim/index.html` | 仿真主界面（顶栏、讲义抽屉、编译/烧录/运行/单步、中英切换） |
| `sim/app.js` | 8.75 MB（未压缩，含 Monaco 编辑器），gzip 后约 1.6 MB |
| `sim/experiments/` | 22 个实验模板 JSON |
| `sim/hex/` | 各实验示例固件 |
| `sim/refs.json` | 每个实验的参考接线（`P1.0 → led1:A` 这种），供"检查接线"用 |
| `sim/version.json` | 版本戳：`static-2026-10-30`、构建时间、资源哈希、`experiments:22 / examples:20 / projects:10` |

### 6.2 改仿真 → 必须去上游

```bash
# 1) 上游构建前端
cd D:/mytools/McuVirtualLab
node build.mjs

# 2) 生成静态站（默认直接输出到 ../IntelligentMcuCourse/sim）
node scripts/build-static.mjs
#    可选：--out=<dir> 换输出目录；--cdn=off 关闭 CDN 镜像
```

`build-static.mjs` 的行为要点：不含账号/数据库/研究数据/管理端/source map；构建失败非零退出（不允许静默漏发实验）。

### 6.3 发布流程（两步提交，顺序不能反）

```bash
# 第一步：推送构建产物（此时 sim/index.html 的 CDN 基址是 @main）
cd D:/IntelligentMcuCourse
git add -A && git commit -m "build(sim): <说明>" && git push origin main

# 第二步：把 CDN 从 @main 钉到刚才那个 commit sha
cd D:/mytools/McuVirtualLab
node scripts/pin-cdn-sha.mjs <上一步的 commit-sha>
cd D:/IntelligentMcuCourse
git add sim/index.html && git commit -m "build(sim): pin CDN to <sha>" && git push origin main
```

**为什么必须钉 sha**：jsDelivr 对 `@main` 分支引用缓存约 12 小时，不钉的话 `index.html` 会加载到旧 `app.js`，出现"页面能开但功能不对/版本错配"。

### 6.4 本地预览（必须走 HTTP）

```bash
cd D:/IntelligentMcuCourse
python -m http.server 8099 --bind 127.0.0.1
# 课程首页   http://127.0.0.1:8099/index.html
# 仿真入口   http://127.0.0.1:8099/sim/index.html?exp=lab08_orchard
```

`file://` 直接双击打不开（模块脚本 + CORS 限制）。首屏加载有 `static-boot.js` 探测 jsDelivr（2.2 s 超时），失败自动回退本站；超过 45 秒给刷新入口。

### 6.5 边界（对外表述必须准确）

| | 公开静态版（`sim/`） | 校内完整版（McuVirtualLab 服务端） |
|---|---|---|
| 编译 | 只有示例固件 + 本地 SDCC 编译后导入 HEX | 在线 SDCC 编译 |
| 评分 | 只做接线检查、功能自检、练习记录 | 三档正式成绩（编译 20 + 接线 20 + 功能 60） |
| 账号/班级/教师端 | 无 | 有 |
| AI 助教 | **不显示**（没有后端就别放假对话框） | 规划中 |

> 未实现、**不得对外宣称已完成**：AI 助教、在线编译、正式成绩、班级过程数据、教师端。

---

## 七、图表工作流（PlantUML → SVG）

- 全站 248 个 SVG 在 `assets/diagrams/`，命名 `章节-slug-figN.svg`。
- 源码 `.puml` **内嵌在章节 HTML 的 `<details>` 块里**，构建期编译成 SVG 后用 `<img>` 引用；运行期只加载 KaTeX / Prism（Mermaid 仅兼容保留）。
- 新增图：改 HTML 里的 `.puml` → 跑编译脚本 → 引用新 SVG。

```bash
# 官方脚本（本机 java 不在 PATH 时会静默失败 exit 1）
powershell -File scripts/build-plantuml.ps1

# 实际可用的替代（Bash，产物一致）
python test_output/build_svg.py
```
依赖：`java 26.0.1` + `D:\mytools\plantuml.jar`（22 MB）。

---

## 八、内容生成脚本（`test_output/`，已 gitignore）

这些是**一次性生成脚本**，重跑会整篇覆盖目标文件，改之前先看脚本里的数据结构。

| 脚本 | 作用 | 重跑影响 |
|---|---|---|
| `gen_ideas.py` | 生成 `ideas.html`（78 个物联网案例，结构化数据在脚本里） | 覆盖整个应用创意页 |
| `gen_program.py` | 解析培养方案 md → 生成 `program.html`（五段式） | 覆盖人才培养方案页 |
| `build_svg.py` | 批量把 `.puml` 编译成 SVG | 覆盖 `assets/diagrams/*.svg` |
| `insert_program_nav.py` | 批量给 69 个文件插入导航项 | 会改动 69 个 HTML |
| `extend_ideas.py` / `build_ideas_v2.py` / `filter_projects.py` / `fix_lab11.py` / `fix_double_escape.py` | 历史一次性修补 | 不建议再跑 |

> 注意：`test_output/` 不进仓库，换机器接手会丢失。**需要长期维护的脚本应复制到 `scripts/` 再提交**。

---

## 九、本机工具与路径（接手直接可用）

| 工具 | 位置 / 版本 | 用途 |
|---|---|---|
| Python | `C:\Program Files\Python313\python.exe`（3.13.13） | 静态服务器、生成脚本、docx 处理 |
| Node.js | `v22.22.2`（系统 PATH） | 上游构建、`npx serve` |
| Java | `java 26.0.1` | PlantUML 编译（注意：不在 PATH 时 ps1 脚本会失败） |
| PlantUML | `D:\mytools\plantuml.jar`（22 MB） | 图表编译 |
| LibreOffice | `C:\Program Files\LibreOffice\program\soffice.exe` | docx→pdf 校验排版（headless） |
| Word / WPS | 已安装（Word COM 可用，WPS 曾占用文件） | 打开 docx；WPS 会锁文件，改文件前确认已关闭 |
| Playwright | `C:\Users\Administrator\.workbuddy\binaries\node\workspace\node_modules\playwright` | 站点 E2E / 截图（ESM 导入要用 `file:///` 绝对路径） |
| Remotion | `remotion-videos/`（Remotion 4.0.534 + React 19） | 教学视频渲染，需 `NODE_OPTIONS=--max-old-space-size=6144` |

常用命令速查：

```bash
# 本地起站
cd D:/IntelligentMcuCourse && "C:/Program Files/Python313/python.exe" -m http.server 8099 --bind 127.0.0.1

# 统计页面/图/题
find . -name "*.html" -not -path "./sim/*" -not -path "*/node_modules/*" | wc -l   # 70
ls assets/diagrams/*.svg | wc -l                                                   # 248

# 全站导航一致性检查（每个文件应恰好 10 个导航链接）
grep -c "syllabus.html" index.html
```

---

## 十、内容规范与对外口径

1. **中英一致**：仿真界面有中英切换（`data-i18n`），改文案要同步两份。课程站正文目前只中文。
2. **数量口径**：`chapters/` 是 **46 个文件（ch00–ch45）**，统一表述为"6 篇 46 章（第 0 章前导 + 正文 45 章）"。首页统计卡、README 4.1 标题、目录树均已按此口径（2026-11-04 统一）。
3. **版本与更新时间**：页脚最后一行显示 `站点版本 v2026.11 · 内容更新 2026-11-04 · 仿真内核 static-2026-10-30（22 个实验）`。**内容有实质修改后必须 `node scripts/sync-footer.mjs --bump` 再写入**，否则日期停在旧值。
4. **许可**：内容 CC BY-NC-SA 4.0，`code/` 下代码 MIT（README 第十节）。转载须署名。
5. **联系方式**：页脚 `E-Mail:15140706@qq.com`，README 里是 `zjy@jyu.edu.cn`——两处不一致，若要统一需同时改。

---

## 十一、已知坑（都踩过，别重踩）

> 先纠一条过时记忆：`.workbuddy/memory/MEMORY.md` 写"program.html 自身不重复导航"，**已不成立**——实测 `program.html` 也带完整 10 项导航。以本文件为准。

| 坑 | 现象 | 正确做法 |
|---|---|---|
| 中文文件名改名 | 资源管理器改名后 `git status` 全干净，远端仍是旧名 | 一律 `git mv` |
| CSS 版本号 | 改了 style.css 但不生效 | 批量把 `?v=11` 改 `?v=12` |
| 导航手工改 | 有的页面有链接、有的没有 | 用批量脚本，检查三种路径深度 |
| `.puml` 编译 | `build-plantuml.ps1` 无输出 exit 1 | java 不在 PATH，改用 `test_output/build_svg.py` |
| `file://` 预览 | 页面白屏、模块加载失败 | 必须 `python -m http.server` |
| CDN 版本错配 | 新功能上线但页面还是旧的 | 发布后必须 `pin-cdn-sha.mjs` 钉 sha |
| jsDelivr 国内速度 | 直连 GitHub Pages 约 18 KB/s | 站点已用 `boot-loader.js` 探测切换到 jsDelivr（约 320 KB/s） |
| Remotion 逐帧状态 | 视频里嘴部乱跳 | **组件内不能用模块级可变状态做逐帧累加**，必须 `useCurrentFrame` 纯函数（`remotion-videos` 的历史教训） |
| edge-tts 封锁 | 微软 2026-10 起 403 | 改用 Windows 自然语音（WinRT 离线合成） |
| `lab/simulator.html` | 孤立的旧原型页，无人链接 | 确认无用后可删；不要误当正式入口 |

---

## 十二、提交与推送状态（2026-11-04）

### 12.1 已完成的本地提交（4 个，待推送）

| commit | 内容 |
|---|---|
| `29d58aa` | 新增 `code/stc89c52rc/11-breathing-led/`（软件 PWM 呼吸灯），修正注释与宏使用不一致 |
| `60eb9c7` | 导航改为单一数据源：新增 `scripts/nav.config.json` + `scripts/sync-nav.mjs`，统一 68 页并修掉 lab 目录的绕行链接与空行 |
| `dacdad4` | README 补 4.4 虚拟仿真章节、规模数据更新（工程 20→21）、新增本交接文件；首页仿真卡片补学习路径 |
| `5d31f7e` | 教学视频工程 `remotion-videos/` 源码入库（含旁白 mp3 与头像；仍排除 node_modules/output/.remotion） |

### 12.2 推送情况（重要）

**本地已提交，但 2026-11-04 未能推送**：`github.com:443` 直连超时，TCP 可连但 TLS 握手被阻断（换 IP 20.27.177.113 同样超时），本机无代理进程、git 未配代理。

恢复推送的方式（任选其一）：

```bash
# 方式 A：开代理客户端后用 HTTPS 直推
git -c http.proxy=http://127.0.0.1:<端口> -c https.proxy=http://127.0.0.1:<端口> push origin main
# 或先 git config --global http.proxy ... 再 git push

# 方式 B：开 TUN/全局模式后直接
git push origin main
```

推送后建议核对：Pages 会在 1–2 分钟内重建，`https://mingyi0818.github.io/IntelligentMcuCourse/` 应显示新的仿真卡片文案。

### 12.3 还剩下的一件事

- 导航与页脚虽已抽成数据源，但 HTML 里仍是**静态生成结果**（好的一面：无 JS 也能用、SEO 友好）；若将来要彻底去重复，可改为运行时注入 + `<noscript>` 兜底，代价是首屏多一次请求。

页脚版本信息与"46 章"口径已在 2026-11-04 补齐，见 12.4。

### 12.4 页脚与版本信息（2026-11-04 新增）

原来只有首页有页脚、内页读完直接结束，且没有版本与日期，读者无法判断材料新鲜度。现改为全站统一：

| 事项 | 做法 |
|---|---|
| 数据源 | `scripts/site.meta.json`（版本、更新日期、课程名、仓库、维护者）+ `sim/version.json`（仿真内核版本与实验数） |
| 生成器 | `scripts/sync-footer.mjs`：写入 68 个页面，跳过 `lab/sim.html`；保留各页原有换行符 |
| 插入位置 | `<button class="back-to-top">` 之前（全站统一，页面 `</div>` 布局容器之外，不与侧栏重叠） |
| 页脚内容 | 课程名 / GitHub 仓库 / 维护者与转载说明 / **`站点版本 v2026.11 · 内容更新 2026-11-04 · 仿真内核 static-2026-10-30（22 个实验）`** |
| 样式 | `.footer-meta`（13.2px、`rgba(209,250,229,.72)`）；`back-to-top` 加 1px 半透明白描边，避免在深色页脚上糊成一团 |
| 缓存 | 因改了 `style.css`，全站 `style.css?v=11 → v=12`（69 处） |

**日常用法**：内容有实质修改 → `node scripts/sync-footer.mjs --bump`（日期改今天、版本改 `YYYY.MM`）→ `node scripts/sync-footer.mjs` 写入 → 提交。校验用 `--check`。

**注意**：`--bump` 只改 `scripts/site.meta.json` 里的 `version` 与 `updated`，不会动 `sim/version.json`（那是仿真构建产物，由 McuVirtualLab 重建时自动更新）。

## 十三、常见任务怎么做（照着做）

**A. 改某章正文**：直接编辑 `chapters/partN/xxx.html` 的内容区 → 本地起站看效果 → 提交推送。注意别动 navbar 和 sidebar 部分。

**B. 加一个新实验页**：复制 `lab/lab05-timer-interrupt.html` → 改名 → 改内容 → 在 `lab/index.html` 加卡片 → 如需进仿真，去 McuVirtualLab 加实验模板并重建（第六节）。

**C. 加导航项**：改 `scripts/nav.config.json` 的 `items` → `node scripts/sync-nav.mjs` → `--check` 应报"需更新 0"。不要手改 HTML。

**C2. 改页脚/版本号**：改 `scripts/site.meta.json`（或 `--bump` 自动改日期与月份版本）→ `node scripts/sync-footer.mjs` → 记得把 `style.css?v=` 提升一号（若同时改了样式）。

**D. 更新仿真**：改上游 → `node build.mjs && node scripts/build-static.mjs` → 本仓库提交推送 → `pin-cdn-sha.mjs` 钉 sha → 再提交推送（6.3）。

**E. 改样式**：改 `assets/css/style.css` → 批量 `?v=11 → ?v=12` → 强制刷新验证。

**F. 加图**：在章节 HTML 里写 `.puml`（放 `<details>`）→ 跑 `build_svg.py` → 用 `<img src="../../assets/diagrams/xxx.svg">` 引用。

---

## 十四、验收清单（每次改完自查）

- [ ] 本地 HTTP 起站，首页、目标页、随便 2 个章节页都能打开
- [ ] 导航 10 项在根页 / `lab/` 页 / `chapters/` 页都跳得通
- [ ] 控制台无 JS 报错（尤其改过 `main.js` 或题库）
- [ ] 改过 CSS 的，`?v=` 已提号，Ctrl+F5 后样式生效
- [ ] 改过 `sim/` 的，`version.json` 的 `builtAt` 已更新，且 `pin-cdn-sha` 已执行
- [ ] 页面里没有"开发中/待完善/本地路径/内网地址"
- [ ] 数量口径（章节数、实验数、题数）与实际文件一致
- [ ] `git status` 里没有误加 `ref/`、`.workbuddy/`、`test_output/`、`*.txt` 临时文件

---

## 附：本文件之外的两份必读材料

1. `D:\IntelligentMcuCourse\.workbuddy\memory\MEMORY.md` —— 本项目历史决策与坑（含视频工程、图表流程、导航脚本的原始记述）。
2. `D:\mytools\McuVirtualLab\docs\部署方案-GitHubPages接入智慧课程.md` —— 仿真发布方案与验收标准（第 15、16 节是已实现状态与发布流程，与本文第六节对应）。
