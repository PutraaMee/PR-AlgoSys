export const complianceData = {
  id: "compliance",
  title: "Compliance & Specs",
  category: "general",
  icon: "badge",
  subtitle:
    "Deklarasi spesifikasi sistem, kepatuhan algoritma, lisensi, dan integritas pengembang.",
  variants: [],
  tabs: ["Spesifikasi Sistem", "Kepatuhan Algoritma", "Lisensi & Etika"],
  content: {
    "Spesifikasi Sistem": `
            <div class="text-content" style="padding: 10px 20px;">
                <h3 style="color: var(--primary-indigo); margin-bottom: 16px;">Arsitektur Perangkat Lunak</h3>
                <ul style="line-height: 1.8; color: var(--text-secondary); margin-bottom: 24px; padding-left: 20px;">
                    <li><b>Teknologi Inti:</b> Vanilla JavaScript (ES6+), HTML5 Semantic, CSS3 Custom Properties.</li>
                    <li><b>Paradigma:</b> Modular Component-Based Architecture (tanpa framework eksternal seperti React/Vue).</li>
                    <li><b>Manajemen State:</b> Tersentralisasi melalui pattern Singleton di dalam Core Animator Engine.</li>
                    <li><b>Metode Rendering:</b> Dynamic DOM Injection (Virtual-DOM like) untuk performa animasi yang ringan.</li>
                </ul>
                
                <h3 style="color: var(--primary-indigo); margin-bottom: 16px;">Batasan Lingkungan (Environment Limits)</h3>
                <div style="background: var(--bg-main); padding: 16px; border-radius: 8px; border: 1px solid var(--border-color);">
                    <p style="margin: 0; color: var(--text-secondary); font-family: monospace;">
                        > MAX_ARRAY_SIZE: 8 Elements<br>
                        > MAX_MATRIX_DIMENSION: 3x4 Grid<br>
                        > HASH_TABLE_BUCKETS: 7 Slots<br>
                        > GRAPH_MAX_VERTICES: 26 Nodes (A-Z)
                    </p>
                </div>
            </div>
        `,
    "Kepatuhan Algoritma": `
            <div class="text-content" style="padding: 10px 20px;">
                <h3 style="color: var(--primary-indigo); margin-bottom: 16px;">Standarisasi Ilmu Komputer</h3>
                <p style="font-size: 16px; line-height: 1.8; color: var(--text-secondary); text-align: justify; margin-bottom: 16px;">
                    Visualisasi yang disajikan di dalam PR-AlgoSys secara ketat mematuhi literatur standar <i>Data Structures and Algorithms</i> (DSA). Mesin animasi ini tidak menggunakan trik visual palsu; setiap pergeseran data benar-benar memanipulasi indeks array dan referensi objek (pointer) di dalam memori JavaScript.
                </p>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 20px;">
                    <div style="background: var(--bg-main); padding: 16px; border-radius: 8px; border: 1px solid var(--border-color);">
                        <b style="color: var(--text-primary);">Resolusi Hash Collision</b>
                        <p style="font-size: 13px; color: var(--text-secondary); margin-top: 8px; margin-bottom: 0; text-align: justify;">Menggunakan rumus probing matematis murni (Linear, Kuadratik, dan Double Hashing) untuk mencari slot kosong, bukan sekadar penempatan acak.</p>
                    </div>
                    <div style="background: var(--bg-main); padding: 16px; border-radius: 8px; border: 1px solid var(--border-color);">
                        <b style="color: var(--text-primary);">Alokasi Memori Dinamis</b>
                        <p style="font-size: 13px; color: var(--text-secondary); margin-top: 8px; margin-bottom: 0; text-align: justify;">Simulasi Dynamic Array dengan tepat menerapkan strategi amortisasi 2x lipat (doubling capacity) ketika kapasitas batas tercapai.</p>
                    </div>
                </div>
            </div>
        `,
    "Lisensi & Etika": `
            <div class="text-content" style="padding: 10px 20px;">
                <div style="text-align: center; margin-bottom: 24px; padding-bottom: 24px; border-bottom: 1px solid var(--border-color);">
                    <span class="material-symbols-rounded" style="font-size: 64px; color: var(--accent-amber); margin-bottom: 12px;">verified_user</span>
                    <h2 style="color: var(--text-primary); margin-bottom: 8px;">Deklarasi Orisinalitas & Lisensi</h2>
                    <p style="color: var(--text-secondary);">Sistem ini dirancang dan dikembangkan secara independen oleh <b>Putra Ramadhan</b>.</p>
                </div>
                
                <h3 style="color: var(--primary-indigo); margin-bottom: 12px; font-size: 18px;">Lisensi Penggunaan (Educational MIT)</h3>
                <div style="background: var(--bg-main); padding: 16px; border-radius: 8px; border: 1px solid var(--border-color); margin-bottom: 20px;">
                    <p style="font-size: 14.5px; line-height: 1.7; color: var(--text-secondary); margin: 0; text-align: justify;">
                        <i>Source code</i> dari platform ini diizinkan untuk disalin, dipelajari, dan dimodifikasi secara bebas untuk kepentingan <b>Pendidikan dan Akademis</b>. Siapapun berhak menggunakan referensi arsitektur kode ini dengan syarat moral untuk tidak mengklaimnya sebagai buatan sendiri. <br><br>
                        <i>*Disclaimer: Antarmuka visual platform ini mengadaptasi standar Material Design secara independen dan tidak memiliki afiliasi hukum dengan Google LLC.</i>
                    </p>
                </div>

                <h3 style="color: var(--accent-amber); margin-bottom: 12px; font-size: 18px;">Visi & Etika Penggunaan (Ethical Usage)</h3>
                <div style="border-left: 4px solid var(--accent-amber); padding-left: 16px; margin-bottom: 16px;">
                    <p style="font-size: 14.5px; line-height: 1.7; color: var(--text-secondary); margin: 0; text-align: justify;">
                        Sistem ini didedikasikan untuk memajukan literasi digital murni. Pengguna <b>dilarang keras</b> menggunakan, merekayasa ulang, atau menyebarluaskan algoritma di dalam platform ini untuk tujuan yang merugikan, tindakan peretasan (hacking), atau aktivitas ilegal lainnya yang melanggar norma etika rekayasa perangkat lunak. <b>Teknologi adalah alat untuk membangun, bukan untuk merusak.</b>
                    </p>
                </div>
            </div>
        `,
  },
};
