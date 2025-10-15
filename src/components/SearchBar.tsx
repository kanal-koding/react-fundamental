import type { ChangeEvent } from "react";

type Props = {
  query: string; // nilai pencarian saat ini (controlled)
  onChange: (value: string) => void; // callback ketika input berubah
};

export default function SearchBar({ query, onChange }: Props) {
  // Event handler input
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    onChange(e.target.value); // kirim nilai baru ke parent (lifting state)
  }

  return (
    <input
      placeholder="Cari produk…"
      value={query}
      onChange={handleChange}
      className="input max-w-sm"
    />
  );
}

// Props: menjelaskan data masuk & event keluar.

// value={query} + onChange={handleChange}: controlled component — sumber kebenaran ada di state parent.

// handleChange: konversi event ke nilai string, lalu di-lift ke parent via onChange prop.
