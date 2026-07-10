export const homeData = {
  id: "home",
  title: "Beranda Utama",
  category: "general",
  icon: "home",
  subtitle:
    "Selamat datang di PR-AlgoSys, Platform Pembelajaran Struktur Data & Algoritma Interaktif.",
  variants: [],
  tabs: ["Tentang Aplikasi", "Cara Penggunaan"],
  content: {
    "Tentang Aplikasi": `
            <div class="text-content" style="padding: 20px;">
                <div style="text-align: center; margin-bottom: 32px;">
                    <span class="material-symbols-rounded" style="font-size: 80px; color: var(--primary-indigo); margin-bottom: 16px;">rocket_launch</span>
                    <h2 style="color: var(--text-primary); font-size: 32px; letter-spacing: -0.5px;">Selamat Datang di PR-AlgoSys!</h2>
                </div>
                
                <p style="font-size: 16px; line-height: 1.8; color: var(--text-secondary); text-align: justify;">
                    <b>PR-AlgoSys (Putra Ramadhan Algorithmic System)</b> adalah platform pembelajaran interaktif tingkat lanjut yang dirancang khusus untuk memvisualisasikan kompleksitas arsitektur <i>Computer Science</i> dan Rekayasa Perangkat Lunak. Melalui ekosistem ini, kamu tidak lagi sekadar membaca teori statis dari buku, melainkan dapat berinteraksi langsung mengamati cara kerja mesin di belakang layar. Mulai dari bagaimana <i>Dynamic Array</i> melipatgandakan alokasi memorinya, <i>Hash Table</i> menangani tabrakan data secara matematis, hingga algoritma <i>Graph</i> mencari rute terefisien, semuanya diubah dari konsep abstrak yang kaku menjadi simulasi visual yang hidup, dinamis, dan memanjakan logika komputasi.
                </p>
            </div>
        `,
    "Cara Penggunaan": `
            <div class="text-content" style="padding: 10px 20px;">
                <h3 style="margin-bottom: 24px; color: var(--text-primary); font-size: 22px;">Panduan Navigasi & Eksplorasi Sistem</h3>
                <div style="display: flex; flex-direction: column; gap: 20px;">
                    
                    <div style="background: var(--bg-main); padding: 20px; border-radius: 12px; border: 1px solid var(--border-color); box-shadow: 0 4px 6px rgba(0,0,0,0.02);">
                        <h4 style="color: var(--primary-indigo); margin-bottom: 8px; font-size: 16px; display: flex; align-items: center; gap: 8px;">
                            <span class="material-symbols-rounded" style="font-size: 20px;">account_tree</span>
                            1. Pemilihan Modul Arsitektur
                        </h4>
                        <p style="text-align: justify; line-height: 1.7; color: var(--text-secondary); margin: 0;">
                            Gunakan panel navigasi (Sidebar) di sebelah kiri layar untuk menjelajahi berbagai jenis arsitektur memori. Modul telah dikategorikan secara sistematis menjadi <b>Linear Engine</b> (seperti Array, Stack, Queue) untuk struktur data sekuensial, dan <b>Non-Linear Engine</b> (seperti Tree dan Graph) untuk struktur data hierarkis dan jaringan kompleks.
                        </p>
                    </div>

                    <div style="background: var(--bg-main); padding: 20px; border-radius: 12px; border: 1px solid var(--border-color); box-shadow: 0 4px 6px rgba(0,0,0,0.02);">
                        <h4 style="color: var(--primary-indigo); margin-bottom: 8px; font-size: 16px; display: flex; align-items: center; gap: 8px;">
                            <span class="material-symbols-rounded" style="font-size: 20px;">menu_book</span>
                            2. Pendalaman Teori & Konsep
                        </h4>
                        <p style="text-align: justify; line-height: 1.7; color: var(--text-secondary); margin: 0;">
                            Sebelum mengoperasikan mesin visualisasi, sangat disarankan untuk membaca tab <b>Pengertian</b> dan <b>Konsep</b> pada masing-masing modul. Area ini berfungsi sebagai ensiklopedia mini yang membedah anatomi, sejarah, hingga kelemahan struktural (*trade-off*) dari setiap algoritma sesuai dengan standar akademis ilmu komputer.
                        </p>
                    </div>

                    <div style="background: var(--bg-main); padding: 20px; border-radius: 12px; border: 1px solid var(--border-color); box-shadow: 0 4px 6px rgba(0,0,0,0.02);">
                        <h4 style="color: var(--accent-amber); margin-bottom: 8px; font-size: 16px; display: flex; align-items: center; gap: 8px;">
                            <span class="material-symbols-rounded" style="font-size: 20px;">play_circle</span>
                            3. Eksekusi Mesin Animasi
                        </h4>
                        <p style="text-align: justify; line-height: 1.7; color: var(--text-secondary); margin: 0;">
                            Ini adalah fitur inti dari PR-AlgoSys. Setelah memahami teori, beralihlah ke tab <b>Animasi</b>. Pilih varian algoritma yang spesifik, masukkan parameter data uji coba melalui terminal kontrol, dan jalankan perintahnya. Perhatikan secara saksama bagaimana data bergeser, memori dialokasikan, dan logika berjalan selangkah demi selangkah.
                        </p>
                    </div>

                </div>
            </div>
        `,
  },
};
