export const arrayData = {
  id: "array",
  title: "Array Engine",
  category: "linear",
  icon: "data_array",
  subtitle:
    "Struktur data sekuensial yang menyimpan elemen berdekatan di dalam memori.",
  variants: ["Array 1 Dimensi", "Array Multidimensi", "Dynamic Array"],
  tabs: ["Pengertian", "Konsep", "Animasi", "Latihan"],
  content: {
    Pengertian: `
            <div class="text-content">
                <h3 style="margin-bottom: 12px; color: var(--text-primary);">Fundamental Array</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;"><b>Array (Larik)</b> adalah struktur data linear paling dasar yang mengumpulkan elemen-elemen dengan tipe data yang sama. Elemen-elemen ini disimpan dalam blok ruang memori yang saling bersebelahan (*contiguous memory locations*). Karena letaknya yang berurutan, sistem komputer dapat menemukan data apa pun secara instan (kompleksitas waktu konstan atau O(1)) hanya dengan menggunakan nomor urut yang disebut <b>Indeks</b> (dimulai dari 0).</p>
                
                <h3 style="margin-bottom: 12px; margin-top: 24px; color: var(--text-primary);">Jenis-Jenis Array Berdasarkan Arsitektur</h3>
                <ul style="margin-bottom: 16px; line-height: 1.7; padding-left: 20px;">
                    <li style="margin-bottom: 8px;"><b>Array 1 Dimensi:</b> Bentuk paling murni dari array. Berupa satu baris lurus memori tunggal. Sangat efisien untuk menyimpan daftar linier seperti daftar nama atau kumpulan nilai sensor.</li>
                    <li style="margin-bottom: 8px;"><b>Array Multidimensi:</b> Array di dalam array (biasanya 2D atau matriks). Digunakan untuk merepresentasikan data spasial, grid, papan permainan (seperti catur), atau piksel gambar. Menggunakan dua indeks, yaitu baris (X) dan kolom (Y).</li>
                    <li style="margin-bottom: 8px;"><b>Dynamic Array:</b> Array cerdas yang bisa mengubah ukurannya sendiri secara otomatis. Array standar bersifat "statis" (ukurannya tidak bisa diubah setelah dibuat). Dynamic Array (seperti <code>ArrayList</code> di Java atau <code>std::vector</code> di C++) mengatasi hal ini dengan teknik realokasi memori di belakang layar.</li>
                </ul>
            </div>
        `,
    Konsep: `
            <div class="text-content">
                <h3 style="margin-bottom: 12px; color: var(--text-primary);">Manajemen Memori & Akses</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;">Array bekerja seperti deretan loker surat yang bersebelahan. Jika kamu tahu alamat loker pertama dan ukuran setiap loker, kamu bisa langsung melompat ke loker nomor 100 tanpa harus mengecek loker 1 sampai 99 secara berurutan. Ini adalah kekuatan utama array: <b>Random Access</b>.</p>
                
                <h3 style="margin-bottom: 12px; margin-top: 24px; color: var(--text-primary);">Kelemahan Struktural (Trade-off)</h3>
                <div style="background: var(--bg-main); padding: 16px; border-radius: 8px; border: 1px solid var(--border-color); margin-bottom: 16px; line-height: 1.7;">
                    <p style="margin-bottom: 8px;">Kekakuan memori array membawa kelemahan fatal:</p>
                    <ul style="padding-left: 20px;">
                        <li><b>Insert & Delete Lambat (O(N)):</b> Jika kamu ingin menyisipkan data baru di indeks ke-0, semua elemen setelahnya harus digeser satu per satu ke kanan. Menghapus data di tengah juga mengharuskan elemen di kanannya bergeser ke kiri untuk menutup celah kekosongan.</li>
                        <li><b>Pemborosan Memori:</b> Mendeklarasikan Array dengan ukuran 1000 tapi hanya dipakai 10 akan membuang memori sistem secara cuma-cuma.</li>
                    </ul>
                </div>

                <h3 style="margin-bottom: 12px; margin-top: 24px; color: var(--text-primary);">Mekanisme "Resizing" pada Dynamic Array</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;">Bagaimana Dynamic Array bisa melebar? Saat array statis yang ada di dalamnya sudah terisi penuh (kapasitas 100%), sistem akan melakukan langkah berat berikut secara otomatis:</p>
                <ol style="margin-bottom: 16px; line-height: 1.7; padding-left: 20px;">
                    <li>Sistem memesan blok memori baru dengan kapasitas <b>2 kali lipat</b> (atau 1.5x) dari array lama.</li>
                    <li>Sistem menyalin semua data dari array lama ke array baru secara berurutan.</li>
                    <li>Sistem menghancurkan array lama (Garbage Collection) dan data baru disisipkan di array yang baru.</li>
                </ol>
            </div>
        `,
    Animasi: "",
    Latihan: `
            <div class="text-content" style="padding: 20px;">
                <h3 style="margin-bottom: 20px; color: var(--primary-indigo);">Eksplorasi Laboratorium Array</h3>
                <p style="margin-bottom: 20px; color: var(--text-secondary); line-height: 1.7;">
                    Uji logika array-mu dengan menyelesaikan misi teknis berikut:
                </p>
                
                <div style="display: grid; gap: 16px;">
                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 1: Efisiensi Akses</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Coba lakukan <i>Set Data</i> pada indeks acak di <i>Array 1 Dimensi</i>. Mengapa operasi ini disebut O(1)? Apakah ada skenario di mana Array bisa menjadi sangat lambat?
                        </p>
                    </div>
                    
                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 2: Analisis Kapasitas</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Gunakan <i>Dynamic Array</i>. Jika sistem memakai strategi <i>doubling capacity</i> (x2) mulai dari kapasitas 2, berapa kali proses <i>resize</i> (copy data) terjadi saat kita memasukkan 10 elemen?
                        </p>
                    </div>

                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 3: Matriks Spasial</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Pada <i>Array Multidimensi</i> (3x4), bagaimana cara menghitung total sel memori yang tersedia secara matematis jika kita hanya tahu jumlah baris dan kolomnya?
                        </p>
                    </div>
                </div>
            </div>
        `,
  },
};
