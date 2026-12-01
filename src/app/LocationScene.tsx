import type { CSSProperties } from 'react';
import PixiArtwork from './PixiArtwork';
import { getScene, type Location } from '../content/locations';

type LocationSceneProps = {
  location: Location;
  sceneIndex: number;
  onLeave: () => void;
  onNextScene: () => void;
  onPreviousScene: () => void;
};

type PortalStyle = CSSProperties & {
  '--portal-x': string;
  '--portal-y': string;
};

export default function LocationScene({
  location,
  sceneIndex,
  onLeave,
  onNextScene,
  onPreviousScene,
}: LocationSceneProps) {
  const scene = getScene(location, sceneIndex);
  const portalStyle: PortalStyle | undefined = scene.portal
    ? {
        '--portal-x': `${scene.portal.x * 100}%`,
        '--portal-y': `${scene.portal.y * 100}%`,
      }
    : undefined;

  return (
    <section
      className="location-screen"
      aria-label={`${location.name}，${scene.eyebrow}`}
    >
      <PixiArtwork src={scene.art} alt={scene.alt} />
      <div className="location-shade" aria-hidden="true" />

      <header className="location-topbar">
        <button type="button" className="leave-location" onClick={onLeave}>
          <span className="leave-arrow" aria-hidden="true">
            ←
          </span>
          <span>
            <b>去别处转转</b>
            <small>返回王府地图</small>
          </span>
        </button>

        <div className="location-breadcrumb" aria-label="当前位置">
          <span>靖江王府</span>
          <i>/</i>
          <b>{location.name}</b>
        </div>

        {location.scenes.length > 1 ? (
          <nav className="scene-tabs" aria-label={`${location.name}场景`}>
            {location.scenes.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={index === sceneIndex ? 'is-active' : undefined}
                aria-current={index === sceneIndex ? 'step' : undefined}
                aria-label={`查看${item.eyebrow}`}
                onClick={index > sceneIndex ? onNextScene : onPreviousScene}
              >
                {item.tabLabel}
              </button>
            ))}
          </nav>
        ) : (
          <span className="static-place-mark">静观 · 无人物演出</span>
        )}
      </header>

      {scene.portal ? (
        <button
          type="button"
          className="scene-portal"
          style={portalStyle}
          aria-label={`${scene.portal.label}，前往${location.scenes[scene.portal.targetSceneIndex]?.title ?? '下一场景'}`}
          onClick={onNextScene}
        >
          <span className="portal-ring" aria-hidden="true">
            <i />
          </span>
          <span className="portal-copy">
            <b>{scene.portal.label}</b>
            <small>{scene.portal.hint}</small>
          </span>
        </button>
      ) : null}

      <article className={`location-card ${sceneIndex > 0 ? 'is-inner-scene' : ''}`}>
        <div className="location-card-index">
          <span>{location.numeral}</span>
          <i />
          <small>{String(sceneIndex + 1).padStart(2, '0')}</small>
        </div>
        <div className="location-card-copy">
          <p>{scene.eyebrow}</p>
          <h1>{scene.title}</h1>
          <div className="location-rule" aria-hidden="true" />
          <p className="location-description">{scene.description}</p>
          <small className="location-note">{scene.note}</small>
        </div>
      </article>

      <aside className="location-scenery-mark" aria-hidden="true">
        <span>靖江王府</span>
        <b>{location.chapter}</b>
      </aside>

      <footer className="location-controls-note">
        <span>拖动画面细看</span>
        <i />
        <span>滚轮 / 双指缩放</span>
      </footer>
    </section>
  );
}
