import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARTWORK,
  LOCATIONS,
  MAP_SPOTS,
  getLocation,
  getScene,
} from '../src/content/locations.ts';

test('all artwork keys point to public art paths', () => {
  const paths = Object.values(ARTWORK);
  assert.equal(new Set(paths).size, paths.length);
  for (const item of paths) assert.match(item, /^\/art\/[a-z0-9-]+\.webp$/);
});

test('locations and scenes have stable unique ids', () => {
  const locationIds = LOCATIONS.map((location) => location.id);
  assert.equal(LOCATIONS.length, 5);
  assert.equal(new Set(locationIds).size, locationIds.length);
  assert.ok(!locationIds.includes('inner-gate'));
  for (const location of LOCATIONS) {
    assert.ok(location.name);
    assert.ok(location.chapter);
    assert.ok(location.scenes.length >= 1);
    const sceneIds = location.scenes.map((scene) => scene.id);
    const tabLabels = location.scenes.map((scene) => scene.tabLabel);
    assert.equal(new Set(sceneIds).size, sceneIds.length);
    assert.ok(tabLabels.every(Boolean));
    assert.equal(new Set(tabLabels).size, tabLabels.length);
  }
});

test('palace map spots stay inside the image and resolve to a scene', () => {
  const spotIds = MAP_SPOTS.map((spot) => spot.id);
  assert.equal(MAP_SPOTS.length, 6);
  assert.equal(new Set(spotIds).size, spotIds.length);
  for (const spot of MAP_SPOTS) {
    assert.ok(spot.x >= 0 && spot.x <= 1, `${spot.id} x is outside the image`);
    assert.ok(spot.y >= 0 && spot.y <= 1, `${spot.id} y is outside the image`);
    const location = getLocation(spot.locationId);
    assert.ok(location.scenes[spot.sceneIndex], `${spot.id} points to a missing scene`);
  }
});

test('rear garden uses the replacement pond artwork', () => {
  const rearGarden = getLocation('rear-garden');
  assert.equal(rearGarden.scenes[0].art, ARTWORK.rearGarden);
  assert.match(ARTWORK.rearGarden, /rear-garden\.webp$/);
  assert.equal('innerGate' in ARTWORK, false);
});

test('bedchamber and mountain contain their requested second scenes', () => {
  const bedchamber = getLocation('bedchamber');
  const mountain = getLocation('mountain');
  assert.equal(bedchamber.scenes.length, 2);
  assert.equal(mountain.scenes.length, 2);
  assert.equal(bedchamber.scenes[0].portal?.targetSceneIndex, 1);
  assert.equal(mountain.scenes[0].portal?.targetSceneIndex, 1);
  assert.match(bedchamber.scenes[0].portal?.label ?? '', /进去看看/);
  assert.match(mountain.scenes[0].portal?.label ?? '', /登上山顶/);
  assert.deepEqual(
    bedchamber.scenes.map((scene) => scene.tabLabel),
    ['外景', '内景'],
  );
  assert.deepEqual(
    mountain.scenes.map((scene) => scene.tabLabel),
    ['山道', '登临'],
  );
  assert.equal(getScene(bedchamber, 99).id, bedchamber.scenes[0].id);
});

test('scene portals target existing scenes', () => {
  for (const location of LOCATIONS) {
    location.scenes.forEach((scene) => {
      if (!scene.portal) return;
      assert.ok(
        location.scenes[scene.portal.targetSceneIndex],
        `${location.id}/${scene.id} has a dangling portal`,
      );
      assert.ok(scene.portal.x >= 0 && scene.portal.x <= 1);
      assert.ok(scene.portal.y >= 0 && scene.portal.y <= 1);
    });
  }
});
