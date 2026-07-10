export const queueData = {
  id: "queue",
  title: "Queue Engine",
  category: "linear",
  icon: "sort",
  subtitle: "Struktur data linear yang meniru sistem antrean satu arah.",
  variants: ["Linear Queue", "Circular Queue", "Priority Queue"],
  tabs: ["Pengertian", "Konsep", "Animasi", "Latihan"],
  content: {
    Pengertian: `
            <div class="text-content">
                <h3 style="margin-bottom: 12px; color: var(--text-primary);">Prinsip Kerja Antrean</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;"><b>Queue (Antrean)</b> adalah struktur data linear yang bekerja dengan filosofi sebaliknya dari Stack. Akses data diatur menggunakan dua gerbang berbeda: gerbang belakang untuk masuk, gerbang depan untuk keluar. Struktur ini mematuhi hukum <b>FIFO (First In, First Out)</b>, yang memastikan bahwa elemen data yang masuk pertama kali akan diproses dan dikeluarkan pertama kali pula.</p>
                
                <h3 style="margin-bottom: 12px; margin-top: 24px; color: var(--text-primary);">Kategori & Evolusi Antrean</h3>
                <ul style="margin-bottom: 16px; line-height: 1.7; padding-left: 20px;">
                    <li style="margin-bottom: 8px;"><b>Linear Queue:</b> Model dasar antrean lurus. Memiliki kelemahan fatal berupa celah memori kosong di depan yang tidak bisa digunakan kembali jika penunjuk belakang sudah mentok.</li>
                    <li style="margin-bottom: 8px;"><b>Circular Queue:</b> Antrean melingkar cerdas. Mengunci ujung akhir array kembali ke ujung depan menggunakan operasi modulus, sehingga memori yang kosong di depan bisa langsung didaur ulang.</li>
                    <li style="margin-bottom: 8px;"><b>Priority Queue:</b> Antrean khusus di mana urutan keluar data tidak berdasarkan waktu kedatangan, melainkan berdasarkan bobot prioritas kepentingan data tersebut (data darurat langsung melompat ke depan).</li>
                </ul>
            </div>
        `,
    Konsep: `
            <div class="text-content">
                <h3 style="margin-bottom: 12px; color: var(--text-primary);">Mekanisme Pointer: Front & Rear</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;">Manajemen antrean dikendalikan secara presisi oleh dua penunjuk indeks memori:</p>
                <ul style="margin-bottom: 16px; line-height: 1.7; padding-left: 20px;">
                    <li><b>Front (Head):</b> Pointer yang mengunci elemen terdepan antrean. Setiap proses pengambilan data dilakukan di sini.</li>
                    <li><b>Rear (Tail):</b> Pointer yang mengunci elemen paling belakang antrean. Setiap data baru yang datang akan disisipkan di posisi ini.</li>
                </ul>
                
                <h3 style="margin-bottom: 12px; margin-top: 24px; color: var(--text-primary);">Operasi Inti Antrean</h3>
                <div style="background: var(--bg-main); padding: 16px; border-radius: 8px; border: 1px solid var(--border-color); margin-bottom: 16px; line-height: 1.7;">
                    <p style="margin-bottom: 8px;">• <b>Enqueue:</b> Memasukkan data baru ke barisan belakang, disusul bergeraknya pointer <i>Rear</i> maju +1 langkah.</p>
                    <p style="margin-bottom: 0;">• <b>Dequeue:</b> Memproses dan menghapus data dari barisan terdepan, disusul bergeraknya pointer <i>Front</i> maju +1 langkah.</p>
                </div>
            </div>
        `,
    Animasi: "",
    Latihan: `
            <div class="text-content" style="padding: 20px;">
                <h3 style="margin-bottom: 20px; color: var(--primary-indigo);">Eksplorasi Laboratorium Queue</h3>
                <p style="margin-bottom: 20px; color: var(--text-secondary); line-height: 1.7;">
                    Uji logika antreanmu dengan menyelesaikan misi teknis berikut:
                </p>
                
                <div style="display: grid; gap: 16px;">
                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 1: Daur Ulang Memori (Circular)</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Gunakan <i>Circular Queue</i>. Lakukan Enqueue sampai penuh, lalu lakukan Dequeue beberapa kali. Amati bagaimana posisi pointer Rear dan Front yang melompat kembali ke depan (modulus). Mengapa ini lebih efisien daripada <i>Linear Queue</i>?
                        </p>
                    </div>
                    
                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 2: Simulasi Prioritas (Data Darurat)</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Pada <i>Priority Queue</i>, masukkan 3 data reguler (prioritas rendah) diikuti 1 data prioritas tinggi. Apakah data prioritas tersebut langsung melompat ke depan? Apa dampaknya jika ada banyak data dengan prioritas yang sama?
                        </p>
                    </div>

                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 3: Studi Kasus Router Paket Data</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Dalam infrastruktur server, mengapa algoritma <i>Priority Queue</i> menjadi pondasi untuk membedakan paket data <i>Video Streaming</i> dengan <i>Download File</i> biasa agar latensi pengguna tetap rendah?
                        </p>
                    </div>
                </div>
            </div>
        `,
  },
};
