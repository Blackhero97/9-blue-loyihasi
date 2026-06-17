let products = [
  {
    id: "1",
    img: "images/1.png",
    rating: "⭐ 4.8 (1.345)",
    nomi: "Macbook Pro M1 Pro 14 512GB",
    narxi: "$180–$220",
    category: "laptop",
  },
  {
    id: "2",
    img: "images/2.png",
    rating: "⭐ 4.8 (1.345)",
    nomi: "iPad Pro 11 M2 256GB Wi-Fi",
    narxi: "$95–$130",
    category: "tablet",
  },
  {
    id: "3",
    img: "images/3.png",
    rating: "⭐ 4.8 (1.345)",
    nomi: "Sony WH-1000XM5 Wireless Noise Cancelling",
    narxi: "$28–$45",
    category: "headphones",
  },
  {
    id: "4",
    img: "images/4.png",
    rating: "⭐ 4.8 (1.345)",
    nomi: "Anker 26800mAh Portable Charger PowerBankg",
    narxi: "$18–$32",
    category: "powerbank",
  },
];
function CreateCard(data = products) {
  let cards = document.querySelector(".cards");
  let card = data.map((e) => {
    return `
        <div class="card">
          <img src=${e.img} alt="" />
          <span>${e.rating}</span>
          <h4>${e.nomi}</h4>
          <span>Price</span>
          <h5>${e.narxi}</h5>
          <button>Import Product</button>
        </div>
    `;
  });
  cards.innerHTML = card.join("");
}
CreateCard();
