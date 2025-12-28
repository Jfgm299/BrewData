import { useState, useEffect } from "react";
import axios from "axios";
import { Search, Filter, SlidersHorizontal, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { BeerCard } from "@/components/beer/BeerCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Catalog() {
  const [beers, setBeers] = useState<any[]>([]); 
  const [loading, setLoading] = useState(true);
  
  // --- ESTADOS DE DATOS Y FILTROS ---
  const [availableStyles, setAvailableStyles] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("all_styles");
  
  // --- ESTADOS DE CONTEO ---
  const [page, setPage] = useState(1);
  const [totalBeers, setTotalBeers] = useState(0); // Este será el dinámico (filtrado)
  const [globalTotal, setGlobalTotal] = useState(0); // Este será el absoluto (2,410)
  const limit = 20;

  const API_BASE_URL = import.meta.env.VITE_API_URL;

  // 1. Cargar estilos al inicio
  useEffect(() => {
    const fetchStyles = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/beers/styles`);
        setAvailableStyles(response.data);
      } catch (error) {
        console.error("Error fetching styles:", error);
      }
    };
    fetchStyles();
  }, []);

  // 2. Cargar cervezas (con Debounce para la búsqueda)
  useEffect(() => {
    const fetchBeers = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`${API_BASE_URL}/beers`, {
          params: {
            page: page,
            limit: limit,
            search: searchQuery || undefined,
            style: selectedStyle !== "all_styles" ? selectedStyle : undefined
          }
        });

        setBeers(response.data.data);
        setTotalBeers(response.data.total);
        
        // Si es la primera carga (sin filtros), guardamos el total global
        if (!searchQuery && selectedStyle === "all_styles" && globalTotal === 0) {
          setGlobalTotal(response.data.total);
        }

        setLoading(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchBeers();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [page, searchQuery, selectedStyle]);

  // Handlers
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setPage(1); 
  };

  const handleStyleChange = (value: string) => {
    setSelectedStyle(value);
    setPage(1);
  };

  const totalPages = Math.ceil(totalBeers / limit);

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <section className="bg-secondary py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-secondary-foreground mb-4">
              Beer Catalog
            </h1>
            <p className="text-secondary-foreground/80 text-lg max-w-2xl">
              Explore our real database extracted from AWS S3.
            </p>
          </div>
        </section>

        {/* Bar de Filtros */}
        <section className="py-8 border-b border-border bg-card sticky top-0 z-10 shadow-sm">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                <div className="relative flex-1 sm:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Search by name..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="pl-10 bg-background border-border"
                  />
                </div>

                <Select value={selectedStyle} onValueChange={handleStyleChange}>
                  <SelectTrigger className="w-full sm:w-64 bg-background border-border">
                    <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
                    <SelectValue placeholder="Filter by real style" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all_styles">All Styles</SelectItem>
                    {availableStyles.map((style) => (
                      <SelectItem key={style} value={style}>
                        {style}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* CONTADOR SUPERIOR (AHORA DINÁMICO) */}
              <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium">
                <SlidersHorizontal className="w-4 h-4" />
                <span>{totalBeers.toLocaleString()} Matches found</span>
              </div>
            </div>
          </div>
        </section>

        {/* Grid de Cervezas */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
                <p className="text-muted-foreground font-medium">Updating results from S3...</p>
              </div>
            ) : beers.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {beers.map((beer, index) => (
                    <div key={beer.id} className="opacity-0 animate-scale-in" style={{ animationDelay: `${index * 0.02}s` }}>
                      <BeerCard beer={beer} />
                    </div>
                  ))}
                </div>

                {/* PAGINACIÓN CORREGIDA */}
                <div className="flex flex-col items-center gap-4 mt-16 pt-8 border-t border-border/50">
                  <div className="flex items-center gap-4">
                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={() => setPage(p => Math.max(1, p - 1))} 
                      disabled={page === 1}
                      className="hover:border-beer-amber hover:text-beer-amber"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </Button>
                    
                    <span className="text-sm font-medium">
                      Page <span className="text-beer-amber font-bold text-lg mx-1">{page}</span> of {totalPages || 1}
                    </span>

                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={() => setPage(p => Math.min(totalPages, p + 1))} 
                      disabled={page === totalPages || totalPages === 0}
                      className="hover:border-beer-amber hover:text-beer-amber"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                  </div>
                  
                  {/* TOTAL GLOBAL ABAJO */}
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">
                    Total Global Database: <span className="text-foreground">{globalTotal.toLocaleString()}</span> beers
                  </p>
                </div>
              </>
            ) : (
              <div className="text-center py-20">
                <h3 className="text-xl font-semibold mb-2">No beers found</h3>
                <p className="text-muted-foreground">Try a different search or style.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
}