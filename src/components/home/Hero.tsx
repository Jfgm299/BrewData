import { Link } from "react-router-dom";
import { ArrowRight, Beer, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-bar.jpg";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Craft beer bar atmosphere" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-wood-dark/95 via-wood-dark/80 to-wood-dark/60" />
      </div>

      {/* Content */}
      <div className="container relative mx-auto px-4 py-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 mb-6 opacity-0 animate-fade-up">
            <Database className="w-4 h-4 text-beer-golden" />
            <span className="text-sm text-foam font-medium">Powered by AWS</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foam mb-6 opacity-0 animate-fade-up stagger-1">
            Discover the World of{" "}
            <span className="gradient-text">Craft Beer</span>
          </h1>

          <p className="text-lg md:text-xl text-foam/80 mb-8 leading-relaxed opacity-0 animate-fade-up stagger-2">
            Explore our extensive catalog of craft beers from around the globe. 
            Dive into detailed analytics and discover your next favorite brew.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up stagger-3">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold group">
              <Link to="/catalog">
                <Beer className="w-5 h-5 mr-2" />
                Explore Catalog
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-foam/40 bg-foam/10 text-foam hover:bg-foam/20 hover:text-foam">
              <Link to="/analytics">
                View Analytics
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
