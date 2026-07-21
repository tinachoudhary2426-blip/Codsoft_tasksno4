
import { INITIAL_POSTS, INITIAL_COMMENTS, PRESET_IMAGES } from "./data.js";

const readJSON = (key, fallback) => {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : fallback;
};

export const state = {
  posts: readJSON("chronicle_posts", INITIAL_POSTS),
  comments: readJSON("chronicle_comments", INITIAL_COMMENTS),
  likedPostIds: readJSON("chronicle_liked_posts", []),

  // filters + view
  category: "All",
  tag: null,
  search: "",
  sort: "date",
  activePostId: null,

  // pagination
  currentPage: 1,
  postsPerPage: 4,

  // misc UI state
  theme: localStorage.getItem("chronicle_theme") || "light",
  selectedCoverUrl: PRESET_IMAGES[0].url
};

export function saveState() {
  localStorage.setItem("chronicle_posts", JSON.stringify(state.posts));
  localStorage.setItem("chronicle_comments", JSON.stringify(state.comments));
  localStorage.setItem("chronicle_liked_posts", JSON.stringify(state.likedPostIds));
}
