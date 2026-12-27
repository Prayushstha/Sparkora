import { Menu, Moon, Search, Sparkles, Sun, UserRound, X } from "lucide-react";
import { useState, type Dispatch, type SetStateAction } from "react";

interface NavbarProps {
  theme: boolean;
  setTheme: Dispatch<SetStateAction<boolean>>;
}

export function SiteHeader({ theme, setTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const ThemeIcon = theme ? Sun : Moon;
  const MenuIcon = menuOpen ? X : Menu;

  return (
    <header
      className={`m-2 rounded-2xl text-white shadow-md sm:m-4 ${
        theme ? "bg-stone-900" : "bg-amber-900"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2 p-3 sm:gap-4 lg:flex-nowrap lg:gap-2 lg:py-4 xl:gap-4">
        <div className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <Sparkles className="text-amber-300" aria-hidden="true" />
          Sparkora
        </div>

        <nav
          id="main-nav"
          aria-label="Main"
          className={`${menuOpen ? "flex" : "hidden"} order-2 w-full flex-col gap-1 border-t border-white/20 pt-2 text-left text-sm font-medium sm:flex-row sm:justify-center lg:order-none lg:flex lg:w-auto lg:flex-1 lg:border-0 lg:pt-0 xl:gap-3`}
        >
          <a
            href="/"
            aria-current="page"
            className="rounded-lg bg-amber-100 px-2 py-2 xl:px-3 text-amber-950"
          >
            Home
          </a>
          {["About us", "Products", "FAQs", "Contact Us"].map((label) => (
            <span key={label} className="whitespace-nowrap px-2 py-2 xl:px-3">
              {label}
            </span>
          ))}
        </nav>

        <label className="order-1 flex h-10 w-full items-center gap-2 rounded-full bg-white px-4 text-stone-600 focus-within:ring-2 focus-within:ring-amber-300 sm:order-none sm:ml-auto sm:w-52 lg:ml-0 lg:w-44 xl:w-56">
          <Search size={18} className="shrink-0" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search"
            placeholder="Search..."
            className="min-w-0 flex-1 text-base text-stone-900 outline-none placeholder:text-stone-500 sm:text-sm"
          />
        </label>

        <div className="ml-auto flex items-center gap-1 sm:ml-0 sm:gap-2">
          <button
            type="button"
            aria-label={theme ? "Use light theme" : "Use dark theme"}
            className="grid size-10 cursor-pointer place-items-center rounded-full transition-colors hover:bg-white/15"
            onClick={() => setTheme(!theme)}
          >
            <ThemeIcon size={21} />
          </button>
          <span className="grid size-10 place-items-center rounded-full bg-white/15">
            <UserRound size={21} aria-label="Profile" />
          </span>
          <button
            type="button"
            aria-controls="main-nav"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-white/15 lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <MenuIcon size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
