export const graphData = {
  id: "graph",
  title: "Graph Engine",
  category: "nonlinear",
  icon: "hub",
  subtitle:
    "Struktur data jaringan non-linear kompleks yang menghubungkan antar variabel bebas.",
  variants: [
    "Adjacency Matrix",
    "Weighted Graph",
    "BFS Traversal",
    "DFS Traversal",
  ],
  tabs: ["Pengertian", "Konsep", "Animasi", "Latihan"],
  content: {
    Pengertian: `
            <div class="text-content">
                <h3 style="margin-bottom: 12px; color: var(--text-primary);">Abstraksi Jaringan (Network Topology)</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;"><b>Graph (Graf)</b> adalah struktur data non-linear yang paling fleksibel dan kompleks. Graf merepresentasikan jaringan hubungan di dunia nyata tanpa batasan hierarki. Struktur graf tersusun dari kumpulan titik variabel tunggal yang disebut <b>Vertex (Node)</b>, yang saling terhubung satu sama lain melalui garis rute penghubung yang disebut <b>Edge (Garis Hubung)</b>.</p>
                
                <h3 style="margin-bottom: 12px; margin-top: 24px; color: var(--text-primary);">Klasifikasi Anatomi Graf</h3>
                <ul style="margin-bottom: 16px; line-height: 1.7; padding-left: 20px;">
                    <li style="margin-bottom: 8px;"><b>Undirected vs Directed Graph:</b> Pada graf tak berarah, rute berlaku bolak-balik (dua arah). Pada graf berarah (*Digraph*), garis penghubung memiliki anak panah petunjuk arah satu arah yang kaku.</li>
                    <li style="margin-bottom: 8px;"><b>Unweighted vs Weighted Graph:</b> Graf berbobot menyertakan nilai angka numerik jarak/beban (Weight) di setiap garis penghubungnya, mewakili jarak fisik (km), biaya transfer data, atau waktu tempuh perjalanan.</li>
                </ul>
            </div>
        `,
    Konsep: `
            <div class="text-content">
                <h3 style="margin-bottom: 12px; color: var(--text-primary);">Representasi Komputer: Adjacency Matrix</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;">Komputer tidak mengerti gambar visual lingkaran dan garis. Oleh karena itu, hubungan graf dikonversi menjadi tabel dua dimensi bernama <b>Adjacency Matrix (Matriks Ketetanggaan)</b>. Pertemuan baris [i] dan kolom [j] diisi angka bobot untuk menandakan adanya koneksi langsung, atau diisi angka <code>0</code> jika jalur terputus total.</p>
                
                <h3 style="margin-bottom: 12px; margin-top: 24px; color: var(--text-primary);">Trinitas Algoritma Graf</h3>
                <div style="background: var(--bg-main); padding: 16px; border-radius: 8px; border: 1px solid var(--border-color); margin-bottom: 16px; line-height: 1.7;">
                    <ul style="padding-left: 20px; margin: 0;">
                        <li style="margin-bottom: 10px;"><b>BFS (Breadth-First Search):</b> Algoritma pencarian melebar mirip radar. Menggunakan bantuan struktur data <i>Queue (Antrean)</i> untuk menyapu bersih semua tetangga terdekat di radius terdekat terlebih dahulu sebelum melangkah keluar lebih jauh.</li>
                        <li style="margin-bottom: 10px;"><b>DFS (Depth-First Search):</b> Algoritma pencarian mendalam. Memanfaatkan sistem rekursif/tumpukan untuk menusuk masuk menelusuri satu jalur rute tunggal sedalam mungkin sampai mentok/buntu, baru melakukan *Backtrack* mundur mencari alternatif jalur lain.</li>
                        <li><b>Dijkstra's Algorithm:</b> Algoritma pencarian lintasan terpendek (*Shortest Path*). Bekerja dengan metode *Greedy* (mencari keuntungan terkecil lokal) dan melakukan evaluasi akumulasi bobot (Relaxation) untuk memetakan jalur dengan total biaya terkecil dari titik awal menuju target tujuan.</li>
                    </ul>
                </div>
            </div>
        `,
    Animasi: "",
    Latihan: `
            <div class="text-content" style="padding: 20px;">
                <h3 style="margin-bottom: 20px; color: var(--primary-indigo);">Eksplorasi Laboratorium Graf</h3>
                <p style="margin-bottom: 20px; color: var(--text-secondary); line-height: 1.7;">
                    Uji analisismu tentang struktur jaringan dengan misi berikut:
                </p>
                
                <div style="display: grid; gap: 16px;">
                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 1: Dijkstra vs BFS</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Jika kamu ingin mencari rute driver terdekat di aplikasi transportasi online, mengapa <i>Dijkstra</i> adalah wajib, sedangkan <i>BFS</i> akan memberikan hasil yang salah? Jelaskan dari sisi bobot (weight) pada Edge.
                        </p>
                    </div>
                    
                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 2: Strategi DFS</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Gunakan <i>DFS Traversal</i>. Jika sistem menemui jalur yang bercabang, apakah hasil penelusurannya akan selalu sama setiap kali dijalankan? Bagaimana sistem mengetahui bahwa titik tersebut sudah pernah dikunjungi?
                        </p>
                    </div>

                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 3: Matriks Ketetanggaan</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Pada <i>Adjacency Matrix</i>, jika graf tersebut adalah <i>Undirected</i>, apa sifat unik dari matriks tersebut saat kita membandingkan nilai baris [i][j] dengan [j][i]? (Petunjuk: Sifat Simetris).
                        </p>
                    </div>
                </div>
            </div>
        `,
  },
};
