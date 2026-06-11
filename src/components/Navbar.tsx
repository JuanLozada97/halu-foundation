import { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo-navbar.png";

const navLinks = [
  { label: "Inicio", href: "/#inicio" },
  {
    label: "¿Quiénes somos?",
    dropdown: [
      { label: "Sueños y Aspiraciones", href: "/historia" },
      { label: "Misión y Visión", href: "/mision-vision" },
      { label: "Nuestros Valores", href: "/nuestros-valores" },
      { label: "Nuestro Equipo", href: "/nuestro-equipo" },
    ],
  },
  { label: "Nuestras Acciones", href: "/nuestras-acciones" },
  { label: "Transparencia", href: "/transparencia" },
  { label: "Contacto", href: "/contacto" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border shadow-sm">
      <div className="container flex h-24 items-center justify-between">
        <a href="/#inicio" className="flex items-center">
          <img src={logo} alt="Fundación Halü Bienestar Humano" className="h-20 w-auto" />
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((l) =>
            "dropdown" in l ? (
              <li key={l.label} ref={dropdownRef} className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  {l.label}
                  <ChevronDown size={14} className={`transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
                </button>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-44 bg-card border border-border rounded-lg shadow-lg py-1 z-50">
                    {l.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        to={sub.href}
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-foreground hover:bg-primary/5 hover:text-primary transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ) : (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  {l.label}
                </a>
              </li>
            )
          )}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border bg-background pb-4">
          <ul className="flex flex-col items-center gap-4 pt-4">
            {navLinks.map((l) =>
              "dropdown" in l ? (
                <li key={l.label} className="flex flex-col items-center gap-2">
                  <span className="text-base font-medium text-muted-foreground">{l.label}</span>
                  {l.dropdown.map((sub) => (
                    <Link
                      key={sub.href}
                      to={sub.href}
                      onClick={() => setOpen(false)}
                      className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </li>
              ) : (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-base font-medium text-foreground hover:text-primary transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
