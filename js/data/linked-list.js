export const linkedListData = {
  id: "linked-list",
  title: "Linked List",
  category: "linear",
  icon: "link",
  subtitle:
    "Struktur data dinamis di mana elemen disimpan dalam simpul (Node) yang saling terhubung melalui pointer.",
  variants: [
    "Singly Linked List",
    "Doubly Linked List",
    "Circular Linked List",
  ],
  tabs: ["Pengertian", "Konsep", "Animasi", "Latihan"],
  content: {
    Pengertian: `
            <div class="text-content">
                <h3 style="margin-bottom: 12px; color: var(--text-primary);">Filosofi Alokasi Dinamis</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;">Berbeda dengan Array yang menuntut blok memori segaris yang kaku, <b>Linked List (Senarai Berantai)</b> memanfaatkan alokasi memori dinamis. Setiap data dibungkus dalam sebuah wadah bernama <b>Node (Simpul)</b>. Node-node ini bisa tersebar di mana saja di dalam memori komputer, namun tetap saling mengenali karena setiap Node memegang "kartu alamat" berupa <b>Pointer</b> untuk menunjuk ke posisi Node berikutnya.</p>
                
                <h3 style="margin-bottom: 12px; margin-top: 24px; color: var(--text-primary);">Arsitektur Varian Linked List</h3>
                <ul style="margin-bottom: 16px; line-height: 1.7; padding-left: 20px;">
                    <li style="margin-bottom: 8px;"><b>Singly Linked List:</b> Bentuk paling sederhana. Setiap Node hanya memiliki satu pointer (Next) yang menunjuk ke depan. Penelusuran data hanya bisa berjalan satu arah dari depan ke belakang.</li>
                    <li style="margin-bottom: 8px;"><b>Doubly Linked List:</b> Setiap Node dibekali dua pointer sekaligus (Next dan Previous). Struktur ini memungkinkan navigasi dua arah secara fleksibel, baik maju ke depan maupun mundur ke belakang.</li>
                    <li style="margin-bottom: 8px;"><b>Circular Linked List:</b> Pointer Next pada Node terakhir (Tail) tidak menunjuk ke NULL, melainkan dikunci kembali ke Node pertama (Head). Alur penelusuran data menjadi lingkaran tanpa ujung.</li>
                </ul>
            </div>
        `,
    Konsep: `
            <div class="text-content">
                <h3 style="margin-bottom: 12px; color: var(--text-primary);">Anatomi Pointer: Head, Tail, & Null</h3>
                <p style="margin-bottom: 16px; line-height: 1.7;">Pintu masuk utama untuk mengakses Linked List disebut <b>Head</b>. Jika Head hilang, komputer akan kehilangan melacak seluruh rangkaian data. Ujung akhir dari rangkaian disebut <b>Tail</b>, yang pada kondisi normal pointernya akan mengarah ke <b>NULL</b> (tanda bahwa jalur telah habis).</p>
                
                <h3 style="margin-bottom: 12px; margin-top: 24px; color: var(--text-primary);">Efisiensi Operasi (Analisis Trade-off)</h3>
                <div style="background: var(--bg-main); padding: 16px; border-radius: 8px; border: 1px solid var(--border-color); margin-bottom: 16px; line-height: 1.7;">
                    <p style="margin-bottom: 8px;"><b>Kelebihan Mutlak (O(1) Insertion/Deletion):</b><br>Menambah atau menghapus data di depan atau di antara dua Node sangat cepat. Sistem cukup memutus pointer lama dan menyambungkannya ke Node baru tanpa perlu menggeser data lain seperti Array.</p>
                    <p style="margin-bottom: 0;"><b>Kelemahan Mutlak (O(N) Sequential Access):</b><br>Tidak mendukung <i>Random Access</i>. Jika kamu ingin membaca data pada urutan ke-50, komputer terpaksa harus berjalan merayap mulai dari Head, melewati Node ke-1, ke-2, hingga sampai ke Node ke-50.</p>
                </div>
            </div>
        `,
    Animasi: "",
    Latihan: `
            <div class="text-content" style="padding: 20px;">
                <h3 style="margin-bottom: 20px; color: var(--primary-indigo);">Eksplorasi Laboratorium Linked List</h3>
                <p style="margin-bottom: 20px; color: var(--text-secondary); line-height: 1.7;">
                    Uji pemahamanmu tentang pointer dan alokasi memori melalui misi berikut:
                </p>
                
                <div style="display: grid; gap: 16px;">
                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 1: Navigasi Doubly Pointer</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Gunakan <i>Doubly Linked List</i>. Tambahkan 5 Node secara acak. Lakukan percobaan menghapus Node di tengah rangkaian. Jelaskan, bagaimana perubahan pointer <i>Next</i> dan <i>Previous</i> pada Node tetangganya memastikan rantai tetap utuh?
                        </p>
                    </div>
                    
                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 2: Siklus Circular</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Pada <i>Circular Linked List</i>, apa yang akan terjadi jika kita melakukan traversal (pencarian) tanpa menyertakan kondisi berhenti (seperti membandingkan Node saat ini dengan Head)? 
                        </p>
                    </div>

                    <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: 10px; background: var(--bg-main);">
                        <b style="color: var(--primary-indigo);">Misi 3: Studi Kasus Undo/Redo</b>
                        <p style="color: var(--text-secondary); font-size: 14px; margin: 8px 0;">
                            Dalam fitur <i>Undo/Redo</i> di aplikasi, mengapa <i>Doubly Linked List</i> dianggap jauh lebih efisien untuk menyimpan *state* dibandingkan menggunakan *Array*? Jelaskan hubungannya dengan biaya *shifting* data.
                        </p>
                    </div>
                </div>
            </div>
        `,
  },
};
