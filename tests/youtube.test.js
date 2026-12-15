import test from 'node:test';
import assert from 'node:assert/strict';
import { createYouTubeEmbedUrl } from '../src/lib/youtube.js';

test('createYouTubeEmbedUrl crea una URL privacy-enhanced con reproducción automática', () => {
  assert.equal(
    createYouTubeEmbedUrl('KJVEUgFO9xE'),
    'https://www.youtube-nocookie.com/embed/KJVEUgFO9xE?autoplay=1&rel=0'
  );
});

test('createYouTubeEmbedUrl rechaza identificadores de YouTube no válidos', () => {
  for (const invalidId of ['', 'abc', 'https://youtu.be/KJVEUgFO9xE', 'KJVEUgFO9xE?si=1', null]) {
    assert.throws(() => createYouTubeEmbedUrl(invalidId), /identificador de YouTube no válido/);
  }
});
