

import { state } from "./state.js";
import { icon } from "./icons.js";
import { renderCard, renderFeaturedPost } from "./templates/postCard.js";
import { renderDetailView } from "./templates/detailView.js";

const CATEGORIES = ["Design", "Coding", "Technology", "Productivity"];

export function renderApp() {
  updateCategoryNav();
  updateFilterBanner();

  if (state.activePostId !== null) {
    show("detail-view");
    hide("list-view");
    renderDetailScreen();
  } else {
    show("list-view");
    hide("detail-view");
    renderListScreen();
    renderSidebarWidgets();
  }
}

// --- small visibility helpers -------------------------------------------

function show(id) {
  document.getElementById(id).classList.remove("hidden");
}
function hide(id) {
  document.getElementById(id).classList.add("hidden");
}

// --- nav + filter banner --------------------------------------------------

function updateCategoryNav() {
  document.querySelectorAll(".nav-cat-btn").forEach(btn => {
    const isActive = btn.dataset.category === state.category;
    btn.className = `nav-cat-btn px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
      isActive
        ? "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 shadow-sm"
        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800"
    }`;
  });
}

function isFilterActive() {
  return state.category !== "All" || state.tag !== null || state.search !== "";
}

function updateFilterBanner() {
  const panel = document.getElementById("filter-alert-panel");
  const welcome = document.getElementById("welcome-header");

  if (!isFilterActive()) {
    panel.classList.add("hidden");
    welcome.classList.remove("hidden");
    return;
  }

  panel.classList.remove("hidden");
  welcome.classList.add("hidden");

  const badges = [];
  if (state.category !== "All") {
    badges.push(`<span class="ml-1.5 px-2.5 py-0.5 text-xs font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-600 rounded-full border border-blue-100 dark:border-blue-900/30">Category: ${state.category}</span>`);
  }
  if (state.tag) {
    badges.push(`<span class="ml-1.5 px-2.5 py-0.5 text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 rounded-full border border-emerald-100 dark:border-emerald-900/30">Tag: #${state.tag}</span>`);
  }
  if (state.search) {
    badges.push(`<span class="ml-1.5 px-2.5 py-0.5 text-xs font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-600 rounded-full border border-amber-100 dark:border-amber-900/30">Search: "${state.search}"</span>`);
  }
  document.getElementById("active-filter-badge").innerHTML = badges.join("");
}

// --- list screen: featured post + grid + pagination ------------------------

function getFilteredSortedPosts() {
  const filtered = state.posts.filter(post => {
    const matchesCategory = state.category === "All" || post.category.toLowerCase() === state.category.toLowerCase();
    const matchesTag = !state.tag || post.tags.some(t => t.toLowerCase() === state.tag.toLowerCase());
    const matchesSearch =
      !state.search ||
      [post.title, post.excerpt, post.content, post.author.name].some(field => field.toLowerCase().includes(state.search));
    return matchesCategory && matchesTag && matchesSearch;
  });

  const sorters = {
    date: (a, b) => new Date(b.publishDate) - new Date(a.publishDate),
    likes: (a, b) => b.likes - a.likes,
    views: (a, b) => b.views - a.views
  };
  return filtered.sort(sorters[state.sort]);
}

function renderListScreen() {
  const filtered = getFilteredSortedPosts();
  renderFeaturedSection();
  renderPostsGrid(filtered);
}

function renderFeaturedSection() {
  const container = document.getElementById("featured-post-container");
  const featuredPost = state.posts.find(p => p.isFeatured) || state.posts[0];
  const shouldShow = !isFilterActive() && state.currentPage === 1 && featuredPost;

  if (!shouldShow) {
    container.classList.add("hidden");
    return;
  }
  container.classList.remove("hidden");
  container.innerHTML = renderFeaturedPost(featuredPost);
}

function renderPostsGrid(filtered) {
  const grid = document.getElementById("posts-grid");
  const paginationPanel = document.getElementById("pagination-panel");

  if (filtered.length === 0) {
    grid.className = "flex flex-col items-center justify-center py-16 text-center lg:col-span-8";
    grid.innerHTML = `
      <div class="p-4 bg-gray-50 dark:bg-slate-900 rounded-full text-gray-400 mb-4">${icon("Filter", "w-8 h-8")}</div>
      <h4 class="text-base font-bold text-gray-900 dark:text-white">No articles match your query</h4>
      <p class="text-xs text-gray-500 mt-1">Try relaxing your search keywords or clearing filters.</p>
      <button id="grid-reset-btn" class="mt-4 px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg">Browse All Articles</button>`;
    paginationPanel.classList.add("hidden");
    return;
  }

  grid.className = "grid grid-cols-1 sm:grid-cols-2 gap-6";
  paginationPanel.classList.remove("hidden");

  const totalPages = Math.ceil(filtered.length / state.postsPerPage);
  if (state.currentPage > totalPages) state.currentPage = totalPages || 1;

  const start = (state.currentPage - 1) * state.postsPerPage;
  const pagePosts = filtered.slice(start, start + state.postsPerPage);
  grid.innerHTML = pagePosts.map(renderCard).join("");

  document.getElementById("prev-page-btn").disabled = state.currentPage === 1;
  document.getElementById("next-page-btn").disabled = state.currentPage === totalPages;

  let pageButtons = "";
  for (let i = 1; i <= totalPages; i++) {
    const isCurrent = i === state.currentPage;
    pageButtons += `<button data-page="${i}" class="page-num-btn w-8 h-8 rounded-lg text-xs font-bold ${isCurrent ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-slate-800"}">${i}</button>`;
  }
  document.getElementById("page-numbers").innerHTML = pageButtons;
}

// --- sidebar widgets -------------------------------------------------------

function renderSidebarWidgets() {
  renderSidebarCategories();
  renderSidebarTags();
  renderSidebarTrending();
}

function renderSidebarCategories() {
  const counts = {};
  state.posts.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });

  document.getElementById("sidebar-categories").innerHTML = CATEGORIES.map(cat => `
    <button class="sidebar-cat-row flex items-center justify-between py-2 px-3 hover:bg-gray-50 dark:hover:bg-slate-850 rounded-xl text-xs font-semibold text-gray-700 dark:text-gray-300 transition-colors" data-category="${cat}">
      <span class="${state.category.toLowerCase() === cat.toLowerCase() ? "text-blue-600 font-bold" : ""}">${cat}</span>
      <span class="bg-gray-100 dark:bg-slate-800 text-gray-500 text-[10px] px-2 py-0.5 rounded-full">${counts[cat] || 0}</span>
    </button>`).join("");
}

function renderSidebarTags() {
  const topTags = Array.from(new Set(state.posts.flatMap(p => p.tags))).slice(0, 10);
  document.getElementById("sidebar-tags").innerHTML = topTags.map(tag => {
    const isActive = state.tag && state.tag.toLowerCase() === tag.toLowerCase();
    const classes = isActive
      ? "bg-emerald-50 text-emerald-700 border-emerald-200 font-bold"
      : "bg-gray-50/50 text-gray-600 dark:bg-slate-950 dark:text-gray-400 border-gray-150 dark:border-slate-850 hover:bg-blue-50 hover:text-blue-600";
    return `<button class="sidebar-tag-btn px-2.5 py-1 text-[11px] font-mono rounded-lg border transition-all ${classes}" data-tag="${tag}">#${tag}</button>`;
  }).join("");
}

function renderSidebarTrending() {
  const trending = [...state.posts].sort((a, b) => b.likes - a.likes).slice(0, 4);
  document.getElementById("sidebar-trending").innerHTML = trending.map((post, index) => `
    <div class="post-card flex gap-3 items-start cursor-pointer group" data-id="${post.id}">
      <span class="font-mono text-lg font-black text-gray-200 dark:text-slate-800 group-hover:text-blue-500 transition-colors">0${index + 1}</span>
      <div class="space-y-0.5">
        <h4 class="text-xs font-bold text-gray-900 dark:text-white group-hover:text-blue-600 line-clamp-2 transition-colors">${post.title}</h4>
        <p class="text-[10px] text-gray-400 font-mono">${post.readTime} • ${post.likes} likes</p>
      </div>
    </div>`).join("");
}

// --- detail screen -----------------------------------------------------

function renderDetailScreen() {
  const post = state.posts.find(p => p.id === state.activePostId);
  if (!post) {
    state.activePostId = null;
    renderApp();
    return;
  }

  const comments = state.comments.filter(c => c.postId === post.id);
  const relatedPosts = state.posts.filter(p => p.category === post.category && p.id !== post.id).slice(0, 3);
  const hasLiked = state.likedPostIds.includes(post.id);

  document.getElementById("detail-view").innerHTML = renderDetailView(post, comments, relatedPosts, hasLiked);
}