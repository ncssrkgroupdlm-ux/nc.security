import About from '../About';
import { ThemeProvider } from '../ThemeProvider';

export default function AboutExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <About />
    </ThemeProvider>
  );
}