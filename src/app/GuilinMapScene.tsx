import { useEffect, useRef, useState } from 'react';
import { artworkUrl } from '../content/art';
import { ARTWORK } from '../content/locations';

type GuilinMapSceneProps = {
  onBack: () => void;
  onOpenPalace: () => void;
};

export default function GuilinMapScene({ onBack, onOpenPalace }: GuilinMapSceneProps) {
  const [zooming, setZooming] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const preload = new Image();
    preload.src = artworkUrl(ARTWORK.palaceMap);
    return () => {
      preload.src = '';
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const enterPalace = () => {
    if (zooming) return;
    setZooming(true);
    timer.current = window.setTimeout(onOpenPalace, 920);
  };

  return (
    <section
      className={`guilin-screen ${zooming ? 'is-zooming' : ''}`}
      aria-label="桂林城舆图。点击城中的靖江王府进入王府地图。"
    >
      <div className="guilin-map-canvas">
        {mapFailed ? (
          <div className="map-paper-fallback" aria-hidden="true" />
        ) : (
          <img
            className="guilin-map-art"
            src={artworkUrl(ARTWORK.guilinMap)}
            alt="桂林古城舆图，城墙、街巷、水系与远山环绕城郭"
            draggable="false"
            fetchPriority="high"
            onError={() => setMapFailed(true)}
          />
        )}
      </div>
      <div className="guilin-map-wash" aria-hidden="true" />

      <header className="map-topbar">
        <button type="button" className="paper-back" onClick={onBack}>
          <span aria-hidden="true">←</span>
          王府门前
        </button>
        <span className="map-topbar-line" aria-hidden="true" />
        <span className="map-topbar-index">桂林 · 山水舆图</span>
      </header>

      <div className="guilin-heading">
        <p>山环水抱 · 城郭入画</p>
        <h1>寻见靖江王府</h1>
        <span>在桂林城中，点选那座金黄屋脊的王府</span>
      </div>

      <button
        type="button"
        className="city-palace-hotspot"
        aria-label="靖江王府，点击放大地图"
        onClick={enterPalace}
        disabled={zooming}
      >
        <span className="city-palace-ring" aria-hidden="true" />
        <span className="city-palace-label">
          <i>靖江王府</i>
          <small>点击走近</small>
        </span>
      </button>

      <div className="city-map-note" aria-hidden="true">
        <span>漓江</span>
        <i />
        <span>独秀峰</span>
      </div>

      <footer className="map-footer">
        <p>城在山水间，王府在城中</p>
        <span>拖动地图可作为后续扩展 · 当前点击王府继续</span>
      </footer>
    </section>
  );
}
