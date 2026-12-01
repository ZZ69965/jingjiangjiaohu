# 美术资源映射

运行时资源位于 `public/art/`。原始 PNG 保留在本地 `图片素材/`，公开仓库只提交经过画质转换的 WebP 文件，避免首次访问与 Pages 部署传输约 45 MB 的候选原稿。

| 运行时文件 | 原始文件 | 尺寸 | 用途 |
| --- | --- | --- | --- |
| `street-market.webp` | `QQ图片20261130145655.png` | 1280×720 | 入口街市 |
| `palace-gate.webp` | `QQ图片20261130150217.png` | 1280×720 | 王府大门 |
| `guilin-map.webp` | `QQ图片20261130145708.png` | 1280×720 | 桂林大地图 |
| `palace-map.webp` | `QQ图片20261130150202.png` | 1024×1536 | 王府分区地图 |
| `inner-gate.webp` | `QQ图片20261130145728.png` | 1280×720 | 承运门 |
| `chengyun-hall.webp` | `QQ图片20261130145725.png` | 1280×720 | 承运殿 |
| `bedchamber-exterior.webp` | `QQ图片20261130145713.png` | 1280×720 | 寝宫外景 |
| `bedchamber-interior.webp` | `QQ图片20261130150133.png` | 1280×720 | 寝宫内景 |
| `garden-pavilion.webp` | `QQ图片20261130145717.png` | 1280×720 | 后苑亭台 |
| `mountain-ascent.webp` | `QQ图片20261130145720.png` | 1280×720 | 独秀峰登山景 |
| `summit-terrace.webp` | `QQ图片20261130150206.png` | 1280×720 | 峰顶亭台 |

`src/content/locations.ts` 中的 `ARTWORK` 是运行时白名单。`npm run verify:assets` 会检查每个文件是否存在、WebP 头与尺寸是否有效、分辨率是否达到项目要求。

当前版本不使用文件夹中的人物 GIF、人物三视图和重复候选场景，以符合“暂不加入人物与 NPC 动态交互”的范围。
