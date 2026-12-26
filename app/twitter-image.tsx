import OpenGraphImage from './opengraph-image';

// Same picture as the Open Graph image. Config is declared here (not re-exported)
// because Next.js 16 reads these fields statically.
export const alt = '24digital — We build it, host it, and get people talking';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return OpenGraphImage();
}
