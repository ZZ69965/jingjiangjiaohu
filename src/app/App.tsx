import { useEffect, useReducer } from 'react';
import ApproachScene from './ApproachScene';
import GuilinMapScene from './GuilinMapScene';
import LocationScene from './LocationScene';
import PalaceMapScene from './PalaceMapScene';
import { getLocation } from '../content/locations';
import { INITIAL_JOURNEY, journeyReducer } from '../content/journey';

export default function App() {
  const [journey, dispatch] = useReducer(journeyReducer, INITIAL_JOURNEY);
  const location = journey.locationId ? getLocation(journey.locationId) : null;

  useEffect(() => {
    const titles: Record<typeof journey.screen, string> = {
      approach: '靖江王府 · 入画游览',
      'guilin-map': '桂林舆图 · 靖江王府',
      'palace-map': '王府纵览 · 靖江王府',
      location: location ? `${location.name} · 靖江王府` : '靖江王府 · 入画游览',
    };
    document.title = titles[journey.screen];
  }, [journey.screen, location]);

  return (
    <div className="app-shell" data-screen={journey.screen}>
      {journey.screen === 'approach' ? (
        <ApproachScene
          step={journey.approachStep}
          onArrive={() => dispatch({ type: 'COMPLETE_SWIPE' })}
          onBackToStreet={() => dispatch({ type: 'BACK_TO_STREET' })}
          onStart={() => dispatch({ type: 'START_TOUR' })}
        />
      ) : null}

      {journey.screen === 'guilin-map' ? (
        <GuilinMapScene
          onBack={() => dispatch({ type: 'RETURN_TO_GATE' })}
          onOpenPalace={() => dispatch({ type: 'OPEN_PALACE_MAP' })}
        />
      ) : null}

      {journey.screen === 'palace-map' ? (
        <PalaceMapScene
          onBack={() => dispatch({ type: 'RETURN_TO_GUILIN' })}
          onVisit={(locationId, sceneIndex) =>
            dispatch({ type: 'VISIT_LOCATION', locationId, sceneIndex })
          }
        />
      ) : null}

      {journey.screen === 'location' && location ? (
        <LocationScene
          key={`${location.id}-${journey.sceneIndex}`}
          location={location}
          sceneIndex={journey.sceneIndex}
          onLeave={() => dispatch({ type: 'LEAVE_LOCATION' })}
          onNextScene={() => dispatch({ type: 'NEXT_SCENE' })}
          onPreviousScene={() => dispatch({ type: 'PREVIOUS_SCENE' })}
        />
      ) : null}

      <div className="grain-overlay" aria-hidden="true" />
      <p className="sr-only" aria-live="polite">
        {journey.screen === 'location' && location
          ? `进入${location.name}，第${journey.sceneIndex + 1}景`
          : ''}
      </p>
    </div>
  );
}
