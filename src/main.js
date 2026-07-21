
import { state } from "./state.js";
import { getAppShellHTML } from "./templates/appShell.js";
import { setupEvents } from "./events.js";
import { renderApp } from "./render.js";

document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.toggle("dark", state.theme === "dark");
  document.getElementById("root").innerHTML = getAppShellHTML(state.theme);

  setupEvents();
  renderApp();
});