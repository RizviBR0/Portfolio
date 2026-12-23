import { createRoot } from "react-dom/client";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { Estimate } from "./components/Estimate";

createRoot(document.getElementById("blog-nav")!).render(<Navbar />);
createRoot(document.getElementById("blog-footer")!).render(<Footer />);

const estimate = document.querySelector<HTMLElement>("[data-estimate]");
if (estimate) createRoot(estimate).render(<Estimate hours={Number(estimate.dataset.estimate)} />);

const tools = document.querySelector<HTMLElement>(".post-tools");
if (tools) {
  const search = tools.querySelector("input")!;
  const topics = tools.querySelectorAll("button");
  const cards = document.querySelectorAll<HTMLAnchorElement>(".library .post-card");
  const status = document.querySelector<HTMLElement>(".post-status")!;
  const reset = document.querySelector<HTMLButtonElement>(".reset-search")!;
  let topic = "";

  function filter() {
    const query = search.value.trim().toLowerCase();
    const terms = query.split(/\s+/);
    let count = 0;
    for (const card of cards) {
      const text = [card.dataset.topic, card.querySelector(".post-title")?.textContent, card.dataset.description]
        .join(" ").toLowerCase();
      // The featured story already has a large cover above the unfiltered grid.
      card.hidden = (!topic && !query && card.hasAttribute("data-featured"))
        || Boolean(topic && card.dataset.topic !== topic) || !terms.every(term => text.includes(term));
      if (!card.hidden) count++;
    }
    for (const button of topics) button.setAttribute("aria-pressed", String(button.dataset.filter === topic));
    reset.hidden = count > 0;
    status.classList.toggle("sr-only", count > 0);
    status.textContent = count ? count + (count === 1 ? " post" : " posts") : "No posts match your search.";
  }

  tools.hidden = false;
  search.addEventListener("input", filter);
  topics.forEach(button => button.addEventListener("click", () => {
    topic = button.dataset.filter ?? "";
    filter();
  }));
  reset.addEventListener("click", () => {
    topic = search.value = "";
    filter();
    search.focus();
  });
  filter();
}

const contents = document.querySelector<HTMLDetailsElement>(".contents details");
contents?.addEventListener("click", event => {
  if (event.target instanceof HTMLAnchorElement) contents.open = false;
});
