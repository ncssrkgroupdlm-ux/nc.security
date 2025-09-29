import { ThemeProvider } from '../ThemeProvider';

export default function ThemeProviderExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <div className="p-4 bg-background text-foreground">
        <h3 className="text-lg font-semibold mb-2">Theme Provider</h3>
        <p className="text-muted-foreground">
          Provides theme context for light/dark mode switching throughout the application.
        </p>
      </div>
    </ThemeProvider>
  );
}