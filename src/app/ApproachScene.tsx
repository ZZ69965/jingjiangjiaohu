import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { artworkUrl } from '../content/art';
import { completesSwipe, swipePreview } from '../content/gesture';
import { ARTWORK } from '../content/locations';
import type { ApproachStep } from '../content/journey';

type ApproachSceneProps = {
  step: ApproachStep;
  onArrive: () => void;
  onBackToStreet: () => void;
  onStart: () => void;
};

type DragVariables = CSSProperties & {
  '--street-shift': string;
  '--street-fade': string;
  '--gate-shift': string;
  '--gate-opacity': string;
};

type PointerStart = {
  id: number;
  x: number;
  y: number;
};

export default function ApproachScene({
  step,
  onArrive,
  onBackToStreet,
  onStart,
}: ApproachSceneProps) {
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const pointer = useRef<PointerStart | null>(null);

  useEffect(() => {
    setDrag(0);
    setDragging(false);
  }, [step]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' && step === 'street') onArrive();
      if (event.key === 'ArrowRight' && step === 'gate') onBackToStreet();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onArrive, onBackToStreet, step]);

  const startDrag = (event: PointerEvent<HTMLElement>) => {
    if (step !== 'street' || event.button !== 0) return;
    if ((event.target as Element).closest('button')) return;
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };

  const moveDrag = (event: PointerEvent<HTMLElement>) => {
    const start = pointer.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = start.x - event.clientX;
    const dy = Math.abs(start.y - event.clientY);
    if (dx < -8 || dy > Math.abs(dx) * 1.35) {
      setDrag(0);
      return;
    }
    setDrag(swipePreview(dx, event.currentTarget.clientWidth));
  };

  const endDrag = (event: PointerEvent<HTMLElement>) => {
    const start = pointer.current;
    if (!start || start.id !== event.pointerId) return;
    pointer.current = null;
    setDragging(false);
    const distance = start.x - event.clientX;
    if (completesSwipe(distance, event.currentTarget.clientWidth)) {
      onArrive();
    } else {
      setDrag(0);
    }
  };

  const progress = step === 'gate' ? 1 : drag;
  const transitionClass = dragging ? 'is-dragging' : 'is-settling';
  const style: DragVariables = {
    '--street-shift': `${-progress * 17}%`,
    '--street-fade': `${Math.min(1, progress * 2.15)}`,
    '--gate-shift': `${(1 - progress) * 18}%`,
    '--gate-opacity': `${Math.min(1, progress * 2.6)}`,
  };

  return (
    <section
      className={`approach-screen ${transitionClass}`}
      data-step={step}
      style={style}
      aria-label={
        step === 'street'
          ? '王府门前长街。向左拖动画面前往王府大门。'
          : '靖江王府大门。点击开始游览进入桂林地图。'
      }
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onWheel={(event) => {
        if (step === 'street' && event.deltaX > 26 && Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
          onArrive();
        }
      }}
    >
      <figure className="approach-layer street-layer" aria-hidden={step === 'gate'}>
        <img
          src={artworkUrl(ARTWORK.street)}
          alt="王府门前的热闹街市，铺面与货摊沿石板路展开"
          draggable="false"
          fetchPriority="high"
        />
      </figure>
      <figure className="approach-layer gate-layer" aria-hidden={step === 'street'}>
        <img
          src={artworkUrl(ARTWORK.palaceGate)}
          alt="靖江王府大门，朱墙黄瓦，门前石阶开阔"
          draggable="false"
          fetchPriority="high"
        />
      </figure>
      <div className="approach-vignette" aria-hidden="true" />
      <div className="approach-wash" aria-hidden="true" />

      <header className="approach-brand">
        <span className="brand-eyebrow">桂林 · 明代王府</span>
        <h1>靖江王府</h1>
        <p>一街烟火，一府威仪</p>
      </header>

      <aside className="approach-side-note" aria-hidden="true">
        <span>入</span>
        <i />
        <span>画</span>
      </aside>

      {step === 'street' ? (
        <div className="approach-cue-wrap">
          <p className="approach-cue-title">
            向左滑动
            <span>沿门前长街，行至王府</span>
          </p>
          <button
            type="button"
            className="swipe-cue"
            aria-label="向左滑动，前往王府门口"
            onClick={onArrive}
          >
            <span className="swipe-cue-line" aria-hidden="true" />
            <span className="swipe-cue-arrow" aria-hidden="true">
              ←
            </span>
          </button>
          <span className="drag-note">按住画面向左拖动 · 也可按左方向键</span>
        </div>
      ) : (
        <>
          <div className="gate-caption">
            <span>王府正门</span>
            <p>门前风过，山影在墙头之上</p>
            <button type="button" className="back-to-street" onClick={onBackToStreet}>
              回望长街
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <div className="start-wrap">
            <span className="start-kicker">由此展开舆图</span>
            <button type="button" className="start-journey" onClick={onStart}>
              <span className="start-seal" aria-hidden="true">
                游
              </span>
              <span>
                <b>开始游览</b>
                <small>ENTER THE MANSION</small>
              </span>
            </button>
          </div>
        </>
      )}
    </section>
  );
}
