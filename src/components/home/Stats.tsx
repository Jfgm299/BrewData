import { Beer, Globe, TrendingUp } from "lucide-react";

const stats = [
  { icon: Beer, value: "2,000+", label: "Beers in Catalog" },
  { icon: Globe, value: "99", label: "Styles" },
  { icon: TrendingUp, value: "Real-time", label: "AWS Analytics" },
];

export function Stats() {
  return (
    <section className="py-16 bg-card wood-texture">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div 
              key={stat.label}
              className={`text-center opacity-0 animate-fade-up stagger-${index + 1}`}
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group">
                <stat.icon className="w-7 h-7 text-primary group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-3xl md:text-4xl font-display font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-muted-foreground font-medium uppercase text-xs tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}