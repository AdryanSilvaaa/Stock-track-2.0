import { Link, NavLink, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, User, Layers3 } from "lucide-react";

export default function Header() {
  const location = useLocation();
  const isActive = (to: string) => (location.pathname === to ? "text-primary-foreground/90" : "text-primary-foreground/80 hover:text-primary-foreground");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-primary/20 bg-primary text-primary-foreground/90 shadow">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8 py-3">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary-foreground/15 text-primary-foreground">
            <Layers3 className="h-5 w-5" />
          </span>
          <span className="hidden sm:block">Stock Track</span>
        </Link>
        <div className="mx-4 hidden flex-1 items-center rounded-md px-3 py-2 sm:flex" style={{ backgroundColor: "rgba(197, 177, 177, 0.1)" }}>
          <Search className="mr-2 h-4 w-4 opacity-70" />
          <Input className="h-8 border-0 bg-transparent text-primary-foreground placeholder:text-primary-foreground/70 focus-visible:ring-primary-foreground/40" placeholder="Buscar depósitos, áreas ou estantes..." />
          <Button variant="ghost" size="icon" className="ml-2 h-8 w-8 text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
        <nav className="ml-auto hidden items-center gap-4 sm:flex">
          <NavLink to="/" className={isActive("/")}>Visão Geral</NavLink>
          <NavLink to="/cadastrar-embalagem" className={isActive("/cadastrar-embalagem")}>Cadastrar Embalagem</NavLink>
          <NavLink to="/cadastrar-estrutura" className={isActive("/cadastrar-estrutura")}>Cadastrar Estrutura</NavLink>
          <NavLink to="/visualizacao" className={isActive("/visualizacao")}>Mapa</NavLink>
        </nav>
        <div className="ml-3 flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-9 w-9 text-primary-foreground hover:bg-primary-foreground/10">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
      <div className="block sm:hidden border-t border-primary/20 px-4 pb-3">
        <div className="mt-2 flex items-center gap-2 rounded-md px-3 py-2" style={{ backgroundColor: "rgba(197, 177, 177, 0.1)" }}>
          <Search className="mr-2 h-4 w-4 opacity-70" />
          <Input className="h-8 border-0 bg-transparent text-primary-foreground placeholder:text-primary-foreground/70 focus-visible:ring-primary-foreground/40" placeholder="Buscar depósitos, áreas ou estantes..." />
          <Button variant="ghost" size="icon" className="h-8 w-8 text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
        <nav className="mt-2 flex flex-wrap gap-4 text-sm">
          <NavLink to="/" className={isActive("/")}>Visão Geral</NavLink>
          <NavLink to="/cadastrar-embalagem" className={isActive("/cadastrar-embalagem")}>Cadastrar Embalagem</NavLink>
          <NavLink to="/cadastrar-estrutura" className={isActive("/cadastrar-estrutura")}>Cadastrar Estrutura</NavLink>
          <NavLink to="/visualizacao" className={isActive("/visualizacao")}>Mapa</NavLink>
        </nav>
      </div>
    </header>
  );
}
