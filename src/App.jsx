import "./App.css";

const menuSections = [
  {
    title: "Breakfast",
    items: [
      { name: "Egg (omelet, scrambled, sandwich)", price: 290 },
      { name: "Special Chechebsa", price: 350 },
      { name: "Fetira", price: 320 },
      { name: "Foul", price: 250 },
      { name: "Special Ful", price: 350 },
      { name: "Firfir", price: 290 },
      { name: "Croissant Egg Sandwich", price: 350 },
      { name: "Cheese Omelet", price: 350 },
    ],
  },
  {
    title: "Wraps & Snacks",
    items: [
      { name: "Vegetable Wrap", price: 350 },
      { name: "Beef Mortadella & Cheese Wrap", price: 490 },
      { name: "Pulled Beef Wrap", price: 490 },
      { name: "Chicken Wrap", price: 520 },
      { name: "Beef Sambusa (3 pcs)", price: 330 },
      { name: "Lentil Sambusa (3 pcs)", price: 290 },
      { name: "Spring Roll (3 pcs)", price: 290 },
      { name: "French Fries", price: 250 },
    ],
  },
  {
    title: "Burger & Sandwich",
    items: [
      { name: "Beef Burger", price: 450 },
      { name: "Cheese Burger", price: 530 },
      { name: "Crispy Chicken Burger", price: 580 },
      { name: "Special Beef Burger", price: 580 },
      { name: "Club Sandwich", price: 520 },
      { name: "Crispy Chicken Sandwich", price: 650 },
      { name: "Fish Cutlet Sandwich", price: 550 },
      { name: "Tuna Sandwich", price: 420 },
      { name: "Vegetable Sandwich", price: 350 },
      { name: "Avocado Sandwich", price: 350 },
    ],
  },
  {
    title: "Pasta",
    subtitle: "Spaghetti, penne, or tagliatelle",
    items: [
      { name: "Tomato Sauce", price: 350 },
      { name: "Arrabbiata", price: 350 },
      { name: "Bolognese Sauce", price: 380 },
      { name: "Pesto", price: 350 },
      { name: "Vegetable", price: 300 },
      { name: "Tuna", price: 380 },
      { name: "Carbonara Sauce", price: 550 },
      { name: "Cream Sauce", price: 480 },
      { name: "Lasagna", price: 580 },
      { name: "Ravioli", price: 580 },
      { name: "Alfredo Chicken Pasta", price: 580 },
    ],
  },
  {
    title: "Fish",
    subtitle:
      "Accompaniments: roasted potatoes, mashed potatoes, or rice with roasted vegetables",
    items: [
      { name: "Grilled Nile Perch", price: 900 },
      { name: "Fish Cutlet", price: 650 },
      { name: "Fish Goulash", price: 650 },
      { name: "Fish Sizzling", price: 760 },
    ],
  },
  {
    title: "Beef",
    items: [
      { name: "Pepper Steak", price: 750 },
      { name: "Roasted Beef", price: 750 },
      { name: "Beef Sizzling", price: 760 },
      { name: "Beef Kebab", price: 780 },
    ],
  },
  {
    title: "Chicken",
    items: [
      { name: "Half Roasted Chicken", price: 1200 },
      { name: "Grilled Chicken", price: 1200 },
      { name: "Chicken Sizzling", price: 1240 },
      { name: "Chicken Kebab", price: 1160 },
    ],
  },
  {
    title: "Salad",
    items: [
      { name: "Mixed Green Salad", price: 380 },
      { name: "Avocado Salad", price: 380 },
      { name: "Chicken Caesar Salad", price: 580 },
      { name: "Tuna Salad", price: 540 },
    ],
  },
  {
    title: "Soup",
    items: [
      { name: "Tomato Soup", price: 250 },
      { name: "Minestrone", price: 250 },
      { name: "Chicken Cream Soup", price: 350 },
    ],
  },
  {
    title: "Fresh Juices",
    items: [
      { name: "Seasonal Fresh Juice", price: 180 },
      { name: "Mixed Juice", price: 200 },
    ],
  },
  {
    title: "Shakes (Ice Cream & Milk)",
    items: [
      { name: "Vanilla Milk Shake", price: 250 },
      { name: "Strawberry Shake", price: 250 },
      { name: "Chocolate Milk Shake", price: 250 },
    ],
  },
  {
    title: "Soft Drinks",
    items: [
      { name: "Soft Drink", price: 90 },
      { name: "Sparkling Water", price: 90 },
      { name: "Water (0.6 liter)", price: 50 },
    ],
  },
];

const packageMenus = [
  {
    title: "Vegetarian",
    price: 350,
    includes: ["Soup", "Salad", "Vegetables", "Served with bread"],
  },
  {
    title: "National",
    price: 450,
    includes: [
      "Soup",
      "Salad",
      "Vegetable",
      "Rice",
      "Three-kind national",
      "Served with injera and bread",
    ],
  },
  {
    title: "European",
    price: 580,
    includes: [
      "Soup",
      "Salad",
      "Vegetable",
      "Pasta",
      "Rice",
      "Fish",
      "Served with bread",
    ],
  },
];

const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function App() {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero-overlay"></div>
        <p className="eyebrow brand-name">Metro Catering</p>
        <h1> Menu</h1>

        <div className="hero-meta">
          <span>{menuSections.length} sections</span>
          <span>{packageMenus.length} combo packages</span>
        </div>
      </header>

      <nav className="quick-nav" aria-label="Menu categories">
        {menuSections.map((section) => (
          <a
            key={section.title}
            href={`#${slugify(section.title)}`}
            className="nav-chip"
          >
            {section.title}
          </a>
        ))}
      </nav>

      <section className="package-grid">
        {packageMenus.map((pack) => (
          <article key={pack.title} className="menu-card package-card">
            <div className="card-head">
              <h2>{pack.title}</h2>
              <span className="price-tag">{pack.price.toFixed(2)}</span>
            </div>
            <ul className="includes-list">
              {pack.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="menu-grid">
        {menuSections.map((section) => (
          <article
            key={section.title}
            id={slugify(section.title)}
            className="menu-card"
          >
            <div className="card-head">
              <h2>{section.title}</h2>
              {section.subtitle && (
                <p className="section-subtitle">{section.subtitle}</p>
              )}
            </div>
            <ul className="item-list">
              {section.items.map((item) => (
                <li key={item.name} className="item-row">
                  <span className="item-name">{item.name}</span>
                  <span className="dots" aria-hidden="true"></span>
                  <span className="item-price">{item.price.toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </div>
  );
}

export default App;
