const menuItems = {
  coffee: [
    {
      name: "Maple Cortado",
      price: "$5",
      description: "Double espresso, steamed milk, dark maple, and a quiet pinch of sea salt.",
      tag: "Signature"
    },
    {
      name: "Cardamom Latte",
      price: "$6",
      description: "House syrup, espresso, and velvet milk with a clean spice finish.",
      tag: "Seasonal"
    },
    {
      name: "Honey Oat Cold Brew",
      price: "$6",
      description: "Slow-steeped cold brew shaken with oat milk and wildflower honey.",
      tag: "Iced"
    }
  ],
  bakery: [
    {
      name: "Pear Galette",
      price: "$7",
      description: "Flaky pastry, roasted pear, almond cream, and lemon sugar.",
      tag: "Morning bake"
    },
    {
      name: "Miso Chocolate Cookie",
      price: "$4",
      description: "Brown butter dough, dark chocolate, and a savory snap of white miso.",
      tag: "Best seller"
    },
    {
      name: "Cheddar Herb Scone",
      price: "$5",
      description: "Sharp cheddar, scallion, parsley, and cracked black pepper.",
      tag: "Savory"
    }
  ],
  lunch: [
    {
      name: "Jammy Egg Toast",
      price: "$10",
      description: "Seeded sourdough, soft egg, chile crisp, herbs, and cultured butter.",
      tag: "Until 2 PM"
    },
    {
      name: "Market Greens",
      price: "$12",
      description: "Tender greens, roasted squash, apple, hazelnut, and cider vinaigrette.",
      tag: "Fresh"
    },
    {
      name: "Tomato Soup",
      price: "$9",
      description: "Roasted tomato, basil oil, and a grilled sourdough baton.",
      tag: "Comfort"
    }
  ]
};

const menuGrid = document.querySelector("#menuGrid");
const tabButtons = document.querySelectorAll(".tab-button");
const siteHeader = document.querySelector(".site-header");
const orderForm = document.querySelector("#orderForm");
const formNote = document.querySelector("#formNote");

function renderMenu(category) {
  menuGrid.innerHTML = menuItems[category]
    .map(
      (item) => `
        <article class="menu-item">
          <div class="menu-item-top">
            <h3>${item.name}</h3>
            <span class="price">${item.price}</span>
          </div>
          <p>${item.description}</p>
          <span class="tag">${item.tag}</span>
        </article>
      `
    )
    .join("");
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((tab) => {
      tab.classList.remove("active");
      tab.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    renderMenu(button.dataset.menu);
  });
});

window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 24);
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(orderForm);
  formNote.textContent = `${data.get("drink")} pickup set for ${data.get("pickup").toLowerCase()}.`;
});

renderMenu("coffee");
