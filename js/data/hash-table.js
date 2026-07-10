export const hashTableData = {
  id: "hash-table",
  title: "Hash Table",
  category: "nonlinear",
  icon: "tag",
  subtitle:
    "Sistem pencarian super cepat (O(1)) menggunakan fungsi pemetaan Key-Value.",
  variants: [
    "Separate Chaining",
    "Linear Probing",
    "Quadratic Probing",
    "Double Hashing",
  ],
  tabs: ["Pengertian", "Konsep", "Animasi", "Latihan"],
  content: {
    Pengertian: `
            <div class="text-content">
                <h3 style="margin-bottom: 12px; color: var(--text-primary);">Filosofi Pemetaan (Hashing)</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;">Bayangkan mencari sebuah buku di perpustakaan raksasa yang tidak beraturan. Jika menggunakan Array, kamu harus mengecek rak satu per satu (sangat lambat). <b>Hash Table</b> menyelesaikan ini dengan keajaiban matematika: kamu memberikan "Judul Buku" (Key), lalu <b>Hash Function</b> memproses teks tersebut dan langsung memberikan "Nomor Rak Spesifik" (Indeks).</p>
                
                <h3 style="margin-bottom: 12px; margin-top: 24px; color: var(--text-primary);">Komponen Utama Hash Table</h3>
                <ul style="margin-bottom: 16px; line-height: 1.7; padding-left: 20px;">
                    <li style="margin-bottom: 8px;"><b>Key (Kunci):</b> Identitas unik yang digunakan untuk mencari data (misal: NIM, Email, Nama Kota).</li>
                    <li style="margin-bottom: 8px;"><b>Hash Function:</b> Mesin algoritma matematika yang meremas/mengkonversi teks Key menjadi sebuah angka integer biasa.</li>
                    <li style="margin-bottom: 8px;"><b>Bucket / Slot:</b> Array di dalam memori komputer tempat data aktual (*Value*) disimpan berdasarkan angka hasil komputasi Hash Function.</li>
                </ul>
                <p style="margin-bottom: 16px; line-height: 1.7;">Hash Table adalah pondasi mutlak untuk teknologi yang menuntut kecepatan baca seketika, seperti <i>Database Indexing</i>, <i>Caching (Redis)</i>, dan <i>Password Verification</i>.</p>
            </div>
        `,
    Konsep: `
            <div class="text-content">
                <h3 style="margin-bottom: 12px; color: var(--text-primary);">Anatomi Tabrakan (Collision)</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;">Karena ruang memori (Bucket) sangat terbatas sementara kemungkinan *Key* tidak terbatas, sebuah fenomena bernama <b>Collision</b> tidak dapat dihindari: Dua *Key* yang sangat berbeda menghasilkan angka indeks yang sama. Untuk mengatasi slot memori yang saling berebut ini, dunia *Computer Science* merumuskan 4 teknik penyelesaian resolusi yang kita jadikan varian di simulator ini.</p>
                
                <h3 style="margin-bottom: 12px; margin-top: 24px; color: var(--text-primary);">1. Separate Chaining (Metode Eksternal)</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;">Daripada berebut masuk ke dalam satu kotak memori tunggal, setiap kotak memori diubah menjadi sebuah <b>Linked List</b> bersarang. Saat terjadi tabrakan di satu indeks, data baru tidak akan menimpa data lama, melainkan disambungkan sebagai rantai (Node baru) menjuntai ke luar tabel utama.</p>

                <h3 style="margin-bottom: 12px; margin-top: 24px; color: var(--text-primary);">Metode Open Addressing (Metode Internal)</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;">Berbeda dengan Chaining, <b>Open Addressing</b> memaksa semua data harus masuk secara pas di dalam batas slot Array (tidak boleh ada list tambahan di luar). Jika slot target penuh, sistem harus berkeliling mencari slot kosong lainnya.</p>
                
                <div style="background: var(--bg-main); padding: 16px; border-radius: 8px; border: 1px solid var(--border-color); margin-bottom: 16px; line-height: 1.7;">
                    <ul style="padding-left: 20px;">
                        <li style="margin-bottom: 12px;"><b>2. Linear Probing:</b> Cara paling primitif. Jika slot indeks ke-[x] penuh, sistem akan mengecek sebelahnya persis di indeks [x+1], lalu [x+2], [x+3], dan seterusnya dengan melompat +1. Kelemahannya memicu <i>Primary Clustering</i> (penumpukan bergerombol di satu area).</li>
                        <li style="margin-bottom: 12px;"><b>3. Quadratic Probing:</b> Alih-alih melompat +1 terus menerus, sistem melompat menggunakan hitungan kuadrat: +1², lalu +2², lalu +3², lalu +4² (lompat sejauh 1, 4, 9, 16 langkah). Ini mengatasi penumpukan gerombolan padat di satu titik.</li>
                        <li><b>4. Double Hashing:</b> Cara paling mutakhir. Jika slot penuh, sistem tidak menebak langkahnya secara berurutan atau kuadrat, melainkan memasukkan *Key* tersebut ke dalam <b>Hash Function Kedua</b> untuk mendapatkan jarak lompatan acak yang spesifik khusus untuk *Key* tersebut. Menyebar data secara paling merata!</li>
                    </ul>
                </div>
            </div>
        `,
    Animasi: "",
    Latihan: `
            <div class="text-content" style="padding: 20px;">
                <h3 style="margin-bottom: 20px; color: var(--primary-indigo);">Eksplorasi Laboratorium Hash Table</h3>
                <p style="margin-bottom: 20px; color: var(--text-secondary); line-height: 1.7;">
                    Uji logika pemetaan data kamu dengan misi berikut:
                </p>
                
                <div style="display: grid; gap: 16px;">
                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 1: Bahaya Linear Probing</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Coba isi tabel dengan varian <i>Linear Probing</i> sampai penuh. Amati bagaimana data cenderung menumpuk di satu area (clustering). Mengapa kondisi ini membuat kompleksitas pencarian jatuh dari O(1) ke O(N)?
                        </p>
                    </div>
                    
                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 2: Double Hashing vs Probing</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Bandingkan <i>Linear Probing</i> dengan <i>Double Hashing</i>. Apa keuntungan menggunakan fungsi Hash kedua saat terjadi tabrakan (Collision) dibandingkan hanya melompat +1 langkah?
                        </p>
                    </div>

                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 3: Resolusi Chaining</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Pada <i>Separate Chaining</i>, apa yang terjadi pada waktu pencarian (search time) jika kita terus memasukkan data yang menghasilkan nilai hash yang sama persis secara terus menerus? Apakah Linked List tersebut akan menjadi *bottleneck*?
                        </p>
                    </div>
                </div>
            </div>
        `,
  },
};
