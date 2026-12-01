# 靖江王府 · 入画游览

一个以桂林靖江王府为主题的互动画卷前端项目。从王府门前的烟火长街出发，左滑入府，经桂林舆图和王府纵览图进入承运殿、寝宫、后苑与独秀峰等场景。

[![在线体验](https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E4%BD%93%E9%AA%8C-GitHub%20Pages-a53f31?style=for-the-badge)](https://zz69965.github.io/jingjiangjiaohu/)
[![CI](https://github.com/ZZ69965/jingjiangjiaohu/actions/workflows/ci.yml/badge.svg)](https://github.com/ZZ69965/jingjiangjiaohu/actions/workflows/ci.yml)
[![React 19](https://img.shields.io/badge/React-19-3c7896?logo=react&logoColor=white)](https://react.dev/)
[![PixiJS 8](https://img.shields.io/badge/PixiJS-8-e72264?logo=pixijs&logoColor=white)](https://pixijs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

**[进入在线画卷 →](https://zz69965.github.io/jingjiangjiaohu/)**

![王府门前长街](docs/showcase/street.webp)

## 项目内容

当前版本聚焦完整的空间游览与场景导航，不加入人物、NPC、对话或剧情演出。

- 从街景向左拖动，自然过渡至王府大门。
- 点击“开始游览”展开桂林大地图，再点选靖江王府进入分区舆图。
- 王府地图提供六个可点击点位，覆盖五处区域和峰顶亭。
- 寝宫外景可通过门前“进去看看”进入内景。
- 独秀峰山道可点击亭子附近的“登上山顶”进入峰顶场景。
- 任一地点均可通过左上角“去别处转转”返回王府地图。
- 场景支持拖动、滚轮缩放、触控操作和键盘操作。
- 完整适配桌面、横向窗口和手机竖屏。

## 游览路径

```text
王府门前街市
      │ 向左滑动
      ▼
靖江王府大门
      │ 开始游览
      ▼
桂林大地图
      │ 点选靖江王府
      ▼
王府分区舆图
      │
      ├── 王府大门
      ├── 承运殿
      ├── 寝宫 ── 外景 ⇄ 内景
      ├── 后苑
      ├── 独秀峰山道
      └── 峰顶亭台
```

| 可游区域 | 场景 | 交互 |
| --- | --- | --- |
| 王府大门 | 朱墙初入 | 观景、拖动与缩放 |
| 承运殿 | 正殿气象 | 观景、拖动与缩放 |
| 寝宫 | 外景 / 内景 | “进去看看”进入室内 |
| 后苑 | 池亭桥影 | 观景、拖动与缩放 |
| 独秀峰 | 山道 / 峰顶亭台 | “登上山顶”完成登临 |

## 界面预览

| 桂林舆图 | 王府纵览 |
| --- | --- |
| ![桂林舆图](docs/showcase/guilin-map.webp) | ![王府纵览](docs/showcase/palace-map.webp) |

| 寝宫外景 | 后苑池亭 |
| --- | --- |
| ![寝宫外景](docs/showcase/bedchamber.webp) | ![后苑池亭](docs/showcase/rear-garden.webp) |

![峰顶亭台](docs/showcase/summit.webp)

<p align="center">
  <img src="docs/showcase/mobile-map.webp" width="320" alt="手机端王府地图">
  <br>
  <sub>手机端王府地图与六个可点击点位</sub>
</p>

## 技术栈

| 技术 | 用途 |
| --- | --- |
| React 19 | 页面状态、可访问 DOM 界面、地图热点与内容数据 |
| TypeScript 5.9 | 严格类型检查、场景数据约束与状态机 |
| PixiJS 8 | 场景纹理展示、拖动查看和缩放相机 |
| Vite 7 | 开发服务器、素材校验和生产构建 |
| Node.js Test Runner | 旅程状态机、地图数据和手势数学测试 |
| GitHub Actions | 持续集成与 GitHub Pages 自动部署 |

React 不参与每帧绘制。PixiJS 只负责当前静态画卷的纹理和相机交互；场景、热点及页面生命周期由 React/TypeScript 管理。

## 本地运行

需要 Node.js 22 或更新版本。

```bash
npm ci
npm run dev
```

打开终端显示的本地地址。常用检查命令：

```bash
npm test
npm run typecheck
npm run build
npm run preview
```

生产构建输出到 `dist/`，构建前会验证运行素材是否存在、WebP 格式是否有效以及分辨率是否达标。

## 仓库结构

```text
.
├── .github/workflows/       CI 与 GitHub Pages 部署
├── docs/                    架构、素材映射、制作资料与展示图
├── public/art/              运行时美术资源
├── scripts/                 构建期素材校验
├── src/
│   ├── app/                 React 页面与 Pixi 场景组件
│   ├── content/             地点、地图点位、旅程状态机与手势数学
│   └── styles/              全局样式与响应式页面样式
├── tests/                   Node 自动化测试
├── 图片素材/                本地原始素材（不随公开仓库提交）
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

运行时不直接读取 `图片素材/`。原始 PNG 经高质量 WebP 转换后，以语义化名称存放在 `public/art/`；源文件与运行文件的对应关系记录在 [素材说明](docs/ASSETS.md)。

## 质量检查

- TypeScript 严格模式，无未使用变量和隐式 `any`。
- 旅程状态机、地图热点、双场景入口和手势数学均有自动化测试。
- 桌面与移动端完成真实浏览器全链路检查。
- PixiJS 初始化失败时保留静态图片降级层。
- 支持 `prefers-reduced-motion`，并为按钮和地图点位提供键盘焦点样式。

详细实现见 [架构说明](docs/ARCHITECTURE.md)，素材关系见 [素材说明](docs/ASSETS.md)。

## 部署

推送到 `main` 后，工作流会依次安装依赖、运行测试、构建静态站点，并将 `dist/` 发布到 GitHub Pages。

展示地址：[https://zz69965.github.io/jingjiangjiaohu/](https://zz69965.github.io/jingjiangjiaohu/)

## 素材与版权

项目美术来自本项目方提供的 `图片素材/`，未经授权不得单独提取、转载或用于其他商业项目。第三方依赖遵循各自许可证。

当前版本为静态空间游览原型，后续可在此基础上增加分层人物、局部动效和音频。
