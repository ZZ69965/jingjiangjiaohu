export const ARTWORK = {
  street: '/art/street-market.webp',
  palaceGate: '/art/palace-gate.webp',
  guilinMap: '/art/guilin-map.webp',
  palaceMap: '/art/palace-map.webp',
  innerGate: '/art/inner-gate.webp',
  chengyunHall: '/art/chengyun-hall.webp',
  bedchamberExterior: '/art/bedchamber-exterior.webp',
  bedchamberInterior: '/art/bedchamber-interior.webp',
  gardenPavilion: '/art/garden-pavilion.webp',
  mountainAscent: '/art/mountain-ascent.webp',
  summitTerrace: '/art/summit-terrace.webp',
} as const;

export type LocationId =
  | 'palace-gate'
  | 'inner-gate'
  | 'chengyun-hall'
  | 'bedchamber'
  | 'rear-garden'
  | 'mountain';

export type MapSpotId =
  | 'map-palace-gate'
  | 'map-inner-gate'
  | 'map-chengyun-hall'
  | 'map-bedchamber'
  | 'map-rear-garden'
  | 'map-mountain'
  | 'map-summit';

export type MapSpot = {
  id: MapSpotId;
  label: string;
  locationId: LocationId;
  sceneIndex: number;
  x: number;
  y: number;
  labelSide: 'left' | 'right';
};

export type ScenePortal = {
  label: string;
  hint: string;
  x: number;
  y: number;
  targetSceneIndex: number;
};

export type LocationScene = {
  id: string;
  tabLabel: string;
  title: string;
  eyebrow: string;
  art: (typeof ARTWORK)[keyof typeof ARTWORK];
  alt: string;
  description: string;
  note: string;
  portal?: ScenePortal;
};

export type Location = {
  id: LocationId;
  numeral: string;
  name: string;
  subtitle: string;
  chapter: string;
  summary: string;
  scenes: readonly LocationScene[];
};

export const LOCATIONS: readonly Location[] = [
  {
    id: 'palace-gate',
    numeral: '一',
    name: '王府大门',
    subtitle: '朱墙初入',
    chapter: '城郭入府',
    summary: '朱墙黄瓦沿街展开，独秀峰从府后探出。游览由此正式入府。',
    scenes: [
      {
        id: 'palace-gate',
        tabLabel: '府门',
        title: '靖江王府',
        eyebrow: '府门 · 外景',
        art: ARTWORK.palaceGate,
        alt: '靖江王府朱红与黄色大门，左侧可见独秀峰，门前是宽阔石阶',
        description:
          '门额高悬，双灯相对。穿过这道门，王府的中轴礼序与山林园景便徐徐展开。',
        note: '画面为艺术复原示意。',
      },
    ],
  },
  {
    id: 'inner-gate',
    numeral: '二',
    name: '承运门',
    subtitle: '礼序之门',
    chapter: '中轴纵深',
    summary: '前朝门户连接庭院与正殿，沿石阶与中轴继续向内。',
    scenes: [
      {
        id: 'inner-gate',
        tabLabel: '门庭',
        title: '承运门',
        eyebrow: '前朝 · 门庭',
        art: ARTWORK.innerGate,
        alt: '承运门正面，黄瓦红墙，中央门洞通向王府深处',
        description:
          '门庭稳稳落在中轴线上，两侧花木与灯亭收束视线，引导来客向承运殿行进。',
        note: '门额与空间关系为画面示意。',
      },
    ],
  },
  {
    id: 'chengyun-hall',
    numeral: '三',
    name: '承运殿',
    subtitle: '正殿气象',
    chapter: '前朝正殿',
    summary: '高台之上的双重檐正殿，是王府前朝礼制空间的视觉中心。',
    scenes: [
      {
        id: 'chengyun-hall',
        tabLabel: '正殿',
        title: '承运殿',
        eyebrow: '正殿 · 高台',
        art: ARTWORK.chengyunHall,
        alt: '承运殿正面，重檐黄瓦、红色立柱，殿前有三段石阶与白色栏板',
        description:
          '重檐压住辽阔庭院，红柱与金瓦形成鲜明层次。站在阶前，可细看彩画、殿门与石栏的比例。',
        note: '建筑细节为艺术复原示意。',
      },
    ],
  },
  {
    id: 'bedchamber',
    numeral: '四',
    name: '寝宫',
    subtitle: '内廷起居',
    chapter: '由外入内',
    summary: '越过内廷院门，先见寝宫外景；点击敞开的殿门可进入室内陈设。',
    scenes: [
      {
        id: 'bedchamber-exterior',
        tabLabel: '外景',
        title: '寝宫',
        eyebrow: '内廷 · 外景',
        art: ARTWORK.bedchamberExterior,
        alt: '寝宫外景，中央殿门敞开，门前石阶两侧有花木与太湖石',
        description:
          '外檐舒展，门洞内部隐约透出屏风与坐榻。沿石阶向前，可进入寝宫内部。',
        note: '点击殿门中央的“进去看看”进入第二场景。',
        portal: {
          label: '进去看看',
          hint: '入内',
          x: 0.5,
          y: 0.57,
          targetSceneIndex: 1,
        },
      },
      {
        id: 'bedchamber-interior',
        tabLabel: '内景',
        title: '寝宫内景',
        eyebrow: '内廷 · 室内',
        art: ARTWORK.bedchamberInterior,
        alt: '寝宫内景，中央有屏风和坐榻，左侧床榻，右侧书案与书架',
        description:
          '账幔、围屏、琴桌与书案分出安静的起居层次。画面保留完整室内，不放置人物与动态交互。',
        note: '当前版本仅提供静态空间游览。',
      },
    ],
  },
  {
    id: 'rear-garden',
    numeral: '五',
    name: '后苑',
    subtitle: '山亭花木',
    chapter: '园林一隅',
    summary: '绕过殿宇，园林以亭台、花木和远山重新组织视线。',
    scenes: [
      {
        id: 'rear-garden',
        tabLabel: '后苑',
        title: '后苑亭台',
        eyebrow: '后苑 · 山园',
        art: ARTWORK.gardenPavilion,
        alt: '后苑中的彩绘亭子，远处是层叠青山，近处花木围合石阶',
        description:
          '亭子立在视线尽头，四周花木与山色层层退远。这里适合停下脚步，细看檐角与园林构图。',
        note: '可拖动画面、滚轮或双指缩放细看。',
      },
    ],
  },
  {
    id: 'mountain',
    numeral: '六',
    name: '独秀峰',
    subtitle: '登临望城',
    chapter: '山在府中',
    summary: '孤峰自王府后部拔起。由山道亭台出发，点击亭子可登上峰顶。',
    scenes: [
      {
        id: 'mountain-ascent',
        tabLabel: '山道',
        title: '独秀峰山道',
        eyebrow: '后山 · 登山',
        art: ARTWORK.mountainAscent,
        alt: '独秀峰山道沿石阶层叠而上，山顶亭子位于青翠山石之间',
        description:
          '石阶贴着山势上升，亭子挑出层叠山石。沿画面中的山道向上，可抵达峰顶亭台。',
        note: '点击山顶亭子附近的“登上山顶”前往第二场景。',
        portal: {
          label: '登上山顶',
          hint: '沿阶而上',
          x: 0.51,
          y: 0.25,
          targetSceneIndex: 1,
        },
      },
      {
        id: 'summit-terrace',
        tabLabel: '登临',
        title: '峰顶亭台',
        eyebrow: '独秀峰 · 登临',
        art: ARTWORK.summitTerrace,
        alt: '独秀峰顶的亭台与宽阔石坪，四周被远山、松柏和花木包围',
        description:
          '山风掠过石栏，亭台成为观看远景的中心。层层群山退向天边，王府园林也在此收束成画。',
        note: '此处为当前游览尺度的静态终点。',
      },
    ],
  },
] as const;

/**
 * Coordinates are normalised against the 1024 x 1536 palace overview image,
 * not against the browser viewport. Keeping this data separate from CSS makes
 * the map resilient across desktop, tablet and portrait screens.
 */
export const MAP_SPOTS: readonly MapSpot[] = [
  {
    id: 'map-palace-gate',
    label: '王府大门',
    locationId: 'palace-gate',
    sceneIndex: 0,
    x: 0.5,
    y: 0.923,
    labelSide: 'right',
  },
  {
    id: 'map-inner-gate',
    label: '承运门',
    locationId: 'inner-gate',
    sceneIndex: 0,
    x: 0.5,
    y: 0.474,
    labelSide: 'right',
  },
  {
    id: 'map-chengyun-hall',
    label: '承运殿',
    locationId: 'chengyun-hall',
    sceneIndex: 0,
    x: 0.5,
    y: 0.585,
    labelSide: 'right',
  },
  {
    id: 'map-bedchamber',
    label: '寝宫',
    locationId: 'bedchamber',
    sceneIndex: 0,
    x: 0.5,
    y: 0.282,
    labelSide: 'right',
  },
  {
    id: 'map-rear-garden',
    label: '后苑',
    locationId: 'rear-garden',
    sceneIndex: 0,
    x: 0.68,
    y: 0.2,
    labelSide: 'left',
  },
  {
    id: 'map-mountain',
    label: '独秀峰',
    locationId: 'mountain',
    sceneIndex: 0,
    x: 0.4,
    y: 0.17,
    labelSide: 'right',
  },
  {
    id: 'map-summit',
    label: '山顶亭',
    locationId: 'mountain',
    sceneIndex: 1,
    x: 0.292,
    y: 0.066,
    labelSide: 'right',
  },
] as const;

export function getLocation(id: LocationId): Location {
  return LOCATIONS.find((location) => location.id === id) ?? LOCATIONS[0];
}

export function getScene(location: Location, sceneIndex: number): LocationScene {
  return location.scenes[sceneIndex] ?? location.scenes[0];
}
