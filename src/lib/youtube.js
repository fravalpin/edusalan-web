export function createYouTubeEmbedUrl(videoId) {
  if (typeof videoId !== 'string' || !/^[\w-]{11}$/.test(videoId)) {
    throw new TypeError('El identificador de YouTube no válido no puede cargarse.');
  }

  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
}
