export const binaryTreeData = {
  id: "binary-tree",
  title: "Binary Tree",
  category: "nonlinear",
  icon: "account_tree",
  subtitle:
    "Struktur data hierarkis non-linear di mana setiap elemen maksimal memiliki dua cabang.",
  variants: [
    "Pre-order Traversal",
    "In-order Traversal",
    "Post-order Traversal",
  ],
  tabs: ["Pengertian", "Konsep", "Animasi", "Latihan"],
  content: {
    Pengertian: `
            <div class="text-content">
                <h3 style="margin-bottom: 12px; color: var(--text-primary);">Arsitektur Hierarki Non-Linear</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;">Jika array dan linked list menyimpan data dalam bentuk barisan satu dimensi, <b>Binary Tree (Pohon Biner)</b> menyimpan data secara bertingkat/hierarkis ke bawah. Struktur data ini meniru percabangan pohon terbalik. Elemen paling atas bertindak sebagai akar tunggal, dan setiap elemen di bawahnya bercabang maksimal menjadi dua jalur, yaitu cabang kiri (*Left Child*) dan cabang kanan (*Right Child*).</p>
                
                <h3 style="margin-bottom: 12px; margin-top: 24px; color: var(--text-primary);">Anatomi Komponen Pohon</h3>
                <ul style="margin-bottom: 16px; line-height: 1.7; padding-left: 20px;">
                    <li style="margin-bottom: 8px;"><b>Root:</b> Simpul paling atas yang menjadi asal-muasal seluruh struktur pohon biner.</li>
                    <li style="margin-bottom: 8px;"><b>Parent & Child:</b> Hubungan relasi vertikal antar simpul. Simpul di atas adalah Parent, simpul cabang di bawahnya adalah Child.</li>
                    <li style="margin-bottom: 8px;"><b>Leaf Node (Daun):</b> Simpul-simpul paling bawah di ujung cabang yang sudah tidak memiliki anak lagi (pointer kiri dan kanannya bernilai NULL).</li>
                </ul>
            </div>
        `,
    Konsep: `
            <div class="text-content">
                <h3 style="margin-bottom: 12px; color: var(--text-primary);">Algoritma Penelusuran Pohon (Traversal)</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;">Membaca semua data di dalam pohon biner membutuhkan teknik kunjungan rekursif yang sistematis. Ada 3 metode standar kunjungan yang kita implementasikan di simulator:</p>
                
                <div style="background: var(--bg-main); padding: 16px; border-radius: 8px; border: 1px solid var(--border-color); margin-bottom: 16px; line-height: 1.7;">
                    <ul style="padding-left: 20px; margin: 0;">
                        <li style="margin-bottom: 10px;"><b>1. Pre-order (Root ➔ Kiri ➔ Kanan):</b> Sistem mengunjungi Root terlebih dahulu, lalu meluncur menyelami seluruh cabang kiri hingga habis, baru kemudian menyapu cabang kanan.</li>
                        <li style="margin-bottom: 10px;"><b>2. In-order (Kiri ➔ Root ➔ Kanan):</b> Menyapu cabang kiri paling ujung bawah dulu, naik mengunjungi Root, baru menelusuri cabang kanan. Pada <i>Binary Search Tree (BST)</i>, urutan ini menghasilkan output data yang terurut rapi dari terkecil ke terbesar!</li>
                        <li><b>3. Post-order (Kiri ➔ Kanan ➔ Root):</b> Menelusuri seluruh anak cabang kiri dan kanan hingga habis sampai ke ujung daun, baru kemudian mengunjungi simpul Parent/Root paling akhir. Sangat ideal untuk operasi penghapusan pohon atau kalkulasi pohon ekspresi matematika.</li>
                    </ul>
                </div>
            </div>
        `,
    Animasi: "",
    Latihan: `
            <div class="text-content" style="padding: 20px;">
                <h3 style="margin-bottom: 20px; color: var(--primary-indigo);">Eksplorasi Laboratorium Tree</h3>
                <p style="margin-bottom: 20px; color: var(--text-secondary); line-height: 1.7;">
                    Uji logika hierarki kamu melalui misi berikut:
                </p>
                
                <div style="display: grid; gap: 16px;">
                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 1: Traversal Matematika</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Gunakan pohon ekspresi matematika (+ sebagai Root, 5 sebagai Left, 3 sebagai Right). Tuliskan urutan data jika dibaca dengan <i>Pre-order</i>, <i>In-order</i>, dan <i>Post-order</i>. Apa perbedaan hasil ketiganya?
                        </p>
                    </div>
                    
                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 2: Konsistensi In-order</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Masukkan 5 data acak ke dalam <i>Binary Search Tree (BST)</i>. Mengapa metode <i>In-order</i> selalu menghasilkan data yang terurut naik (ascending)? Apakah ini berlaku jika kita tidak menggunakan properti BST?
                        </p>
                    </div>

                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 3: Leaf Node Traversal</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Jika sebuah pohon biner memiliki 10 simpul (node), apakah <i>Leaf Node</i> selalu muncul di urutan terakhir dalam kunjungan <i>Pre-order</i>? Mengapa?
                        </p>
                    </div>
                </div>
            </div>
        `,
  },
};
