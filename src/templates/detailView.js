import { icon } from "../icons.js";
import { formatDate, getBadgeClass, parseArticleContent } from "../utils.js";

// Reliable fallback images in case any external URL fails to load
const FALLBACK_COVER = "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80";
const FALLBACK_AVATAR = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80";

function commentItem(comment) {
  return `
    <div class="p-4 bg-gray-50/50 dark:bg-slate-900/40 border border-gray-100 dark:border-slate-850/60 rounded-xl flex gap-3.5">
      <img 
        src="${comment.avatar || FALLBACK_AVATAR}" 
        onerror="this.onerror=null;this.src='${FALLBACK_AVATAR}';" 
        class="w-8 h-8 rounded-full object-cover" 
      />
      <div class="flex-1 space-y-1">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-gray-950 dark:text-gray-200">${comment.authorName}</span>
          <span class="text-[10px] text-gray-400 font-mono">${comment.date}</span>
        </div>
        <p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">${comment.content}</p>
      </div>
    </div>`;
}

function relatedPostItem(post) {
  return `
    <div class="post-card group flex gap-3 cursor-pointer" data-id="${post.id}">
      <img 
        src="${post.coverImage || FALLBACK_COVER}" 
        onerror="this.onerror=null;this.src='${FALLBACK_COVER}';" 
        class="w-16 h-12 object-cover rounded-lg bg-gray-100 flex-shrink-0" 
      />
      <div class="flex-1 space-y-0.5 min-w-0">
        <span class="text-[10px] font-bold text-blue-600 uppercase tracking-wide block">${post.category}</span>
        <h4 class="text-xs font-bold text-gray-900 dark:text-white group-hover:text-blue-600 line-clamp-2 leading-snug transition-colors">${post.title}</h4>
      </div>
    </div>`;
}

/**
 * @param {object} post - the open article
 * @param {object[]} comments - comments belonging to this post
 * @param {object[]} relatedPosts - up to 3 same-category posts
 * @param {boolean} hasLiked - whether the current visitor already liked it
 */
export function renderDetailView(post, comments, relatedPosts, hasLiked) {
  return `
    <button id="btn-back" class="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-blue-600 transition-colors mb-6 cursor-pointer">${icon("ArrowLeft")} Back to Articles</button>
    <div class="space-y-6">
      <div class="flex flex-wrap gap-2 items-center">
        <span class="px-3 py-1 text-xs font-bold rounded-full border shadow-sm ${getBadgeClass(post.category)}">${post.category}</span>
        <span class="text-xs text-gray-400 font-mono">${post.readTime}</span>
      </div>
      <h1 class="font-sans text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white leading-tight">${post.title}</h1>
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 dark:border-slate-850 pb-6">
        <div class="flex items-center gap-3">
          <img 
            src="${post.author.avatar || FALLBACK_AVATAR}" 
            onerror="this.onerror=null;this.src='${FALLBACK_AVATAR}';" 
            class="w-10 h-10 rounded-full object-cover" 
          />
          <div>
            <p class="text-sm font-bold text-gray-900 dark:text-white">${post.author.name}</p>
            <p class="text-xs text-gray-400">${formatDate(post.publishDate)}</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <button id="like-btn" class="flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold transition-all shadow-sm ${hasLiked ? "bg-blue-600 border-blue-600 text-white" : "bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300"}">
            ${icon("ThumbsUp")} <span>${post.likes} Likes</span>
          </button>
          <button id="share-btn" class="p-2.5 rounded-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-500 hover:text-blue-600 transition-colors" title="Copy Link"><span id="share-status">${icon("Link")}</span></button>
        </div>
      </div>
      <div class="w-full aspect-[21/9] rounded-2xl overflow-hidden bg-gray-100 dark:bg-slate-950">
        <img 
          src="${post.coverImage || FALLBACK_COVER}" 
          onerror="this.onerror=null;this.src='${FALLBACK_COVER}';" 
          class="w-full h-full object-cover" 
        />
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4">
        <div class="lg:col-span-8 space-y-10">
          <div class="prose max-w-none text-justify">${parseArticleContent(post.content)}</div>
          <div class="p-6 bg-gray-50 dark:bg-slate-900 border border-gray-150 dark:border-slate-850 rounded-2xl flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <img 
              src="${post.author.avatar || FALLBACK_AVATAR}" 
              onerror="this.onerror=null;this.src='${FALLBACK_AVATAR}';" 
              class="w-16 h-16 rounded-full object-cover" 
            />
            <div class="space-y-2">
              <h4 class="text-sm font-bold text-gray-900 dark:text-white">Written by ${post.author.name}</h4>
              <p class="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">${post.author.bio}</p>
            </div>
          </div>
          <section class="border-t border-gray-100 dark:border-slate-800/80 pt-8">
            <h3 class="font-sans text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">${icon("MessageSquare", "w-5 h-5 text-blue-500")} Discussion (${comments.length})</h3>
            <form id="comment-form" class="space-y-4 mb-8 bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-850 p-5 rounded-2xl">
              <h4 class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Leave a comment</h4>
              <input type="text" id="comment-author-name" required placeholder="Your Name" class="block w-full px-3 py-2 border border-gray-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 text-xs focus:outline-none" />
              <textarea id="comment-text-body" required rows="3" placeholder="Share your thoughts..." class="block w-full px-3 py-2 border border-gray-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 text-xs focus:outline-none resize-none"></textarea>
              <button type="submit" class="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg shadow-sm">Post Comment</button>
            </form>
            <div class="space-y-4">
              ${comments.length === 0
                ? `<p class="text-xs text-gray-400 italic text-center py-6">No discussions yet.</p>`
                : comments.map(commentItem).join("")}
            </div>
          </section>
        </div>
        <div class="lg:col-span-4 space-y-6">
          <div class="p-6 bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-850 rounded-2xl">
            <h4 class="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4 border-l-4 border-blue-600 pl-3">Related Articles</h4>
            <div class="space-y-4">${relatedPosts.map(relatedPostItem).join("")}</div>
          </div>
        </div>
      </div>
    </div>`;
}