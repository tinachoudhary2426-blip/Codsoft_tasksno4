import { icon } from "../icons.js";
import { formatDate, getBadgeClass } from "../utils.js";

// Reliable fallback images in case an Unsplash link breaks or fails to load
const FALLBACK_COVER = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80";
const FALLBACK_AVATAR = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80";

export function renderCard(post) {
  return `
    <article class="post-card group bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-850 rounded-2xl overflow-hidden hover:shadow-md hover:border-blue-300 dark:hover:border-slate-750 transition-all duration-300 flex flex-col justify-between h-full cursor-pointer" data-id="${post.id}">
      <div>
        <div class="relative aspect-video w-full overflow-hidden bg-gray-100 dark:bg-slate-950">
          <img 
            src="${post.coverImage || FALLBACK_COVER}" 
            onerror="this.onerror=null;this.src='${FALLBACK_COVER}';" 
            class="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" 
          />
          <span class="absolute top-3 left-3 px-2.5 py-0.5 text-[10px] font-bold rounded-full border shadow-sm ${getBadgeClass(post.category)}">${post.category}</span>
        </div>
        <div class="p-5 space-y-3">
          <div class="flex items-center justify-between text-[11px] text-gray-400 dark:text-gray-500 font-mono">
            <span>${formatDate(post.publishDate)}</span>
            <span class="flex items-center gap-1">${icon("Eye", "w-3 h-3")}<span>${post.views || 0}</span></span>
          </div>
          <h3 class="font-sans text-base font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-2 transition-colors duration-200">${post.title}</h3>
          <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-3 leading-relaxed">${post.excerpt}</p>
        </div>
      </div>
      <div class="px-5 pb-5 pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <img 
            src="${post.author.avatar || FALLBACK_AVATAR}" 
            onerror="this.onerror=null;this.src='${FALLBACK_AVATAR}';" 
            class="w-6 h-6 rounded-full object-cover" 
          />
          <span class="text-xs font-semibold text-gray-700 dark:text-gray-300">${post.author.name}</span>
        </div>
        <div class="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500 font-mono">
          <span class="flex items-center gap-1">${icon("ThumbsUp", "w-3.5 h-3.5 text-blue-500")}<span>${post.likes}</span></span>
          <span>•</span><span>${post.readTime}</span>
        </div>
      </div>
    </article>`;
}

export function renderFeaturedPost(post) {
  return `
    <div class="post-card group relative w-full aspect-[21/9] rounded-2xl overflow-hidden border border-gray-150 dark:border-slate-850 shadow-sm bg-slate-900 cursor-pointer mb-10 transition-colors" data-id="${post.id}">
      
      <!-- Full Background Image & Gradient -->
      <div class="absolute inset-0 w-full h-full">
        <img 
          src="${post.coverImage || FALLBACK_COVER}" 
          onerror="this.onerror=null;this.src='${FALLBACK_COVER}';" 
          class="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" 
        />
        <div class="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"></div>
      </div>

      <!-- Badges -->
      <div class="absolute top-4 left-4 z-10 flex gap-2">
        <span class="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">Featured</span>
        <span class="px-2.5 py-1 text-xs font-semibold rounded-full border shadow-sm ${getBadgeClass(post.category)}">${post.category}</span>
      </div>

      <!-- Text Overlay Content -->
      <div class="relative z-10 h-full w-full md:w-3/5 p-6 md:p-8 text-white flex flex-col justify-end">
        <div class="space-y-3">
          <div class="flex items-center gap-2 text-xs text-slate-300 font-mono">
            <span>${formatDate(post.publishDate)}</span> • <span>${post.readTime}</span>
          </div>
          <h2 class="font-sans text-xl sm:text-2xl md:text-3xl font-bold tracking-tight group-hover:text-blue-200 transition-colors line-clamp-3">${post.title}</h2>
          <p class="text-xs sm:text-sm text-slate-300 line-clamp-2 md:line-clamp-3">${post.excerpt}</p>
          <div class="flex items-center justify-between pt-4 border-t border-white/10">
            <div class="flex items-center gap-2.5">
              <img 
                src="${post.author.avatar || FALLBACK_AVATAR}" 
                onerror="this.onerror=null;this.src='${FALLBACK_AVATAR}';" 
                class="w-7 h-7 rounded-full border border-white/20 object-cover" 
              />
              <span class="text-xs font-bold">${post.author.name}</span>
            </div>
            <span class="flex items-center gap-1 text-xs font-bold text-blue-400 group-hover:translate-x-1 transition-transform">Read Article ${icon("ArrowRight", "w-3.5 h-3.5")}</span>
          </div>
        </div>
      </div>
    </div>`;
}