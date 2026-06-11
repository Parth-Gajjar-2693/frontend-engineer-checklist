const container = document.getElementById("checklist-container");

checklistData.forEach((section) => {
  const card = document.createElement("div");

  card.className = "section";

  card.innerHTML = `
    <div class="section-header">
      <div>
        <div class="section-title">${section.category}</div>
        <div class="section-count">
          ${section.items.length} items
        </div>
      </div>

      <span class="accordion-icon">▼</span>
    </div>

    <div class="items">
      ${section.items
        .map(
          (item, index) => `
            <label class="item">
              <div class="item-header">
                <input
                  type="checkbox"
                  id="${section.category}-${index}"
                />

                <div class="item-content">
                  <span class="item-title">
                    ${item.title}
                  </span>

                  <p class="item-description">
                    ${item.description}
                  </p>
                </div>
              </div>
            </label>
          `
        )
        .join("")}
    </div>
  `;

  container.appendChild(card);
});


// =====================================
// ACCORDION FUNCTIONALITY
// =====================================

document.querySelectorAll(".section-header").forEach((header) => {
  header.addEventListener("click", () => {
    const currentSection = header.parentElement;

    document.querySelectorAll(".section").forEach((section) => {
      if (section !== currentSection) {
        section.classList.remove("active");
      }
    });

    currentSection.classList.toggle("active");
  });
});

const firstSection = document.querySelector(".section");

if (firstSection) {
  firstSection.classList.add("active");
}