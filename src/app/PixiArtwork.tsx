import { useEffect, useRef, useState } from 'react';
import { Application, Assets, Sprite, type Texture } from 'pixi.js';
import { artworkUrl } from '../content/art';
import { clamp, clampPan } from '../content/gesture';

type PixiArtworkProps = {
  src: string;
  alt: string;
};

/**
 * Static artwork viewport backed by PixiJS. React owns the screen and content;
 * Pixi only owns texture presentation and camera interaction.
 */
export default function PixiArtwork({ src, alt }: PixiArtworkProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const resolvedSrc = artworkUrl(src);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let initialized = false;
    let app: Application | null = null;
    let sprite: Sprite | null = null;
    let observer: ResizeObserver | null = null;
    let removePointerListeners: (() => void) | null = null;
    let baseScale = 1;
    let zoom = 1;
    let offsetX = 0;
    let offsetY = 0;
    let drag: { id: number; x: number; y: number; offsetX: number; offsetY: number } | null =
      null;

    setReady(false);
    setFailed(false);

    const render = () => {
      if (!disposed && app && sprite) app.render();
    };

    const layout = () => {
      if (!sprite || disposed) return;
      const width = host.clientWidth;
      const height = host.clientHeight;
      const textureWidth = sprite.texture.width;
      const textureHeight = sprite.texture.height;
      if (!width || !height || !textureWidth || !textureHeight) return;

      baseScale = Math.max(width / textureWidth, height / textureHeight);
      const scale = baseScale * zoom;
      offsetX = clampPan(offsetX, textureWidth, width, scale);
      offsetY = clampPan(offsetY, textureHeight, height, scale);

      sprite.scale.set(scale);
      sprite.position.set(width / 2 + offsetX, height / 2 + offsetY);
      render();
    };

    const setup = async () => {
      const instance = new Application();
      app = instance;
      try {
        await instance.init({
          resizeTo: host,
          antialias: true,
          autoDensity: true,
          backgroundAlpha: 0,
          resolution: Math.min(2, window.devicePixelRatio || 1),
          preference: 'webgl',
        });
        if (disposed) {
          instance.destroy(true);
          return;
        }
        initialized = true;

        instance.canvas.className = 'pixi-canvas';
        instance.canvas.setAttribute('aria-hidden', 'true');
        host.appendChild(instance.canvas);

        const texture = await Assets.load<Texture>(resolvedSrc);
        if (disposed) {
          instance.destroy(true);
          return;
        }

        sprite = new Sprite(texture);
        sprite.anchor.set(0.5);
        instance.stage.addChild(sprite);
        layout();

        observer = new ResizeObserver(layout);
        observer.observe(host);

        const onPointerDown = (event: PointerEvent) => {
          if (event.button !== 0) return;
          drag = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            offsetX,
            offsetY,
          };
          host.setPointerCapture(event.pointerId);
          host.classList.add('is-dragging');
        };

        const onPointerMove = (event: PointerEvent) => {
          if (!drag || drag.id !== event.pointerId) return;
          offsetX = clampPan(
            drag.offsetX + event.clientX - drag.x,
            sprite?.texture.width ?? 0,
            host.clientWidth,
            baseScale * zoom,
          );
          offsetY = clampPan(
            drag.offsetY + event.clientY - drag.y,
            sprite?.texture.height ?? 0,
            host.clientHeight,
            baseScale * zoom,
          );
          layout();
        };

        const onPointerUp = (event: PointerEvent) => {
          if (!drag || drag.id !== event.pointerId) return;
          drag = null;
          host.classList.remove('is-dragging');
          if (host.hasPointerCapture(event.pointerId)) {
            host.releasePointerCapture(event.pointerId);
          }
        };

        const onWheel = (event: WheelEvent) => {
          event.preventDefault();
          if (Math.abs(event.deltaY) < 1) return;
          zoom = clamp(zoom * (event.deltaY > 0 ? 0.94 : 1.06), 1, 1.7);
          layout();
        };

        host.addEventListener('pointerdown', onPointerDown);
        host.addEventListener('pointermove', onPointerMove);
        host.addEventListener('pointerup', onPointerUp);
        host.addEventListener('pointercancel', onPointerUp);
        host.addEventListener('wheel', onWheel, { passive: false });
        removePointerListeners = () => {
          host.removeEventListener('pointerdown', onPointerDown);
          host.removeEventListener('pointermove', onPointerMove);
          host.removeEventListener('pointerup', onPointerUp);
          host.removeEventListener('pointercancel', onPointerUp);
          host.removeEventListener('wheel', onWheel);
        };

        setReady(true);
      } catch (error) {
        console.error('Pixi artwork failed to initialise; using image fallback.', error);
        if (!disposed) setFailed(true);
      }
    };

    void setup();

    return () => {
      disposed = true;
      removePointerListeners?.();
      observer?.disconnect();
      if (app && initialized) {
        if (host.contains(app.canvas)) host.removeChild(app.canvas);
        app.destroy(true, { children: true });
      }
    };
  }, [resolvedSrc]);

  return (
    <div
      ref={hostRef}
      className={`pixi-artwork ${ready ? 'is-ready' : ''} ${failed ? 'has-failed' : ''}`}
      role="img"
      aria-label={alt}
    >
      <img
        className="pixi-fallback"
        src={resolvedSrc}
        alt=""
        aria-hidden="true"
        draggable="false"
        onError={() => setFailed(true)}
      />
      {!ready && !failed ? <span className="pixi-loading">展开画卷…</span> : null}
    </div>
  );
}
