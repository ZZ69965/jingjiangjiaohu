# 实现说明

## 技术边界

项目采用 React + TypeScript + PixiJS + Vite。它参考了参考仓库“画卷 + 相机 + 热点 + 状态”的结构，但实现为独立的类型化模块：

- React 管理当前页面、地图点位选择、两级场景和可访问 DOM。
- PixiJS 只承担单幅场景的纹理显示、拖动和缩放。
- `src/content/journey.ts` 是不依赖浏览器的纯状态机。
- `src/content/locations.ts` 是唯一地点、场景、地图点位和美术路径的数据源。

没有人物、NPC 状态、寻路、对话或累计任务系统。

## 页面状态

```text
approach(street)
  └─ COMPLETE_SWIPE → approach(gate)
       └─ START_TOUR → guilin-map
            └─ OPEN_PALACE_MAP → palace-map
                 └─ VISIT_LOCATION → location(locationId, sceneIndex)
                      ├─ NEXT_SCENE / PREVIOUS_SCENE
                      └─ LEAVE_LOCATION → palace-map
```

非法动作返回原状态，因此重复点击不会把页面推入无法返回的中间状态。

## 地图坐标

王府地图保持原图 `1024 × 1536` 的比例。热点的 `x/y` 使用 `0–1` 归一化坐标，而不是屏幕像素。地图框在任意视口中保持 `2:3`，所以桌面和手机上的点位都能稳定落在建筑上。

桂林地图使用整图背景，靖江王府热点放在城郭中央。点击后先播放地图推进动效，再进入王府地图。

## Pixi 生命周期

`PixiArtwork` 每次场景切换都创建新的 `Application`，退出时销毁场景树、渲染器和监听器。静态 `<img>` 始终作为降级底图：

- Pixi 初始化或纹理加载失败时，页面仍显示原图。
- React Strict Mode 二次挂载时，异步初始化会检查 `disposed`，避免重复 canvas。
- 纹理通过 Pixi `Assets` 缓存，切换场景不会重复下载已经加载的图片。

## 手势

入口滑动使用 Pointer Events。水平位移超过视口宽度 12%（且至少 54 px）才算完成，避免轻微抖动误触。方向键与底部按钮提供非手势入口。

## 下一阶段扩展位

- 在 `LocationScene` 上方增加独立人物层，不影响底图相机。
- 为每个地点补充 `audio`、`dialogues` 与局部互动数据。
- 把地图热点换成 SVG 精确区域或分层建筑蒙版。
- 将当前地图 WebP 继续拆分为多级 AVIF 纹理，进一步降低移动端首屏带宽。
