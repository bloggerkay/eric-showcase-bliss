import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import GraphicsGallery from '@/components/GraphicsGallery';
import Contact from '@/components/Contact';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <GraphicsGallery />
      <Contact />
      
      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border/50">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">
            © 2024 Eric Owiredu Akumia Lartey. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
