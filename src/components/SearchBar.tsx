"use client";

import { Search } from "lucide-react";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  id?: string;
};

export function SearchBar({
  value,
  onChange,
  placeholder = "Buscar equipos, ligas o eventos",
  id = "search",
}: SearchBarProps) {
  return (
    <label
      htmlFor={id}
      className="relative flex min-h-11 w-full items-center"
    >
      <Search
        className="pointer-events-none absolute left-3 h-4 w-4 text-muted"
        aria-hidden
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="min-h-11 w-full rounded-2xl border border-[#2c2c2c] bg-[#171717] py-2.5 pl-10 pr-4 text-sm text-cream outline-none transition duration-200 placeholder:text-muted focus:border-[#4a4a4a]"
      />
    </label>
  );
}
