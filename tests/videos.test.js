import test from 'node:test';
import assert from 'node:assert/strict';
import { narratorVideos, documentaryVideos, televisionVideos, editingVideos } from '../src/data/videos.js';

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

test('Documentales conserva los nueve vídeos en el orden de las especificaciones', () => {
  assert.deepEqual(
    documentaryVideos.map((video) => video.id),
    ['sqOMNdTK7r8', 'jZlld_xm5bA', 'mEELgB_fnd8', 'r8pNWnGROxM', 'fMbdwdguE34', 'f4lptyscDq0', '1XBYp4k3R6E', 'vrAsDH6X608', 'DsbAzj3G0Ys']
  );
});

test('Televisión conserva los cuatro vídeos en el orden de las especificaciones', () => {
  assert.deepEqual(
    televisionVideos.map((video) => video.id),
    ['R_SOBDIa-HA', 'lleXQoiqs_M', 'KLObRgHv-NI', 'Fb0DNyiNEdM']
  );
});

test('cada vídeo de Televisión incluye título y una miniatura local', () => {
  for (const video of televisionVideos) {
    assert.equal(typeof video.title, 'string');
    assert.ok(video.title.length > 0);
    assert.match(video.thumbnail, /^\/assets\/videos\/[a-z0-9-]+\.jpg$/);
  }
});

test('Edición y locución conserva los cinco vídeos en el orden de las especificaciones', () => {
  assert.deepEqual(
    editingVideos.map((video) => video.id),
    ['z6RrnFD5hZQ', 'bRoZ8LKEuBQ', 'gNh3n4PqdVA', 'N9ebVML5MQg', 'js8Rw6tTYbc']
  );
});

test('cada vídeo de Edición y locución incluye título y una miniatura local', () => {
  for (const video of editingVideos) {
    assert.equal(typeof video.title, 'string');
    assert.ok(video.title.length > 0);
    assert.match(video.thumbnail, /^\/assets\/videos\/[a-z0-9-]+\.jpg$/);
  }
});
