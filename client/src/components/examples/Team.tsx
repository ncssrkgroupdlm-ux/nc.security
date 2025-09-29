import Team from '../Team';
import { ThemeProvider } from '../ThemeProvider';

export default function TeamExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <Team />
    </ThemeProvider>
  );
}