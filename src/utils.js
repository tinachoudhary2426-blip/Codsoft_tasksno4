


export const formatDate = (isoString) =>
  new Date(isoString).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

/** Tailwind classes for a category pill, with a neutral fallback for unknown categories. */
export function getBadgeClass(category) {
  const badgeByCategory = {
    design: "bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400 border-teal-100 dark:border-teal-900/40",
    coding: "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border-blue-100 dark:border-blue-900/40",
    technology: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-100 dark:border-amber-900/40",
    productivity: "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border-purple-100 dark:border-purple-900/40"
  };
  const fallback = "bg-gray-50 text-gray-700 dark:bg-slate-900 dark:text-gray-400 border-gray-100 dark:border-slate-800";
  return badgeByCategory[category.toLowerCase()] || fallback;
}


export function parseInlineCode(text) {
  return text
    .split("`")
    .map((chunk, i) =>
      i % 2 === 1
        ? `<code class="px-1.5 py-0.5 font-mono text-xs bg-gray-100 dark:bg-slate-950 text-blue-600 dark:text-blue-400 rounded border border-gray-200/40 dark:border-slate-800/60">${chunk}</code>`
        : chunk
    )
    .join("");
}


 
export function parseArticleContent(content) {
  if (!content) return "";

  let html = "";
  let insideList = false;
  const closeListIfOpen = () => {
    if (insideList) {
      html += "</ul>";
      insideList = false;
    }
  };

  for (const rawLine of content.split("\n")) {
    const line = rawLine.trim();

    if (!line) {
      closeListIfOpen();
      continue;
    }

    if (line.startsWith("###")) {
      closeListIfOpen();
      html += `<h3 class="text-xl font-bold text-gray-900 dark:text-white mt-6 mb-3 tracking-tight">${line.replace("###", "").trim()}</h3>`;
      continue;
    }

    if (line.startsWith("* ") || line.startsWith("- ")) {
      if (!insideList) {
        html += `<ul class="list-disc pl-5 mb-4 text-gray-700 dark:text-gray-300 space-y-2">`;
        insideList = true;
      }
      html += `<li>${parseInlineCode(line.slice(2))}</li>`;
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      closeListIfOpen();
      const number = line.match(/^\d+/)[0];
      html += `<div class="flex gap-3 mb-4 text-gray-700 dark:text-gray-300 align-top">
        <span class="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-mono text-xs font-bold mt-0.5">${number}</span>
        <p class="flex-1 leading-relaxed">${parseInlineCode(line.replace(/^\d+\.\s/, ""))}</p>
      </div>`;
      continue;
    }

    if (line.startsWith("```")) continue; // fenced code markers: skip

    closeListIfOpen();
    html += `<p class="leading-relaxed text-gray-700 dark:text-gray-300 mb-4 text-justify">${parseInlineCode(line)}</p>`;
  }

  closeListIfOpen();
  return html;
}