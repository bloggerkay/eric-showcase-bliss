import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Eye, X } from 'lucide-react';

// Import all graphic design images
import hagarsFlyer from '@/assets/graphics/abena_hagar_flyer.png';
import christmasWishes from '@/assets/graphics/atcac_wishes_2.png';
import brandFlyer from '@/assets/graphics/brand_flyer.png';
import crossoverEvent from '@/assets/graphics/crossover.png';
import productLabel from '@/assets/graphics/HAWAberry.png';
import fashionCollection from '@/assets/graphics/petra_we_are_open.png';
import uitsBanner from '@/assets/graphics/uits_banner.jpg';
import sweetlovesKitchen from '@/assets/graphics/sweetloves_kitchen.png';
import vodafoneSim from '@/assets/graphics/vodafone_sim.jpg';
import netflixPromo from '@/assets/graphics/netflix_promotion.jpg';

const GraphicsGallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const graphicWorks = [
    {
      id: 1,
      title: "Hagar's Food Services Flyer",
      image: hagarsFlyer,
      category: "Food Service",
      description: "Modern food service promotional flyer with dynamic layout and appetizing food imagery"
    },
    {
      id: 2,
      title: "ATCAC Christmas Wishes",
      image: christmasWishes,
      category: "Religious",
      description: "Elegant Christmas greeting design for Archbishop Thomas Cranmer Anglican Church"
    },
    {
      id: 3,
      title: "Kayrico Graphics Brand Flyer",
      image: brandFlyer,
      category: "Branding",
      description: "Creative brand showcase flyer highlighting design services and portfolio"
    },
    {
      id: 4,
      title: "31st Watch Night Event",
      image: crossoverEvent,
      category: "Event",
      description: "Church crossover event promotional design with bold typography and visual elements"
    },
    {
      id: 5,
      title: "MMA Zainab Product Label",
      image: productLabel,
      category: "Product Design",
      description: "Professional food product label with appetizing ingredients showcase"
    },
    {
      id: 6,
      title: "Pee's Fashion Collection",
      image: fashionCollection,
      category: "Fashion",
      description: "Stylish fashion collection promotional design with model photography"
    },
    {
      id: 7,
      title: "UITS ICT Center Banner",
      image: uitsBanner,
      category: "Educational",
      description: "Clean and professional banner design for university ICT center"
    },
    {
      id: 8,
      title: "Sweetloves Kitchen Social Media",
      image: sweetlovesKitchen,
      category: "Social Media",
      description: "Vibrant social media design for cooking platform with engaging visuals"
    },
    {
      id: 9,
      title: "KNUST Vodafone SIM Package",
      image: vodafoneSim,
      category: "Telecommunications",
      description: "Student-focused SIM card package design with clear information hierarchy"
    },
    {
      id: 10,
      title: "Netflix Premium Promotion",
      image: netflixPromo,
      category: "Entertainment",
      description: "Eye-catching Netflix promotion design with clear value proposition"
    }
  ];

  const categories = ["All", ...new Set(graphicWorks.map(work => work.category))];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredWorks = activeCategory === "All" 
    ? graphicWorks 
    : graphicWorks.filter(work => work.category === activeCategory);

  return (
    <section id="graphics" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Graphic <span className="bg-gradient-primary bg-clip-text text-transparent">Design</span> Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of creative design solutions across various industries - from food services and fashion 
            to educational institutions and entertainment platforms.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-primary/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredWorks.map((work) => (
            <Card key={work.id} className="group overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Dialog>
                    <DialogTrigger asChild>
                      <button 
                        className="flex items-center space-x-2 bg-primary text-primary-foreground px-4 py-2 rounded-full hover:bg-primary/90 transition-colors"
                        onClick={() => setSelectedImage(work.image)}
                      >
                        <Eye className="w-4 h-4" />
                        <span>View Full Size</span>
                      </button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl w-full p-0 bg-transparent border-none">
                      <div className="relative">
                        <img
                          src={work.image}
                          alt={work.title}
                          className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
                        />
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="secondary" className="text-xs">
                    {work.category}
                  </Badge>
                </div>
                
                <h3 className="text-xl font-bold mb-2 text-foreground">
                  {work.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {work.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GraphicsGallery;