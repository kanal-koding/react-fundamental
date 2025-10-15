import type { Product } from "../types";

type Props = {
  item: Product; // data produk
  isFavorite: boolean; // status favorit untuk ikon
  // Komponen presentational. Semua interaksi di‑lift ke parent via onToggleFavorite.
  onToggleFavorite: () => void; // toggle favorit
};

export default function ProductCard({
  item,
  isFavorite,
  onToggleFavorite,
}: Props) {
  return (
    <div className="card space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{item.name}</h3>
        <button onClick={onToggleFavorite} className="btn">
          {isFavorite ? "★ Favorit" : "☆ Favorit"}
        </button>
      </div>
      <p className="muted">{item.brand}</p>
      <p className="text-lg font-bold">
        Rp {item.price.toLocaleString("id-ID")}
      </p>
      <p className="muted">Stok: {item.stock}</p>
    </div>
  );
}
