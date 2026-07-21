

import { state, saveState } from "./state.js";
import { renderApp } from "./render.js";
import { PRESET_IMAGES } from "./data.js";
import { icon } from "./icons.js";

export function setupEvents() {
  setupGlobalClickDelegation();
  setupThemeToggle();
  setupSearchAndSort();
  setupFilterControls();
  setupPagination();
  setupCreatePostModal();
  setupCreatePostForm();
  setupDetailViewActions();
  setupNewsletterForms();
}

// --- one delegated click handler for anything inside #root -----------------

function setupGlobalClickDelegation() {
  const root = document.getElementById("root");

  root.addEventListener("click", (e) => {
    const postCard = e.target.closest(".post-card");
    const categoryBtn = e.target.closest(".nav-cat-btn, .footer-cat-link, .sidebar-cat-row");
    const tagBtn = e.target.closest(".sidebar-tag-btn");
    const pageBtn = e.target.closest(".page-num-btn");
    const presetImgBtn = e.target.closest(".preset-img-btn");

    if (postCard) return openPost(postCard.dataset.id);
    if (categoryBtn) return filterByCategory(categoryBtn.dataset.category);
    if (tagBtn) return filterByTag(tagBtn.dataset.tag);
    if (pageBtn) return goToPage(parseInt(pageBtn.dataset.page, 10));
    if (presetImgBtn) return selectPresetCoverImage(parseInt(presetImgBtn.dataset.imageIndex, 10));
  });
}

function openPost(postId) {
  state.activePostId = postId;
  const post = state.posts.find(p => p.id === postId);
  if (post) {
    post.views = (post.views || 0) + 1;
    saveState();
  }
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function filterByCategory(category) {
  state.category = category;
  state.tag = null;
  state.activePostId = null;
  state.currentPage = 1;
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function filterByTag(tag) {
  state.tag = tag;
  state.currentPage = 1;
  state.activePostId = null;
  renderApp();
}

function goToPage(page) {
  state.currentPage = page;
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectPresetCoverImage(index) {
  state.selectedCoverUrl = PRESET_IMAGES[index].url;
  document.querySelectorAll(".preset-img-btn").forEach((btn, i) => {
    const isSelected = i === index;
    btn.className = `preset-img-btn relative aspect-video rounded-xl overflow-hidden border-2 text-left transition-all ${
      isSelected ? "border-blue-600 ring-2 ring-blue-500/20" : "border-gray-150 dark:border-slate-800"
    }`;
    btn.querySelector(".check-badge").classList.toggle("hidden", !isSelected);
  });
  document.getElementById("modal-custom-image").value = "";
}

// --- theme -------------------------------------------------------------

function setupThemeToggle() {
  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    document.documentElement.classList.toggle("dark", state.theme === "dark");
    document.getElementById("theme-icon").innerHTML = icon(state.theme === "dark" ? "Sun" : "Moon", "w-5 h-5");
    localStorage.setItem("chronicle_theme", state.theme);
  });
}

// --- search + sort -------------------------------------------------------

function setupSearchAndSort() {
  document.getElementById("search-input").addEventListener("input", (e) => {
    state.search = e.target.value.trim().toLowerCase();
    state.currentPage = 1;
    state.activePostId = null;
    renderApp();
  });

  document.getElementById("sort-selector").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderApp();
  });
}

// --- clearing filters / going home -----------------------------------

function setupFilterControls() {
  document.getElementById("clear-filters-btn").addEventListener("click", resetFilters);

  document.getElementById("nav-logo").addEventListener("click", () => {
    resetFilters();
    state.activePostId = null;
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // "Browse All Articles" button only exists when the grid is showing its
  // empty state, so it's handled via delegation rather than a direct listener.
  document.getElementById("posts-grid").addEventListener("click", (e) => {
    if (e.target.closest("#grid-reset-btn")) {
      resetFilters();
      renderApp();
    }
  });
}

function resetFilters() {
  state.category = "All";
  state.tag = null;
  state.search = "";
  document.getElementById("search-input").value = "";
}

// --- pagination -------------------------------------------------------

function setupPagination() {
  document.getElementById("prev-page-btn").addEventListener("click", () => {
    if (state.currentPage > 1) {
      state.currentPage--;
      renderApp();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  document.getElementById("next-page-btn").addEventListener("click", () => {
    state.currentPage++;
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// --- "write a post" modal -----------------------------------------------

function setupCreatePostModal() {
  const modal = document.getElementById("create-modal");
  const toggleModal = (show) => {
    modal.classList.toggle("hidden", !show);
    document.body.classList.toggle("overflow-hidden", show);
  };

  document.getElementById("btn-write").addEventListener("click", () => toggleModal(true));
  document.getElementById("close-modal-btn").addEventListener("click", () => toggleModal(false));
  document.getElementById("cancel-modal-btn").addEventListener("click", () => toggleModal(false));

  document.getElementById("modal-custom-image").addEventListener("input", (e) => {
    const url = e.target.value.trim();
    if (!url) return;
    state.selectedCoverUrl = url;
    document.querySelectorAll(".preset-img-btn").forEach(btn => {
      btn.className = "preset-img-btn relative aspect-video rounded-xl overflow-hidden border-2 text-left transition-all border-gray-150 dark:border-slate-800";
      btn.querySelector(".check-badge").classList.add("hidden");
    });
  });

  // Exposed so setupCreatePostForm() can close the modal after a successful submit.
  setupCreatePostModal.toggleModal = toggleModal;
}

function setupCreatePostForm() {
  document.getElementById("create-post-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const tagsInput = document.getElementById("modal-tags").value.trim();
    const newPost = {
      id: String(Date.now()),
      title: document.getElementById("modal-title").value.trim(),
      author: {
        name: document.getElementById("modal-author").value.trim(),
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80",
        bio: "Guest contributor passionate about technology and design."
      },
      category: document.getElementById("modal-category").value,
      readTime: document.getElementById("modal-readtime").value.trim(),
      tags: tagsInput ? tagsInput.split(",").map(t => t.trim()).filter(Boolean) : ["General"],
      excerpt: document.getElementById("modal-excerpt").value.trim(),
      content: document.getElementById("modal-content").value,
      coverImage: state.selectedCoverUrl,
      publishDate: new Date().toISOString().split("T")[0],
      isFeatured: false,
      likes: 0,
      views: 1
    };

    state.posts.unshift(newPost);
    saveState();
    setupCreatePostModal.toggleModal(false);
    e.target.reset();
    state.activePostId = newPost.id;
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// --- detail view: like, share, comments ----------------------------------

function setupDetailViewActions() {
  const detailView = document.getElementById("detail-view");

  detailView.addEventListener("click", (e) => {
    if (e.target.closest("#btn-back")) return goBackToList();
    if (e.target.closest("#like-btn")) return toggleLike();
    if (e.target.closest("#share-btn")) return copyShareLink();
  });

  detailView.addEventListener("submit", (e) => {
    if (e.target.id === "comment-form") {
      e.preventDefault();
      submitComment();
    }
  });
}

function goBackToList() {
  state.activePostId = null;
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleLike() {
  const post = state.posts.find(p => p.id === state.activePostId);
  const alreadyLiked = state.likedPostIds.includes(post.id);

  if (alreadyLiked) {
    state.likedPostIds = state.likedPostIds.filter(id => id !== post.id);
    post.likes--;
  } else {
    state.likedPostIds.push(post.id);
    post.likes++;
  }
  saveState();
  renderApp();
}

function copyShareLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    const status = document.getElementById("share-status");
    status.innerHTML = icon("Check", "w-4 h-4 text-emerald-500");
    setTimeout(() => { status.innerHTML = icon("Link"); }, 2000);
  });
}

function submitComment() {
  state.comments.unshift({
    id: "c_" + Date.now(),
    postId: state.activePostId,
    authorName: document.getElementById("comment-author-name").value.trim(),
    content: document.getElementById("comment-text-body").value.trim(),
    date: new Date().toISOString().replace("T", " ").slice(0, 16),
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80"
  });
  saveState();
  renderApp();
}

// --- newsletter forms (sidebar + footer) ---------------------------------

function setupNewsletterForms() {
  document.querySelectorAll("#sidebar-newsletter-form, #footer-newsletter-form").forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector(".newsletter-email");
      alert(`Thank you! "${input.value}" has been successfully subscribed.`);
      form.reset();
    });
  });
}