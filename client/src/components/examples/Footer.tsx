import Footer from '../Footer';
import { ThemeProvider } from '../ThemeProvider';

export default function FooterExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <div className="min-h-screen bg-background">
        <div className="flex-1 p-8">
          <h3 className="text-lg font-semibold mb-2">Footer Component</h3>
          <p className="text-muted-foreground mb-4">
            Comprehensive footer with company information, links, and contact details.
          </p>
        </div>
        <Footer />
      </div>
    </ThemeProvider>
  );
}