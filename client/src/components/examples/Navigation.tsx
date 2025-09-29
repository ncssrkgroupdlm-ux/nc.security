import Navigation from '../Navigation';
import { ThemeProvider } from '../ThemeProvider';

export default function NavigationExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-20 p-8">
          <h3 className="text-lg font-semibold mb-2">Navigation Component</h3>
          <p className="text-muted-foreground">
            Responsive navigation with theme toggle and mobile menu support.
          </p>
        </div>
      </div>
    </ThemeProvider>
  );
}