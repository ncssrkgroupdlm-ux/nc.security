import Services from '../Services';
import { ThemeProvider } from '../ThemeProvider';

export default function ServicesExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <Services />
    </ThemeProvider>
  );
}