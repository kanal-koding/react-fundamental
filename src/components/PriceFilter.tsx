type Props = {
  min: number; // batas minimum harga
  onChange: (value: number) => void; // callback saat filter berubah
};

export default function PriceFilter({ min, onChange }: Props) {
  return (
    <div className="flex items-center gap-2">
      <span className="badge">Harga ≥</span>
      <input
        type="number"
        value={min}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="input w-32"
      />
    </div>
  );
}

// Input number yang controlled; konversi string → number
