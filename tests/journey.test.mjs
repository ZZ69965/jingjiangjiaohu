import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_JOURNEY,
  journeyReducer,
} from '../src/content/journey.ts';

test('main journey reaches the palace map through the requested path', () => {
  let state = INITIAL_JOURNEY;
  state = journeyReducer(state, { type: 'COMPLETE_SWIPE' });
  assert.equal(state.approachStep, 'gate');
  state = journeyReducer(state, { type: 'START_TOUR' });
  assert.equal(state.screen, 'guilin-map');
  state = journeyReducer(state, { type: 'OPEN_PALACE_MAP' });
  assert.equal(state.screen, 'palace-map');
  state = journeyReducer(state, {
    type: 'VISIT_LOCATION',
    locationId: 'bedchamber',
  });
  assert.equal(state.screen, 'location');
  assert.equal(state.locationId, 'bedchamber');
  assert.equal(state.sceneIndex, 0);
});

test('a map spot can open a specific second scene', () => {
  const palace = journeyReducer(INITIAL_JOURNEY, { type: 'COMPLETE_SWIPE' });
  const guilin = journeyReducer(palace, { type: 'START_TOUR' });
  const map = journeyReducer(guilin, { type: 'OPEN_PALACE_MAP' });
  const result = journeyReducer(map, {
    type: 'VISIT_LOCATION',
    locationId: 'mountain',
    sceneIndex: 1,
  });
  assert.equal(result.screen, 'location');
  assert.equal(result.sceneIndex, 1);
});

test('scene navigation is clamped to existing scenes', () => {
  const mapState = {
    ...INITIAL_JOURNEY,
    screen: 'palace-map',
  };
  const visited = journeyReducer(mapState, {
    type: 'VISIT_LOCATION',
    locationId: 'mountain',
  });
  const next = journeyReducer(visited, { type: 'NEXT_SCENE' });
  assert.equal(next.sceneIndex, 1);
  assert.equal(journeyReducer(next, { type: 'NEXT_SCENE' }), next);
  const previous = journeyReducer(next, { type: 'PREVIOUS_SCENE' });
  assert.equal(previous.sceneIndex, 0);
  assert.equal(journeyReducer(previous, { type: 'PREVIOUS_SCENE' }), previous);
});

test('leaving a location returns to the palace map without a stale id', () => {
  const mapState = { ...INITIAL_JOURNEY, screen: 'palace-map' };
  const visited = journeyReducer(mapState, {
    type: 'VISIT_LOCATION',
    locationId: 'rear-garden',
  });
  const left = journeyReducer(visited, { type: 'LEAVE_LOCATION' });
  assert.deepEqual(left, {
    ...INITIAL_JOURNEY,
    screen: 'palace-map',
  });
});

test('invalid transitions are idempotent', () => {
  assert.equal(journeyReducer(INITIAL_JOURNEY, { type: 'START_TOUR' }), INITIAL_JOURNEY);
  const palaceMap = { ...INITIAL_JOURNEY, screen: 'palace-map' };
  assert.equal(journeyReducer(palaceMap, { type: 'OPEN_PALACE_MAP' }), palaceMap);
});
