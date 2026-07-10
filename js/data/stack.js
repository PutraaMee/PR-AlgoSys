export const stackData = {
  id: "stack",
  title: "Stack Engine",
  category: "linear",
  icon: "layers",
  subtitle:
    "Struktur data linear yang menerapkan prinsip tumpukan satu arah (LIFO).",
  variants: [
    "Array-Based Stack",
    "Dynamic Stack",
    "Double-Ended Stack",
    "Circular Stack",
    "Undo-Redo Stack",
  ],
  tabs: ["Pengertian", "Konsep", "Animasi", "Latihan"], // Menambahkan tab Latihan
  content: {
    Pengertian: `
            <div class="text-content" style="padding: 10px 20px;">
                <h3 style="color: var(--primary-indigo); margin-bottom: 16px;">Apa itu Stack?</h3>
                <p style="font-size: 16px; line-height: 1.8; color: var(--text-secondary); text-align: justify; margin-bottom: 16px;">
                    <b>Stack (Tumpukan)</b> adalah struktur data linear yang mengikuti prinsip <b>LIFO (Last In, First Out)</b>. Piring terakhir yang ditaruh di atas tumpukan adalah piring pertama yang akan diambil. Dalam komputasi, Stack digunakan untuk menyimpan data sementara, membalikkan urutan, dan melacak status sistem (seperti riwayat fungsi Undo pada teks editor).
                </p>
                <div style="background: var(--bg-main); padding: 16px; border-radius: 8px; border: 1px solid var(--border-color); margin-top: 20px;">
                    <b style="color: var(--text-primary);">Operasi Dasar:</b>
                    <ul style="margin-top: 8px; margin-bottom: 0; padding-left: 20px; line-height: 1.6; color: var(--text-secondary);">
                        <li><b>Push:</b> Menambahkan elemen baru ke puncak (Top) tumpukan.</li>
                        <li><b>Pop:</b> Menghapus dan mengambil elemen teratas dari tumpukan.</li>
                        <li><b>Peek / Top:</b> Melihat nilai elemen teratas tanpa menghapusnya.</li>
                    </ul>
                </div>
            </div>
        `,
    Konsep: `
            <div class="text-content" style="padding: 10px 20px;">
                <h3 style="color: var(--primary-indigo); margin-bottom: 16px;">Kompleksitas & Batasan (Trade-off)</h3>
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
                    <tr style="background: var(--bg-main); border-bottom: 2px solid var(--border-color);">
                        <th style="padding: 12px; text-align: left; color: var(--text-primary);">Operasi</th>
                        <th style="padding: 12px; text-align: left; color: var(--text-primary);">Waktu (Time Complexity)</th>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--bg-main);">
                        <td style="padding: 12px; color: var(--text-secondary);">Push (Tambah Data)</td>
                        <td style="padding: 12px; color: var(--text-secondary);"><b>O(1)</b> - Sangat Cepat</td>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--bg-main);">
                        <td style="padding: 12px; color: var(--text-secondary);">Pop (Ambil Data)</td>
                        <td style="padding: 12px; color: var(--text-secondary);"><b>O(1)</b> - Sangat Cepat</td>
                    </tr>
                    <tr>
                        <td style="padding: 12px; color: var(--text-secondary);">Search (Cari Data)</td>
                        <td style="padding: 12px; color: var(--text-secondary);"><b>O(n)</b> - Lambat, harus membongkar tumpukan</td>
                    </tr>
                </table>
                <h3 style="color: var(--accent-amber); margin-bottom: 12px; font-size: 18px;">Varian Tingkat Lanjut</h3>
                <ul style="line-height: 1.8; color: var(--text-secondary); padding-left: 20px;">
                    <li><b>Dynamic Stack:</b> Kapasitas yang melipat ganda otomatis.</li>
                    <li><b>Double-Ended Stack:</b> Operasi dua arah (Top & Bottom).</li>
                    <li><b>Undo-Redo Stack:</b> Simulasi manajemen riwayat aksi pengguna.</li>
                </ul>
            </div>
        `,
    Latihan: `
            <div class="text-content" style="padding: 20px;">
                <h3 style="margin-bottom: 20px; color: var(--primary-indigo);">Eksplorasi Laboratorium Stack</h3>
                <p style="margin-bottom: 20px; color: var(--text-secondary); line-height: 1.7;">
                    Uji pemahaman logikamu dengan menyelesaikan tantangan teknis berikut menggunakan mesin animasi Stack:
                </p>
                
                <div style="display: grid; gap: 16px;">
                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 1: Analisis Stack Overflow</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Pilih <i>Array-Based Stack</i>. Lakukan operasi <b>Push</b> secara beruntun sampai sistem mengeluarkan notifikasi batas kapasitas. Jelaskan, mengapa alokasi memori statis seperti array berbahaya jika tidak diatur limitasinya dalam sistem nyata?
                        </p>
                    </div>
                    
                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 2: Mekanisme Dynamic Resizing</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Gunakan <i>Dynamic Stack</i>. Amati perubahan angka kapasitas saat kamu menambah data melebihi batas awal. Mengapa strategi <i>doubling capacity</i> (x2) dianggap lebih efisien daripada menambah kapasitas hanya +1 per sekali *resize*?
                        </p>
                    </div>

                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 3: Logika Undo-Redo (State Integrity)</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Pada <i>Undo-Redo Stack</i>, simulasikan alur kerja fitur "Back" pada browser. Apa yang terjadi pada data di tumpukan <b>Redo</b> ketika pengguna melakukan aksi baru di tengah-tengah riwayat navigasi? Apakah data Redo tersebut harus dihapus? Berikan argumentasimu.
                        </p>
                    </div>
                </div>
            </div>
        `,
  },
};
