import test from 'node:test';
import assert from 'node:assert/strict';
import { narratorVideos } from '../src/data/videos.js';

test('el bloque Narrador mantiene los cuatro vídeos y el orden de las especificaciones', () => {
  assert.deepEqual(
    narratorVideos.map((video) => video.id),
    ['KJVEUgFO9xE', 'sVSOJhY_ANU', 'U9hJFnf0bxs', 'tcVbC0W7qSY']
  );
});

test('cada vídeo de Narrador incluye título y una miniatura local', () => {
  for (const video of narratorVideos) {
    assert.equal(typeof video.title, 'string');
    assert.ok(video.title.length > 0);
    assert.match(video.thumbnail, /^\/assets\/videos\/[a-z0-9-]+\.jpg$/);
  }
});
