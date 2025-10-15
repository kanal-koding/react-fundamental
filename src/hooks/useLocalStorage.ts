import { useEffect, useState } from "react";

// Hook generik untuk menyimpan state ke localStorage
export function useLocalStorage<T>(key: string, initialValue: T) {
  // 1) Inisialisasi state dengan fungsi agar hanya dieksekusi sekali (lazy init)
  const [value, setValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue; // fallback jika JSON parse gagal
    }
  });
  // 2) Sinkronkan ke localStorage setiap kali value berubah
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // abaikan error quota/serialize
    }
  }, [key, value]);

  return [value, setValue] as const; // tuple readonly [value, setValue]
}

// Penjelasan baris:

// useState<T>(() => {...}): lazy initializer membaca nilai awal dari localStorage hanya saat mount pertama.

// useEffect(...,[key,value]): setiap value berubah, simpan ke localStorage dalam bentuk string JSON.

// as const: membuat tuple tipe [T, Dispatch] tetap sehingga destruktur aman.

// Konsep: state + efek sinkronisasi ke penyimpanan browser.
