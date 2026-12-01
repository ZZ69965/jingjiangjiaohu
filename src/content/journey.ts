import { getLocation, type LocationId } from './locations.ts';

export type Screen = 'approach' | 'guilin-map' | 'palace-map' | 'location';
export type ApproachStep = 'street' | 'gate';

export type JourneyState = {
  screen: Screen;
  approachStep: ApproachStep;
  locationId: LocationId | null;
  sceneIndex: number;
};

export type JourneyAction =
  | { type: 'COMPLETE_SWIPE' }
  | { type: 'BACK_TO_STREET' }
  | { type: 'START_TOUR' }
  | { type: 'RETURN_TO_GATE' }
  | { type: 'OPEN_PALACE_MAP' }
  | { type: 'RETURN_TO_GUILIN' }
  | { type: 'VISIT_LOCATION'; locationId: LocationId; sceneIndex?: number }
  | { type: 'NEXT_SCENE' }
  | { type: 'PREVIOUS_SCENE' }
  | { type: 'LEAVE_LOCATION' };

export const INITIAL_JOURNEY: JourneyState = {
  screen: 'approach',
  approachStep: 'street',
  locationId: null,
  sceneIndex: 0,
};

export function journeyReducer(state: JourneyState, action: JourneyAction): JourneyState {
  switch (action.type) {
    case 'COMPLETE_SWIPE':
      if (state.screen !== 'approach' || state.approachStep !== 'street') return state;
      return { ...state, approachStep: 'gate' };
    case 'BACK_TO_STREET':
      if (state.screen !== 'approach' || state.approachStep !== 'gate') return state;
      return { ...state, approachStep: 'street' };
    case 'START_TOUR':
      if (state.screen !== 'approach' || state.approachStep !== 'gate') return state;
      return { ...state, screen: 'guilin-map' };
    case 'RETURN_TO_GATE':
      if (state.screen !== 'guilin-map') return state;
      return { ...state, screen: 'approach', approachStep: 'gate' };
    case 'OPEN_PALACE_MAP':
      if (state.screen !== 'guilin-map') return state;
      return { ...state, screen: 'palace-map' };
    case 'RETURN_TO_GUILIN':
      if (state.screen !== 'palace-map') return state;
      return { ...state, screen: 'guilin-map' };
    case 'VISIT_LOCATION': {
      if (state.screen !== 'palace-map') return state;
      const location = getLocation(action.locationId);
      const requested = action.sceneIndex ?? 0;
      const sceneIndex = Math.max(0, Math.min(requested, location.scenes.length - 1));
      return {
        ...state,
        screen: 'location',
        locationId: action.locationId,
        sceneIndex,
      };
    }
    case 'NEXT_SCENE': {
      if (state.screen !== 'location' || !state.locationId) return state;
      const location = getLocation(state.locationId);
      const sceneIndex = Math.min(state.sceneIndex + 1, location.scenes.length - 1);
      return sceneIndex === state.sceneIndex ? state : { ...state, sceneIndex };
    }
    case 'PREVIOUS_SCENE': {
      if (state.screen !== 'location') return state;
      return state.sceneIndex === 0 ? state : { ...state, sceneIndex: state.sceneIndex - 1 };
    }
    case 'LEAVE_LOCATION':
      if (state.screen !== 'location') return state;
      return {
        ...state,
        screen: 'palace-map',
        locationId: null,
        sceneIndex: 0,
      };
    default:
      return state;
  }
}
