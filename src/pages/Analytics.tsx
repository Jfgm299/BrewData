import { BarChart3, PieChart, TrendingUp, Database, Map } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import BeerStylesChart from "@/components/charts/BeerStylesChart";
import AlcoholLevelsPie from "@/components/charts/AlcoholLevelsPie";
import AbvIbuScatterChart from "@/components/charts/AbvIbuScatterPlot";
import BreweryTapsChart from "@/components/charts/BreweryTapsChart";
import BreweryMap from "@/components/charts/BreweryMap";

export default function Analytics() {
  return (
    <Layout>
      <div className="min-h-screen bg-background">

        {/* --- HEADER --- */}
        <section className="bg-secondary py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-secondary-foreground mb-4 opacity-0 animate-fade-up">
              Analytics Dashboard
            </h1>

            <p className="text-secondary-foreground/80 text-lg max-w-2xl opacity-0 animate-fade-up stagger-1">
              Business Intelligence insights from your beer catalog data.
              Real-time geographic and stylistic distribution.
            </p>
          </div>
        </section>

        {/* --- CHARTS GRID --- */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* 1. Beer Styles Distribution */}
              <Card className="bg-card border-border/50 flex flex-col opacity-0 animate-fade-up stagger-1">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-display">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    Beer Styles Distribution
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-1 px-6 pb-6 pt-0">
                  <div className="h-full">
                    <BeerStylesChart />
                  </div>
                </CardContent>
              </Card>

              {/* 2. Alcohol Quantity Distribution */}
              <Card className="bg-card border-border/50 flex flex-col opacity-0 animate-fade-up stagger-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-display">
                    <PieChart className="w-5 h-5 text-primary" />
                    Alcohol Quantity Distribution
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-1 px-6 pb-6 pt-0">
                  <div className="h-full">
                    <AlcoholLevelsPie />
                  </div>
                </CardContent>
              </Card>

              {/* 3. Top Breweries Market Share */}
              <Card className="bg-card border-border/50 flex flex-col opacity-0 animate-fade-up stagger-3">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-display">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Top Breweries Market Share
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-1 px-6 pb-6 pt-0">
                  <div className="h-full">
                    <BreweryTapsChart />
                  </div>
                </CardContent>
              </Card>

              {/* 4. Bitterness vs Alcohol Correlation */}
              <Card className="bg-card border-border/50 flex flex-col opacity-0 animate-fade-up stagger-4 overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-display">
                    <Database className="w-5 h-5 text-primary" />
                    Bitterness vs Alcohol Correlation
                  </CardTitle>
                </CardHeader>

                {/* Key layout notes:
                   1. flex + items-center + justify-center keeps the chart centered.
                   2. p-6 preserves spacing inside the card.
                   3. min-h ensures visual balance with the adjacent card height.
                */}
                <CardContent className="flex-1 flex items-center justify-center p-6 min-h-[500px]">
                  <div className="w-full h-full max-w-[600px] max-h-[400px]">
                    <AbvIbuScatterChart />
                  </div>
                </CardContent>
              </Card>

              {/* 5. U.S. Brewery Map */}
              <Card className="bg-card border-border/50 md:col-span-2 flex flex-col opacity-0 animate-fade-up stagger-5 overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-display">
                    <Map className="w-5 h-5 text-primary" />
                    U.S. Brewery Density Hotspots
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-1 px-6 pb-6 pt-0">
                  <div className="w-full h-full max-w-5xl mx-auto">
                    <BreweryMap />
                  </div>
                </CardContent>
              </Card>

            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}