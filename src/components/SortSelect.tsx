export type SortKey = "price-asc" | "price-desc" | "name-asc" | "name-desc";

type Props = {
  value: SortKey;
  onChange: (value: SortKey) => void;
};

export default function SortSelect({ value, onChange }: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as SortKey)}
      className="select"
    >
      <option value="price-asc">Harga Termurah</option>
      <option value="price-desc">Harga Termahal</option>
      <option value="name-asc">Nama A→Z</option>
      <option value="name-desc">Nama Z→A</option>
    </select>
  );
}
