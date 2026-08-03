"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, UserRound } from "lucide-react";
import { SearchBar } from "@/components/SearchBar";
import { useState } from "react";

type HeaderProps = {
  onMenuClick?: () => void;
};

export function Header({ onMenuClick }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const hideAuth =
    pathname.startsWith("/login") || pathname.startsWith("/register");

  return (
    <header
      className="sticky top-0 z-40 border-b border-[#242424] bg-[#111111]/95 backdrop-blur-md"
      style={{ paddingTop: "var(--safe-top)" }}
    >
      <div className="flex min-h-[var(--header-h)] items-center gap-3 px-4 lg:px-6">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2a2a2a] bg-[#171717] text-cream transition duration-200 hover:border-[#3a3a3a] lg:hidden"
          aria-label="Abrir menú"
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link
          href="/"
          className="brand-mark text-xl text-cream transition duration-200 hover:opacity-90 sm:text-2xl"
        >
          ODDSCROWN
        </Link>

        <div className="mx-auto hidden max-w-md flex-1 lg:block">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              router.push(`/search?q=${encodeURIComponent(query.trim())}`);
            }}
          >
            <SearchBar
              id="header-search"
              value={query}
              onChange={setQuery}
              placeholder="Buscar equipos, eventos y ligas"
            />
          </form>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/search"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2a2a2a] bg-[#171717] text-cream transition duration-200 hover:border-[#3a3a3a] lg:hidden"
            aria-label="Buscar"
          >
            <Search className="h-5 w-5" />
          </Link>

          {!hideAuth ? (
            <>
              <Link
                href="/login"
                className="hidden min-h-11 items-center rounded-2xl border border-[#2c2c2c] px-4 text-sm font-medium text-cream transition duration-200 hover:border-[#444] lg:inline-flex"
              >
                Iniciar sesión
              </Link>
              <Link
                href="/register"
                className="hidden min-h-11 items-center rounded-2xl bg-cream px-4 text-sm font-semibold text-carbon transition duration-200 hover:bg-white lg:inline-flex"
              >
                Registrarse
              </Link>
            </>
          ) : null}

          <Link
            href="/account"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2a2a2a] bg-[#171717] text-cream transition duration-200 hover:border-[#3a3a3a]"
            aria-label="Cuenta"
          >
            <UserRound className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
