

import { icon } from "../icons.js";
import { PRESET_IMAGES } from "../data.js";

const CATEGORIES = ["All", "Design", "Coding", "Technology", "Productivity"];

function navBar(theme) {
  return `
    <nav class="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 transition-colors">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div id="nav-logo" class="flex items-center gap-2 cursor-pointer flex-shrink-0">
            <div class="p-2 bg-blue-600 dark:bg-blue-500 rounded-lg text-white">${icon("BookOpen", "w-5 h-5")}</div>
            <span class="font-sans text-xl font-bold tracking-tight text-gray-900 dark:text-white">Chronicle<span class="text-blue-600 dark:text-blue-400">.</span></span>
          </div>
          <div class="hidden md:flex items-center gap-2 bg-gray-50 dark:bg-slate-800/50 p-1 rounded-xl">
            ${CATEGORIES.map(cat => `<button data-category="${cat}" class="nav-cat-btn px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200">${cat}</button>`).join("")}
          </div>
          <div class="flex items-center gap-3">
            <div class="relative hidden sm:block">
              <input type="text" id="search-input" placeholder="Search articles..." class="w-48 xl:w-60 pl-9 pr-4 py-1.5 bg-gray-100 dark:bg-slate-800/60 border border-transparent rounded-full text-xs text-gray-900 dark:text-white placeholder-gray-400 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none transition-all duration-200" />
              <div class="absolute left-3 top-2.5 text-gray-400">${icon("Search", "w-3.5 h-3.5")}</div>
            </div>
            <button id="theme-toggle-btn" class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-500 dark:text-gray-400 transition-colors">
              <span id="theme-icon">${icon(theme === "dark" ? "Sun" : "Moon", "w-5 h-5")}</span>
            </button>
            <button id="btn-write" class="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors">
              ${icon("PenTool", "w-3.5 h-3.5")}<span>Write</span>
            </button>
          </div>
        </div>
      </div>
    </nav>`;
}

function listView() {
  return `
    <div id="list-view" class="space-y-12">
      <div id="welcome-header" class="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <h1 class="font-sans text-3xl sm:text-5xl font-black tracking-tight text-gray-900 dark:text-white">The Chronicle <span class="text-blue-600 dark:text-blue-500">Blog</span></h1>
        <p class="text-sm sm:text-base text-gray-500 dark:text-gray-400 font-normal leading-relaxed">Exploring pristine aesthetics, modern web development systems, clean design frameworks, and smart life philosophies.</p>
      </div>

      <div id="filter-alert-panel" class="hidden mb-8 p-4 bg-white dark:bg-slate-900 border border-gray-200/50 dark:border-slate-850 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-2">
          <span class="p-1.5 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-lg">${icon("Filter", "w-4 h-4")}</span>
          <p class="text-sm font-medium text-gray-700 dark:text-gray-300">Active Filter Applied: <span id="active-filter-badge"></span></p>
        </div>
        <button id="clear-filters-btn" class="text-xs font-bold text-red-600 dark:text-red-400 hover:underline">Reset Filters</button>
      </div>

      <div id="featured-post-container" class="animate-fade-in"></div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div class="lg:col-span-8 space-y-8">
          <div class="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-4">
            <h3 class="font-sans text-lg font-extrabold text-gray-900 dark:text-white tracking-tight">Articles Feed</h3>
            <div class="flex items-center gap-1.5 text-xs text-gray-500">
              <span>Sort by:</span>
              <select id="sort-selector" class="bg-transparent text-gray-900 dark:text-white font-bold focus:outline-none cursor-pointer">
                <option value="date" class="dark:bg-slate-900">Newest</option>
                <option value="likes" class="dark:bg-slate-900">Most Liked</option>
                <option value="views" class="dark:bg-slate-900">Most Viewed</option>
              </select>
            </div>
          </div>
          <div id="posts-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-6"></div>
          <div id="pagination-panel" class="flex items-center justify-between border-t border-gray-100 dark:border-slate-800 pt-6">
            <button id="prev-page-btn" class="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-semibold text-gray-500 hover:text-blue-600 disabled:opacity-40">${icon("ChevronLeft")} Previous</button>
            <div id="page-numbers" class="flex gap-1.5"></div>
            <button id="next-page-btn" class="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-semibold text-gray-500 hover:text-blue-600 disabled:opacity-40">Next ${icon("ChevronRight")}</button>
          </div>
        </div>

        <aside class="lg:col-span-4 space-y-8">
          <div class="p-6 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl">
            <h4 class="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4 border-l-4 border-blue-600 pl-3 uppercase tracking-wider">Categories</h4>
            <div id="sidebar-categories" class="flex flex-col gap-1"></div>
          </div>
          <div class="p-6 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl">
            <h4 class="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4 border-l-4 border-blue-600 pl-3 uppercase tracking-wider flex items-center gap-2">${icon("Compass", "w-4 h-4 text-blue-500")} <span>Popular Tags</span></h4>
            <div id="sidebar-tags" class="flex flex-wrap gap-1.5"></div>
          </div>
          <div class="p-6 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl">
            <h4 class="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4 border-l-4 border-blue-600 pl-3 uppercase tracking-wider flex items-center gap-2">${icon("TrendingUp", "w-4 h-4 text-blue-500")} <span>Trending Now</span></h4>
            <div id="sidebar-trending" class="space-y-4"></div>
          </div>
          <div class="p-6 bg-blue-600 dark:bg-blue-950 rounded-2xl text-white space-y-4">
            ${icon("Bookmark", "w-6 h-6 text-blue-200")}
            <div class="space-y-1">
              <h3 class="font-sans text-base font-extrabold tracking-tight">Never miss an update.</h3>
              <p class="text-xs text-blue-100 leading-relaxed">Subscribe to our custom newsletter and get immediate premium content direct to your inbox.</p>
            </div>
            <form id="sidebar-newsletter-form" class="space-y-2 pt-1">
              <input type="email" required placeholder="your@email.com" class="newsletter-email w-full px-3 py-2 text-xs border border-transparent rounded-lg bg-white/10 placeholder-blue-200 text-white focus:outline-none" />
              <button type="submit" class="w-full py-2 bg-white text-blue-600 dark:text-blue-950 text-xs font-bold rounded-lg hover:bg-blue-50 transition-colors shadow-sm">Subscribe Now</button>
            </form>
          </div>
        </aside>
      </div>
    </div>

    <div id="detail-view" class="hidden animate-fade-in"></div>`;
}

function siteFooter() {
  return `
    <footer class="bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 transition-colors mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8 pb-8 border-b border-gray-100 dark:border-slate-800/80">
          <div class="md:col-span-4 space-y-4">
            <div class="flex items-center gap-2">
              <div class="p-1.5 bg-blue-600 dark:bg-blue-500 rounded text-white">${icon("BookOpen", "w-4 h-4")}</div>
              <span class="font-sans text-lg font-bold tracking-tight text-gray-900 dark:text-white">Chronicle<span class="text-blue-600 dark:text-blue-400">.</span></span>
            </div>
            <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">A premium editorial platform highlighting design simplicity, engineering masterclass architectures, and smart workflows.</p>
          </div>
          <div class="md:col-span-3">
            <h4 class="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">Categories</h4>
            <ul class="space-y-2">
              ${["Design", "Coding", "Technology", "Productivity"].map(cat => `<li><button class="footer-cat-link text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors" data-category="${cat}">${cat}</button></li>`).join("")}
            </ul>
          </div>
          <div class="md:col-span-2">
            <h4 class="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">Company</h4>
            <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" class="hover:text-blue-600 transition-colors">About</a></li>
              <li><a href="#" class="hover:text-blue-600 transition-colors">Careers</a></li>
              <li><a href="#" class="hover:text-blue-600 transition-colors">Newsletter</a></li>
            </ul>
          </div>
          <div class="md:col-span-3">
            <h4 class="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">Stay Updated</h4>
            <p class="text-xs text-gray-500 dark:text-gray-400 mb-3">Get pristine articles delivered directly weekly.</p>
            <form id="footer-newsletter-form" class="flex gap-2">
              <input type="email" required placeholder="name@email.com" class="newsletter-email flex-grow px-3 py-1.5 text-xs border border-gray-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-100 focus:outline-none" />
              <button type="submit" class="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center justify-center">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
              </button>
            </form>
          </div>
        </div>
        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 dark:text-gray-400">
          <div>&copy; 2026 Chronicle Journal. All rights reserved.</div>
          <div class="flex gap-4">
            <a href="#" class="hover:text-blue-600 transition-colors">Terms</a>
            <a href="#" class="hover:text-blue-600 transition-colors">Privacy</a>
            <span class="flex items-center gap-1.5 text-emerald-500"><span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> System Online</span>
          </div>
        </div>
      </div>
    </footer>`;
}

function createPostModal() {
  return `
    <div id="create-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div class="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-fade-in">
        <div class="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-slate-800">
          <h3 class="font-sans text-lg font-black tracking-tight text-gray-900 dark:text-white">Publish New Article</h3>
          <button id="close-modal-btn" class="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-all">${icon("X", "w-5 h-5")}</button>
        </div>
        <form id="create-post-form" class="flex-1 overflow-y-auto p-6 space-y-5">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="space-y-1.5">
              <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Article Title</label>
              <input type="text" id="modal-title" required placeholder="e.g. 10 Habits of Elite Programmers" class="block w-full px-3.5 py-2 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:outline-none" />
            </div>
            <div class="space-y-1.5">
              <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Author Name</label>
              <input type="text" id="modal-author" required placeholder="e.g. Clara Thompson" class="block w-full px-3.5 py-2 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:outline-none" />
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="space-y-1.5">
              <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Category</label>
              <select id="modal-category" class="block w-full px-3.5 py-2 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:outline-none">
                <option value="Design">Design</option>
                <option value="Coding">Coding</option>
                <option value="Technology">Technology</option>
                <option value="Productivity">Productivity</option>
              </select>
            </div>
            <div class="space-y-1.5">
              <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Read Time</label>
              <input type="text" id="modal-readtime" required placeholder="e.g. 5 min read" class="block w-full px-3.5 py-2 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:outline-none" />
            </div>
            <div class="space-y-1.5">
              <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Tags (comma-separated)</label>
              <input type="text" id="modal-tags" placeholder="e.g. Minimalist, Coding" class="block w-full px-3.5 py-2 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:outline-none" />
            </div>
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Short Excerpt</label>
            <input type="text" id="modal-excerpt" required placeholder="Write a catchy 1-2 sentence overview..." class="block w-full px-3.5 py-2 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:outline-none" />
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Full Article Body</label>
            <textarea id="modal-content" required rows="6" placeholder="Start writing your article content here..." class="block w-full px-3.5 py-2.5 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:outline-none resize-y"></textarea>
          </div>
          <div class="space-y-2">
            <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider block">Cover Image Choice</label>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              ${PRESET_IMAGES.map((img, index) => `
                <button type="button" data-image-index="${index}" class="preset-img-btn relative aspect-video rounded-xl overflow-hidden border-2 text-left transition-all ${index === 0 ? "border-blue-600 ring-2 ring-blue-500/20" : "border-gray-150 dark:border-slate-800"}">
                  <img src="${img.url}" class="w-full h-full object-cover" />
                  <div class="absolute inset-x-0 bottom-0 bg-black/60 p-1"><p class="text-[9px] font-bold text-white truncate text-center">${img.name}</p></div>
                  <div class="check-badge ${index === 0 ? "" : "hidden"} absolute top-1.5 right-1.5 p-0.5 bg-blue-600 rounded-full text-white">${icon("Check", "w-3 h-3")}</div>
                </button>`).join("")}
            </div>
            <input type="text" id="modal-custom-image" placeholder="Or paste a custom image URL (https://...)" class="mt-2 block w-full px-3.5 py-2 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:outline-none" />
          </div>
          <div class="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-slate-800">
            <button type="button" id="cancel-modal-btn" class="px-4 py-2 border border-gray-200 dark:border-slate-800 text-gray-600 dark:text-gray-400 font-semibold rounded-lg text-sm transition-colors">Cancel</button>
            <button type="submit" class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-sm shadow-sm transition-colors">Publish Article</button>
          </div>
        </form>
      </div>
    </div>`;
}

/** Full-page shell, injected into #root once on startup. */
export function getAppShellHTML(theme) {
  return `
    <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-200 flex flex-col transition-colors duration-300">
      ${navBar(theme)}
      <main class="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        ${listView()}
      </main>
      ${siteFooter()}
      ${createPostModal()}
    </div>`;
}