const filterButtons = Array.from(document.querySelectorAll<HTMLElement>("[data-filter]"));
const workCards = Array.from(document.querySelectorAll<HTMLElement>("[data-discipline]"));
const sortSelect = document.querySelector<HTMLSelectElement>("[data-sort]");
const worksList = document.querySelector<HTMLElement>("[data-works-list]");

const applyFilter = (filter: string) => {
  workCards.forEach((card) => {
    const discipline = card.getAttribute("data-discipline");
    const show = filter === "all" || discipline === filter;
    card.toggleAttribute("hidden", !show);
  });
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    applyFilter(button.getAttribute("data-filter") || "all");
  });
});

if (sortSelect && worksList) {
  sortSelect.addEventListener("change", () => {
    const cards = Array.from(worksList.children);

    cards.sort((first, second) => {
      const firstDate = first.getAttribute("data-date") || "";
      const secondDate = second.getAttribute("data-date") || "";

      return sortSelect.value === "oldest"
        ? firstDate.localeCompare(secondDate)
        : secondDate.localeCompare(firstDate);
    });

    cards.forEach((card) => worksList.appendChild(card));
  });
}
