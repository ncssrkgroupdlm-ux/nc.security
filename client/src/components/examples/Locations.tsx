import Locations from '../Locations';
import { ThemeProvider } from '../ThemeProvider';

export default function LocationsExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <Locations />
    </ThemeProvider>
  );
}