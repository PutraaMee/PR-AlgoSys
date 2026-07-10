import { SystemConfig } from "./config.js";
import { ModulesRegistry, NavigationStructure } from "../data/index.js";
import { ToastNotification } from "./toast.js"; // <-- Import Notifikasi Baru
import {
  ArrayAnimator,
  HashTableAnimator,
  LinkedListAnimator,
  StackAnimator,
  QueueAnimator,
  BinaryTreeAnimator,
  GraphAnimator,
} from "./animator.js";

let activeModuleId = null;
let activeTabName = null;
let activeVariantName = null;

document.addEventListener("DOMContentLoaded", () => {
  ToastNotification.init(); // <-- Nyalakan Mesin Notifikasi
  initSidebar();
  initSearch();
  renderNavigation();
  loadModule("home");
});

// ==========================================
// FUNGSI PENCARIAN (SEARCH ENGINE)
// ==========================================
function initSearch() {
  const searchInput = document.querySelector(".search-box input");

  if (searchInput) {
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        const query = searchInput.value.toLowerCase().trim();
        if (!query) return;

        let foundModuleId = null;

        for (const [id, mod] of Object.entries(ModulesRegistry)) {
          if (
            id.toLowerCase().includes(query) ||
            mod.title.toLowerCase().includes(query) ||
            mod.subtitle.toLowerCase().includes(query)
          ) {
            foundModuleId = id;
            break;
          }
        }

        if (foundModuleId) {
          loadModule(foundModuleId);
          searchInput.value = "";
          searchInput.blur();

          if (window.innerWidth <= 768) {
            const sidebar = document.getElementById("sidebar");
            sidebar.classList.add("collapsed");
            const icon = document
              .getElementById("toggle-sidebar")
              .querySelector(".material-symbols-rounded");
            if (icon) icon.innerText = "menu";
          }
        } else {
          // ALERT INI SEKARANG AKAN MUNCUL SEBAGAI TOAST KEREN!
          alert(
            `Pencarian untuk "${query}" tidak ditemukan di dalam sistem PR-AlgoSys.`,
          );
        }
      }
    });
  }
}

// ==========================================
// FUNGSI SIDEBAR & RESPONSIVE
// ==========================================
function initSidebar() {
  const toggleBtn = document.getElementById("toggle-sidebar");
  const sidebar = document.getElementById("sidebar");

  if (toggleBtn && sidebar) {
    const styleEl = document.createElement("style");
    styleEl.innerHTML = `
      #sidebar { transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1); overflow-x: hidden; }
      #sidebar.collapsed { width: 88px !important; }
      
      #sidebar .sidebar-header {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        white-space: nowrap;
      }
      
      #toggle-sidebar { 
        display: flex !important; 
        align-items: center !important; 
        justify-content: center !important; 
        width: 38px !important; 
        height: 38px !important;
        padding: 0 !important;
        flex-shrink: 0;
        transition: all 0.3s ease;
      }
      
      #sidebar.collapsed .sidebar-header { justify-content: center !important; }
      #sidebar.collapsed .sidebar-header h1,
      #sidebar.collapsed .sidebar-header h2,
      #sidebar.collapsed .sidebar-header .brand-name,
      #sidebar.collapsed .sidebar-header .brand-icon { display: none !important; }
      
      #sidebar.collapsed .nav-item {
        justify-content: center !important;
        padding-left: 0 !important;
        padding-right: 0 !important;
        margin: 8px auto !important;
        width: 50px !important;
      }
      
      #sidebar.collapsed .nav-item span:not(.material-symbols-rounded) {
        display: none !important;
      }

      @media (max-width: 768px) {
        #app { flex-direction: column !important; }
        #sidebar {
          width: 100% !important; height: auto !important; min-height: unset !important; position: relative !important;
          border-right: none !important; border-bottom: 1px solid var(--border-color) !important;
          transition: max-height 0.3s ease-in-out !important; max-height: 500px;
        }
        #sidebar.collapsed { width: 100% !important; max-height: 64px !important; }
        #sidebar.collapsed .sidebar-content { display: none !important; }
        #sidebar.collapsed .sidebar-header .brand-name,
        #sidebar.collapsed .sidebar-header .brand-icon { display: block !important; }
        #sidebar .sidebar-header { height: 64px !important; padding: 0 16px !important; justify-content: space-between !important; }
        #workspace { width: 100% !important; padding: 12px !important; }
        .workspace-container { padding: 0 !important; }
        .workspace-header { flex-direction: column !important; align-items: flex-start !important; gap: 16px !important; padding-bottom: 16px !important; }
        .header-actions, .search-box { width: 100% !important; }
        .module-tabs { display: flex !important; overflow-x: auto !important; white-space: nowrap !important; padding-bottom: 4px !important; gap: 8px !important; }
        .controls-bar { flex-direction: column !important; align-items: stretch !important; gap: 12px !important; }
        .controls-bar > div, .controls-bar > input, .controls-bar > button { width: 100% !important; align-self: stretch !important; }
        #hash-log, #dyn-log { text-align: left !important; margin-left: 0 !important; }
        .stage-viewport { padding: 20px 10px !important; overflow-x: auto !important; justify-content: flex-start !important; }
      }
    `;
    document.head.appendChild(styleEl);

    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed");

      const icon = toggleBtn.querySelector(".material-symbols-rounded");
      if (icon) {
        if (sidebar.classList.contains("collapsed")) {
          icon.innerText = window.innerWidth <= 768 ? "menu" : "chevron_right";
        } else {
          icon.innerText = window.innerWidth <= 768 ? "close" : "chevron_left";
        }
      }
    });

    const initIcon = () => {
      const icon = toggleBtn.querySelector(".material-symbols-rounded");
      if (icon) {
        if (window.innerWidth <= 768) {
          sidebar.classList.add("collapsed");
          icon.innerText = "menu";
        } else {
          icon.innerText = sidebar.classList.contains("collapsed")
            ? "chevron_right"
            : "chevron_left";
        }
      }
    };
    window.addEventListener("resize", initIcon);
    initIcon();
  }
}

function renderNavigation() {
  renderMenuSection("nav-home", NavigationStructure.home);
  renderMenuSection("nav-linear", NavigationStructure.linear);
  renderMenuSection("nav-nonlinear", NavigationStructure.nonlinear);
  renderMenuSection("nav-system", NavigationStructure.system);
}

function renderMenuSection(elementId, items) {
  const container = document.getElementById(elementId);
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
        <li class="nav-item ${item.disabled ? "disabled" : ""}" 
            data-id="${item.id}" 
            style="${item.disabled ? "opacity: 0.4; cursor: not-allowed;" : ""}">
            <span class="material-symbols-rounded">${item.icon}</span>
            <span>${item.name}</span>
        </li>
    `,
    )
    .join("");

  container.querySelectorAll(".nav-item:not(.disabled)").forEach((el) => {
    el.addEventListener("click", () => {
      loadModule(el.dataset.id);
      if (window.innerWidth <= 768) {
        const sidebar = document.getElementById("sidebar");
        sidebar.classList.add("collapsed");
        const icon = document
          .getElementById("toggle-sidebar")
          .querySelector(".material-symbols-rounded");
        if (icon) icon.innerText = "menu";
      }
    });
  });
}

function loadModule(moduleId) {
  const mod = ModulesRegistry[moduleId];
  if (!mod) return;

  activeModuleId = moduleId;

  document
    .querySelectorAll(".nav-item")
    .forEach((el) => el.classList.remove("active"));
  document
    .querySelector(`.nav-item[data-id="${moduleId}"]`)
    ?.classList.add("active");

  document.getElementById("module-title").innerText = mod.title;
  document.getElementById("module-subtitle").innerText = mod.subtitle;

  renderTabs(mod.tabs);
  switchTab(mod.tabs[0]);
}

function renderTabs(tabs) {
  const tabsContainer = document.getElementById("tabs-container");
  const moduleTabs = document.getElementById("module-tabs");
  if (!tabsContainer || !moduleTabs) return;

  tabsContainer.style.display = "block";
  moduleTabs.innerHTML = tabs
    .map(
      (tab) => `
        <li><button class="tab-btn" data-tab="${tab}">${tab}</button></li>
    `,
    )
    .join("");

  moduleTabs.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
}

function switchTab(tabName) {
  const mod = ModulesRegistry[activeModuleId];
  if (!mod) return;

  activeTabName = tabName;

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });

  const variantBar = document.getElementById("variant-selector");
  const contentView = document.getElementById("content-view");
  if (!contentView) return;

  if (tabName === "Animasi") {
    if (mod.variants && mod.variants.length > 0) {
      variantBar.style.display = "flex";
      renderVariants(mod.variants);
      activeVariantName = mod.variants[0];
    } else {
      variantBar.style.display = "none";
    }

    runAnimator(activeModuleId, activeVariantName, contentView);
  } else {
    if (variantBar) variantBar.style.display = "none";
    contentView.innerHTML =
      mod.content[tabName] || `<p>Konten belum tersedia.</p>`;
  }
}

function renderVariants(variants) {
  const variantChips = document.getElementById("variant-chips");
  if (!variantChips) return;

  variantChips.innerHTML = variants
    .map(
      (v, idx) => `
        <button class="chip ${idx === 0 ? "active" : ""}" data-variant="${v}">${v}</button>
    `,
    )
    .join("");

  variantChips.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => switchVariant(chip.dataset.variant));
  });
}

function switchVariant(variantName) {
  activeVariantName = variantName;

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.variant === variantName);
  });

  const contentView = document.getElementById("content-view");
  if (activeTabName === "Animasi") {
    runAnimator(activeModuleId, variantName, contentView);
  }
}

function runAnimator(moduleId, variant, container) {
  if (moduleId === "array") ArrayAnimator.init(container, variant);
  else if (moduleId === "hash-table")
    HashTableAnimator.init(container, variant);
  else if (moduleId === "linked-list")
    LinkedListAnimator.init(container, variant);
  else if (moduleId === "stack") StackAnimator.init(container, variant);
  else if (moduleId === "queue") QueueAnimator.init(container, variant);
  else if (moduleId === "binary-tree")
    BinaryTreeAnimator.init(container, variant);
  else if (moduleId === "graph") GraphAnimator.init(container, variant);
}
