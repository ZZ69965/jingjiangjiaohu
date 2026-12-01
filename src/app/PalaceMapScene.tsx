import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { artworkUrl } from '../content/art';
import {
  ARTWORK,
  getLocation,
  LOCATIONS,
  MAP_SPOTS,
  type LocationId,
  type MapSpot,
  type MapSpotId,
} from '../content/locations';

type PalaceMapSceneProps = {
  onBack: () => void;
  onVisit: (locationId: LocationId, sceneIndex?: number) => void;
};

type SpotStyle = CSSProperties & {
  '--spot-x': string;
  '--spot-y': string;
};

export default function PalaceMapScene({ onBack, onVisit }: PalaceMapSceneProps) {
  const [imageReady, setImageReady] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [activeSpotId, setActiveSpotId] = useState<MapSpotId>('map-chengyun-hall');
  const [selectedSpotId, setSelectedSpotId] = useState<MapSpotId | null>(null);
  const visitTimer = useRef<number | null>(null);
  const activeSpot = MAP_SPOTS.find((spot) => spot.id === activeSpotId) ?? MAP_SPOTS[0];
  const activeLocation = getLocation(activeSpot.locationId);

  useEffect(() => {
    const preloadTimer = window.setTimeout(() => {
      const uniqueArtwork = new Set(
        LOCATIONS.flatMap((location) => location.scenes.map((scene) => scene.art)),
      );
      uniqueArtwork.forEach((path) => {
        const image = new Image();
        image.src = artworkUrl(path);
      });
    }, 500);

    return () => {
      window.clearTimeout(preloadTimer);
      if (visitTimer.current !== null) window.clearTimeout(visitTimer.current);
    };
  }, []);

  const startVisit = (locationId: LocationId, sceneIndex = 0) => {
    const matchingSpot = MAP_SPOTS.find(
      (spot) => spot.locationId === locationId && spot.sceneIndex === sceneIndex,
    );
    setActiveSpotId(matchingSpot?.id ?? activeSpotId);
    setSelectedSpotId(matchingSpot?.id ?? null);
    if (visitTimer.current !== null) window.clearTimeout(visitTimer.current);
    visitTimer.current = window.setTimeout(() => onVisit(locationId, sceneIndex), 430);
  };

  const visitSpot = (spot: MapSpot) => {
    setActiveSpotId(spot.id);
    startVisit(spot.locationId, spot.sceneIndex);
  };

  return (
    <section className="palace-screen" aria-label="靖江王府建筑舆图">
      <div className="palace-ghost-mark" aria-hidden="true">
        王
      </div>
      <header className="palace-topbar">
        <button type="button" className="paper-back" onClick={onBack}>
          <span aria-hidden="true">←</span>
          回桂林舆图
        </button>
        <span className="palace-topbar-chapter">王府纵览 · 七处可游</span>
      </header>

      <aside className="palace-map-copy">
        <p className="chapter-number">卷 二</p>
        <h1>
          山在府中
          <br />
          府在画中
        </h1>
        <p className="palace-map-intro">
          从府门沿中轴向北，穿过承运门与承运殿，转入寝宫、后苑，最后登独秀峰。
        </p>

        <div className="active-map-copy" aria-live="polite">
          <span>{activeLocation.numeral}</span>
          <div>
            <b>{activeLocation.name}</b>
            <small>{activeLocation.subtitle}</small>
          </div>
          <p>{activeLocation.summary}</p>
        </div>

        <nav className="location-index" aria-label="王府可游区域">
          {LOCATIONS.map((location) => (
            <button
              key={location.id}
              type="button"
              className={
                activeSpot.locationId === location.id ? 'is-active' : undefined
              }
              onClick={() => startVisit(location.id, 0)}
              onPointerEnter={() => {
                const spot = MAP_SPOTS.find(
                  (item) => item.locationId === location.id && item.sceneIndex === 0,
                );
                if (spot) setActiveSpotId(spot.id);
              }}
            >
              <i>{location.numeral}</i>
              <span>{location.name}</span>
              <small>{location.chapter}</small>
            </button>
          ))}
        </nav>
      </aside>

      <div className={`palace-map-wrap ${selectedSpotId ? 'is-visiting' : ''}`}>
        <div className="palace-map-frame">
          {imageFailed ? <div className="map-paper-fallback" aria-hidden="true" /> : null}
          {!imageFailed ? (
            <img
              className={`palace-map-art ${imageReady ? 'is-ready' : ''}`}
              src={artworkUrl(ARTWORK.palaceMap)}
              alt="靖江王府纵览舆图，自南向北依次为王府大门、承运门、承运殿、寝宫、后苑与独秀峰"
              draggable="false"
              onLoad={() => setImageReady(true)}
              onError={() => {
                setImageFailed(true);
                setImageReady(true);
              }}
            />
          ) : null}
          <span className="map-frame-corner top-left" aria-hidden="true" />
          <span className="map-frame-corner top-right" aria-hidden="true" />
          <span className="map-frame-corner bottom-left" aria-hidden="true" />
          <span className="map-frame-corner bottom-right" aria-hidden="true" />

          {!imageReady ? <div className="map-loading">王府舆图展开中…</div> : null}

          {MAP_SPOTS.map((spot, index) => {
            const style: SpotStyle = {
              '--spot-x': `${spot.x * 100}%`,
              '--spot-y': `${spot.y * 100}%`,
            };
            return (
              <button
                key={spot.id}
                type="button"
                className={`palace-spot label-${spot.labelSide} ${
                  activeSpotId === spot.id ? 'is-active' : ''
                } ${selectedSpotId === spot.id ? 'is-selected' : ''}`}
                style={style}
                aria-label={`前往${spot.label}`}
                aria-pressed={activeSpotId === spot.id}
                onPointerEnter={() => setActiveSpotId(spot.id)}
                onFocus={() => setActiveSpotId(spot.id)}
                onClick={() => visitSpot(spot)}
              >
                <span className="spot-seal">{String(index + 1).padStart(2, '0')}</span>
                <span className="spot-name">{spot.label}</span>
              </button>
            );
          })}
        </div>
        <p className="map-touch-hint">点选图上朱印，进入对应场景</p>
      </div>
    </section>
  );
}
