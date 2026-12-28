# 样板间 · SAMPLE ROOM

个人博客：软件模板案例 + 工业现场项目记录。纯静态站，推到 GitHub 由 Pages 托管。

- 线上地址：https://wufeidegithub.github.io/sample-room/
- 作者：[@wufeidegithub](https://github.com/wufeidegithub)
- 版本：v0.1（结构骨架，内容逐步换成真实项目）

---

## 一、定位

一句话：**把能复用的软件摊开给人看，把跑过的现场如实记下来。**

| 主线 | 内容 | 目的 |
| --- | --- | --- |
| A 软件模板 | 游戏 / 企业系统 / 小程序 / 商城 | 证明能交付，且交付物可复用 |
| B 现场记录 | 焊台产线 / 竹子运输 / 水电站 / 农业养殖 | 证明技术判断来自真实场景 |

设计原则：**现场出问题 → 抽象成模板 → 模板反哺现场**。首页的「现场 → 模板」映射表就是这条链路。

---

## 二、目录结构

```
sample-room/
├── index.html              页面骨架（header / main / footer）
├── assets/
│   ├── site.css            全站样式
│   ├── data.js             全部内容数据（CASES / FIELDS / CATS）← 日常只改这个
│   └── app.js              路由与渲染逻辑
├── .nojekyll               关掉 Jekyll，静态文件原样发布
├── .github/workflows/pages.yml   Pages 自动部署
└── README.md
```

零构建、零依赖、不用 npm。改完 `data.js` 直接推，Pages 自动重新发布。

### 本地预览

直接双击 `index.html` 即可（CSS/JS 走相对路径，`file://` 下也能跑）。或者：

```bash
python3 -m http.server 8000   # 然后访问 http://localhost:8000
```

---

## 三、内容模型（照着填）

### 模板案例 `CASES`

| 字段 | 要求 |
| --- | --- |
| `id` | `类别首字母-短名`，如 `e-inspection`，即 URL 片段 |
| `title` | 名称 · 定位，不超 16 字 |
| `tagline` | 一句话说清解决谁的什么问题，30 字内 |
| `stack` | 3–4 个技术关键词，别列全栈 |
| `background` | 为什么做，说痛点不说功能 |
| `problem` | 踩到的具体坑，不写「挑战很大」 |
| `approach` | 做法，写取舍：为什么不用另一种方案 |
| `modules` | 4 个模块，`{n:名称, d:一句话职责}` |
| `result` | 结果，**有数字用数字**，没实测就写「待补」 |
| `reusable` | 换个行业还能不能用 |
| `status` | `skel` 骨架 / `wip` 进行中 / `live` 成型 |

### 现场项目 `FIELDS`

`role` / `period` / `scene` / `roleDetail` / `problems[]` / `approach[]` / `result` / `reusable` / `links[]`（填模板 id，详情页自动互链）/ `todo[]`（待补清单）。

> 写作底线：不编数据、不编客户名、不编截图。没核实的一律标「待补」+ 进 `todo`。

---

## 四、当前内容与缺口

| 栏目 | 现有 | 缺口 |
| --- | --- | --- |
| 游戏 | 3 个（均为骨架） | `ai-games`（贪吃蛇/俄罗斯方块双实现）可替换 G-01 |
| 企业系统 | 3 个（均为骨架） | `factory-mgmt`、`soldering-inventory`、`library-management-system` 可直接替换 |
| 小程序 | 3 个（均为骨架） | **0 个真实项目**，需新做 |
| 商城 | 3 个（均为骨架） | `woocommerce-tool-shop` 仅为主题插件归档 |
| 现场 | 4 条，焊台有实料 | 竹子运输 / 水电站 / 养殖 细节待补 |

下一步优先级：**先用真实仓库替换 3 个企业系统案例 → 再补焊台现场（截图 + 温曲线）→ 最后补一个小程序**。空着比编着强。

---

## 五、部署

已配好 `.github/workflows/pages.yml`：推 `main` 就自动构建发布，首次运行会自动开启 Pages。

如果自动部署不生效，手动兜底：仓库 Settings → Pages → Source 选 `Deploy from a branch` → `main` / `/ (root)` → Save。

首次部署后大约 1 分钟，地址：`https://wufeidegithub.github.io/sample-room/`。站内全部是 hash 路由（`#/...`），放在子路径下不用改任何链接。

自定义域名：根目录加 `CNAME`（一行域名），DNS 配 CNAME 指向 `wufeidegithub.github.io`。

---

## 六、与其他站的关系

`wufeidegithub.github.io`（根站，深色「技术笔记」，含 936/937 焊台维修长文）**保持不动**。
两个站的定位不同：根站放单篇技术笔记，本站放「模板 + 现场」的结构化档案。
后期若要合并，把根站的 `posts/936-soldering.html` 迁进本站 `assets/` 与 `CASES`/`FIELDS` 体系即可。

---

## 七、待办

- [ ] 用 `soldering-inventory` / `factory-mgmt` / `ai-games` 替换对应骨架，卡片直链仓库
- [ ] 焊台现场补测试台截图、温曲线、打样良率
- [ ] 补一个小程序真实项目
- [ ] 竹子运输 / 水电站 / 养殖 补齐细节，删掉「待补」
