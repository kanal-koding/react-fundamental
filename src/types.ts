// menyimpan tipe/kontrak data agar konsisten antar file
// export type Product = { ... }: mendefinisikan tipe Product untuk membantu editor memberi autocompletion & mencegah salah field.
export type Product = {
  id: number; // ID unik produk
  name: string; // Nama produk
  brand: string; // Merek produk
  category: string; // Kategori produk
  price: number; // Harga produk dalam rupiah
  stock: number; // Jumlah stok produk
  image: string; // URL gambar produk
};
