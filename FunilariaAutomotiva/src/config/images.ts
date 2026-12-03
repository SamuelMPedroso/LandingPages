// Photos from Unsplash (free to use under the Unsplash License), served from their CDN.
// To use the shop's own photos, put files in public/images/ and swap the URLs for '/images/<file>'.
function unsplash(id: string, width: number) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${width}`;
}

export const IMAGES = {
  hero: unsplash('1762314908735-6c7fab306f86', 1920),
  about: unsplash('1632605185825-fd583793fa73', 1000),
  ctaBanner: unsplash('1762314907955-b7c1e11a8782', 1920),
  services: {
    funilaria: unsplash('1632605170384-c3f4d89162a3', 640),
    pintura: unsplash('1632605157148-6313421c504b', 640),
    martelinho: unsplash('1632605166776-7128669886e7', 640),
    paraChoques: unsplash('1781627153852-7458476debb3', 640),
    polimento: unsplash('1780558852670-3f49298ecc1f', 640),
    vitrificacao: unsplash('1755279217102-947755911799', 640),
  },
};
