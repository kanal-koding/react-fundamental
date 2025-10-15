import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { PRODUCTS } from "./data/products";
import type { Product } from "./types";
import SearchBar from "./components/SearchBar";
import PriceFilter from "./components/PriceFilter";
import SortSelect from "./components/SortSelect";
import ProductCard from "./components/ProductCard";
import Pagination from "./components/Pagination";
import { useLocalStorage } from "./hooks/useLocalStorage";

// Union lokal untuk sort (cocokkan dengan opsi di <SortSelect/>)
type SortKey = "price-asc" | "price-desc" | "name-asc" | "name-desc";

const PAGE_SIZE = 4;

export default function App() {
  // -------------------- STATE --------------------
  const [query, setQuery] = useState<string>("");
  const [minPrice, setMinPrice] = useState<number>(0);
  const [sortKey, setSortKey] = useState<SortKey>("price-asc");
  const [page, setPage] = useState<number>(1);

  // Favorit persisten
  const [favorites, setFavorites] = useLocalStorage<number[]>("favorites", []);

  // Ref untuk skip effect di render pertama
  const firstRender = useRef<boolean>(true);

  // -------------------- FILTER + SORT --------------------
  const filtered: Product[] = useMemo(() => {
    const q = query.trim().toLowerCase();

    // 1) filter teks + harga
    let result = PRODUCTS.filter((p) => {
      const matchText =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q);
      const matchPrice = p.price >= minPrice;
      return matchText && matchPrice;
    });

    // 2) sort sesuai sortKey
    result = [...result].sort((a, b) => {
      switch (sortKey) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });

    return result;
  }, [query, minPrice, sortKey]);

  // -------------------- PAGINASI --------------------
  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)),
    [filtered.length]
  );

  const pageItems = useMemo(() => {
    const safePage = Math.min(Math.max(page, 1), totalPages);
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page, totalPages]);

  // -------------------- EFFECTS --------------------
  // Reset ke halaman 1 ketika filter berubah
  useEffect(() => {
    setPage(1);
  }, [query, minPrice, sortKey]);

  // Contoh effect yang tidak jalan di render pertama
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    // console.log("Filter changed", { query, minPrice, sortKey });
  }, [query, minPrice, sortKey]);

  // -------------------- CALLBACK --------------------
  const toggleFavorite = useCallback(
    (id: number) => {
      setFavorites((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    },
    [setFavorites]
  );

  // Handler aman untuk SortSelect (tanpa ubah file SortSelect.tsx)
  const handleSortChange = (val: string) => {
    setSortKey(val as SortKey);
  };

  return (
    <main className="max-w-5xl mx-auto p-6 space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Product Explorer</h1>
        <p className="text-sm text-gray-600">
          Cari, filter harga, sortir, dan tandai favorit. (Data dummy)
        </p>
      </header>

      <section className="flex flex-wrap gap-3 items-center">
        <SearchBar query={query} onChange={setQuery} />
        <PriceFilter min={minPrice} onChange={setMinPrice} />
        <SortSelect value={sortKey} onChange={handleSortChange} />
        <button
          onClick={() => {
            setQuery("");
            setMinPrice(0);
            setSortKey("price-asc");
          }}
          className="btn"
        >
          Reset
        </button>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {pageItems.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            isFavorite={favorites.includes(item.id)}
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        ))}
        {/* {pageItems.length === 0 && (
          <div className="p-4 border rounded-xl">
            Tidak ada produk yang cocok.
          </div>
        )} */}
        {pageItems.length === 0 && (
          <div className="surface">Tidak ada produk yang cocok.</div>
        )}
      </section>

      <footer className="flex items-center justify-between">
        <p className="text-sm">
          Total: {filtered.length} item • Favorit: {favorites.length}
        </p>
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </footer>
    </main>
  );
}
