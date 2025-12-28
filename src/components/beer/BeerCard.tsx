import { Beer, Droplets, Flame } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BeerProps {
  beer: {
  id: number;
  name: string;
  style: string;
  alcohol_percentage: number;
  level_alcohol: string;
  size_liters: number;
  bitterness: number;
  brewery_id: number;
  };
}

export function BeerCard({ beer }: BeerProps) {
  const displayIBU = beer.bitterness === -1 ? "Unknown" : beer.bitterness;
  return (
    <Card className="group bg-card hover:shadow-elevated transition-all duration-300 overflow-hidden border-border/50 hover:border-primary/30">
      {/* Placeholder Image Area */}
      <div className="aspect-square bg-gradient-to-br from-beer-amber/20 via-beer-golden/10 to-beer-dark/20 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Beer className="w-10 h-10 text-primary" />
          </div>
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-wood-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="text-foam font-medium">View Details</span>
        </div>
      </div>

      <CardHeader className="pb-2">
        <Badge variant="secondary" className="w-fit text-xs font-medium">
          {beer.style}
        </Badge>
      </CardHeader>

      <CardContent className="space-y-3">
        <div>
          <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {beer.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-1">
            {beer.brewery_id}
          </p>
        </div>

        <div className="flex items-center gap-4 pt-2 border-t border-border/50">
          <div className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-beer-amber" />
            <span className="text-sm font-medium text-foreground">{beer.alcohol_percentage}%</span>
            <span className="text-xs text-muted-foreground">ABV</span>
          </div>
          {beer.bitterness && (
            <div className="flex items-center gap-1.5">
              <Droplets className="w-4 h-4 text-beer-golden" />
              <span className="text-sm font-medium text-foreground">{displayIBU}</span>
              <span className="text-xs text-muted-foreground">IBU</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
