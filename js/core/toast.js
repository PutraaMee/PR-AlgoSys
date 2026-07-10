export const ToastNotification = {
  init() {
    // 1. Buat Container penampung Toast di pojok kiri bawah
    const container = document.createElement("div");
    container.id = "toast-container";
    container.style.cssText = `
            position: fixed; 
            bottom: 24px; 
            left: 24px; 
            z-index: 9999; 
            display: flex; 
            flex-direction: column; 
            gap: 12px; 
            pointer-events: none;
        `;
    document.body.appendChild(container);

    // 2. Suntikkan CSS Animasi (Slide-in & Progress Bar)
    const style = document.createElement("style");
    style.innerHTML = `
            @keyframes slideInToast {
                from { transform: translateX(-100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes fadeOutToast {
                from { transform: translateY(0); opacity: 1; }
                to { transform: translateY(10px); opacity: 0; }
            }
            @keyframes progressShrink {
                from { width: 100%; }
                to { width: 0%; }
            }
            .toast-msg {
                min-width: 300px;
                max-width: 400px;
                background: #fff;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                display: flex;
                align-items: center;
                padding: 16px;
                gap: 12px;
                position: relative;
                overflow: hidden;
                animation: slideInToast 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                pointer-events: auto;
                border: 1px solid var(--border-color);
            }
            .toast-msg.hiding {
                animation: fadeOutToast 0.3s ease forwards;
            }
            .toast-progress {
                position: absolute;
                bottom: 0;
                left: 0;
                height: 4px;
                animation: progressShrink 3s linear forwards;
            }
        `;
    document.head.appendChild(style);

    // 3. Trik Sulap: Membajak fungsi alert() global!
    // Semua kode alert("...") di aplikasimu otomatis dialihkan ke sini
    window.alert = (message) => {
      this.show(message, "error");
    };

    // 4. Jadikan global object agar bisa dipanggil manual (Opsional)
    window.Toast = this;
  },

  show(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    // Konfigurasi warna & ikon ala Google Workspace
    const config = {
      success: { color: "var(--secondary-mint)", icon: "check_circle" },
      error: { color: "#E11D48", icon: "error" },
      warning: { color: "var(--accent-amber)", icon: "warning" },
      info: { color: "var(--primary-indigo)", icon: "info" },
    };
    const theme = config[type] || config.info;

    const toast = document.createElement("div");
    toast.className = "toast-msg";

    toast.innerHTML = `
            <span class="material-symbols-rounded" style="color: ${theme.color}; font-size: 24px;">${theme.icon}</span>
            <span style="font-size: 14px; font-weight: 600; color: var(--text-primary); line-height: 1.5; flex: 1;">${message}</span>
            <div class="toast-progress" style="background: ${theme.color};"></div>
        `;

    container.appendChild(toast);

    // Hancurkan elemen otomatis setelah 3 detik
    setTimeout(() => {
      toast.classList.add("hiding");
      setTimeout(() => toast.remove(), 300); // Tunggu animasi pudar selesai
    }, 3000);
  },
};
