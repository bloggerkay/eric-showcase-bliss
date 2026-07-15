import { Button } from '@/components/ui/button';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';
import ericPhoto from '@/assets/eric-photo.jpg';
import ResumeDownloadButton from './ResumeDownloadButton';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen relative flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0">
        <img 
          src={heroBg} 
          alt="Hero Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-background/90" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 py-20">
        {/* Profile Image */}
        <div className="mb-8 animate-fade-in">
          <img 
            src={ericPhoto} 
            alt="Eric Owiredu Akumia Lartey - Founder & CEO" 
            className="w-40 h-40 md:w-48 md:h-48 rounded-full mx-auto object-cover border-4 border-primary/30 shadow-2xl shadow-primary/20 transition-all duration-500 hover:scale-105 hover:shadow-3xl hover:shadow-primary/30"
          />
        </div>
        
        <div className="animate-fade-in animation-delay-200">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Eric Owiredu
            </span>
            <br />
            <span className="text-foreground">Akumia Lartey</span>
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto font-medium">
            Founder & CEO | UI/UX Designer | Full-Stack Developer
          </p>
          
          <p className="text-base md:text-lg text-muted-foreground/80 mb-10 max-w-2xl mx-auto">
            Founder of PingedPort, Kayrico Creative Studio & Erkis Prints
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 flex-wrap">
            <Button 
              size="lg"
              className="bg-gradient-primary hover:shadow-glow-primary transition-all duration-300 transform hover:scale-105 px-8 py-3"
              onClick={() => scrollToSection('projects')}
            >
              View My Work
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 px-8 py-3"
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </Button>
            <ResumeDownloadButton 
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 px-8 py-3"
            />
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            <Button
              size="icon"
              variant="ghost"
              className="hover:text-primary hover:bg-primary/10 transition-all duration-300 hover:scale-110"
              onClick={() => window.open('https://github.com/EricKirikou', '_blank')}
            >
              <Github className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="hover:text-primary hover:bg-primary/10 transition-all duration-300 hover:scale-110"
              onClick={() => window.open('https://linkedin.com/in/eric-lartey', '_blank')}
            >
              <Linkedin className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="hover:text-primary hover:bg-primary/10 transition-all duration-300 hover:scale-110"
              onClick={() => window.open('mailto:bloggerkayrico@gmail.com', '_blank')}
            >
              <Mail className="w-5 h-5" />
            </Button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <button
          onClick={() => scrollToSection('about')}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        >
          <ArrowDown className="w-6 h-6 text-primary" />
        </button>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-pulse delay-1000" />
    </section>
  );
};

export default Hero;