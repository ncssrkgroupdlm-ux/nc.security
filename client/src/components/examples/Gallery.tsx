import Gallery from '../Gallery';
import { ThemeProvider } from '../ThemeProvider';

export default function GalleryExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <Gallery />
    </ThemeProvider>
  );
}