// Home page: show how far you really read (saved by the reader in this browser).
import { loadProgress } from "./storage.js";

const label = document.querySelector("#reading-label");
const bar = document.querySelector("#reading-progress");
const progress = loadProgress("alice");

if (progress) {
  label.textContent = `${progress.percent} % read`;
  bar.value = progress.percent;
  bar.textContent = `${progress.percent} %`;
}
