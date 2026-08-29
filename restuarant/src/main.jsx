import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

/* ------------------------------ Icons ------------------------------ */

const CartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1.5" />
    <circle cx="19" cy="21" r="1.5" />
    <path d="M2 3h3l2.6 12.5a2 2 0 0 0 2 1.5h8.9a2 2 0 0 0 2-1.6L22 7H6" />
  </svg>
);

const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.5" y2="16.5" />
  </svg>
);

const ClockIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const StarIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z" />
  </svg>
);

const HeartIcon = ({ filled }) => (
  <svg width="18" height="18" viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"} stroke="currentColor"
    strokeWidth="2" strokeLinejoin="round">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
);

const GridIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
  </svg>
);

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 18l-6-6 6-6" />
  </svg>
);

/* ------------------------------ Data ------------------------------ */

const CATS = ["All", "Breakfast", "Lunch", "Treats", "Dessert", "Dinner"];

const DISHES = [
  { id: 1, name: "Pear & Orange", cat: "Breakfast", time: 20, rating: 4.8, price: 25, emoji: "🥞", tint: "#f6e3c5",
    desc: "As a rule, pancakes are served for breakfast with various sweet sauces, chocolate, berries, maple syrup. Pancakes were a very popular breakfast only in the USA and Colorado, but now pancakes enjoy breakfast all over the world." },
  { id: 2, name: "Meat & Mushrooms", cat: "Lunch", time: 30, rating: 5.0, price: 37, emoji: "🍖", tint: "#f3d9d0",
    desc: "Tender grilled meat with sautéed mushrooms and a rich cream sauce. A hearty lunch option served with roasted potatoes and fresh herbs." },
  { id: 3, name: "Egg & Bread", cat: "Breakfast", time: 10, rating: 4.7, price: 25, emoji: "🍳", tint: "#fdeecd",
    desc: "Classic toasted sourdough with a perfectly fried egg, avocado slices and cherry tomatoes. Simple, fresh and filling." },
  { id: 4, name: "Sweet pancake", cat: "Treats", time: 10, rating: 4.9, price: 13, emoji: "🫓", tint: "#f6e3d8",
    desc: "Fluffy pancakes dusted with powdered sugar, served with honey, fresh berries and a scoop of vanilla ice cream." },
  { id: 5, name: "Shrimp plate", cat: "Dinner", time: 25, rating: 4.6, price: 42, emoji: "🍤", tint: "#fbe0d6",
    desc: "Garlic butter shrimp with lemon zest, served over a light salad with olive oil and toasted seeds." },
  { id: 6, name: "Pasta cream", cat: "Dinner", time: 25, rating: 4.5, price: 31, emoji: "🍝", tint: "#f8e8c8",
    desc: "Creamy fettuccine with parmesan, cracked pepper and slow-cooked vegetables. Comfort food done right." },
  { id: 7, name: "Berry stack", cat: "Dessert", time: 15, rating: 4.8, price: 18, emoji: "🫐", tint: "#e3e0f2",
    desc: "Layered pancake stack with blueberry compote, mint and whipped mascarpone cream." },
  { id: 8, name: "Citrus treat", cat: "Dessert", time: 15, rating: 4.4, price: 16, emoji: "🍊", tint: "#ffe6c7",
    desc: "Light citrus cake with orange glaze and candied peel, paired with a scoop of sorbet." },
];

/* --------------------------- Components --------------------------- */

const BottomNav = () => (
  <nav className="bottom-nav">
    <button className="nav-btn active"><span className="dot" />Menu</button>
    <button className="nav-btn"><HeartIcon /></button>
    <button className="nav-btn"><GridIcon /></button>
    <button className="nav-btn"><UserIcon /></button>
  </nav>
);

const MenuScreen = ({ list, cat, setCat, query, setQuery, cart, onOpen }) => (
  <div className="screen">
    <header className="menu-header">
      <h1>Menu</h1>
      <button className="cart-btn" aria-label="Cart">
        <CartIcon />
        {cart > 0 && <span className="badge">{cart}</span>}
      </button>
    </header>

    <div className="search-wrap">
      <SearchIcon />
      <input placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
    </div>

    <div className="menu-body">
      <nav className="cats">
        {CATS.map((c) => (
          <button key={c} className={"cat-btn" + (c === cat ? " active" : "")}
            onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </nav>

      <div className="grid">
        {list.map((d) => (
          <button key={d.id} className="dish-card" onClick={() => onOpen(d.id)}>
            <div className="dish-img" style={{ background: d.tint }}>{d.emoji}</div>
            <div className="dish-info">
              <p className="dish-name">{d.name}</p>
              <div className="dish-meta">
                <span className="meta"><ClockIcon />{d.time} min</span>
                <span className="meta star"><StarIcon />{d.rating}</span>
              </div>
              <p className="dish-price">{d.price.toFixed(2)}$</p>
            </div>
          </button>
        ))}
        {list.length === 0 && <p className="empty">No dishes found 🍽️</p>}
      </div>
    </div>

    <BottomNav />
  </div>
);

const DetailScreen = ({ dish, recents, fav, onBack, onOpen, onFav, onAdd }) => (
  <div className="screen">
    <div className="detail-hero" style={{ background: dish.tint }}>
      <span>{dish.emoji}</span>
      <button className="float-btn back" onClick={onBack} aria-label="Back"><BackIcon /></button>
      <button className="float-btn cart" aria-label="Cart"><CartIcon /></button>
    </div>

    <div className="detail-body">
      <div className="detail-title-row">
        <h2>{dish.name}</h2>
        <span className="meta"><ClockIcon />{dish.time} min</span>
        <span className="meta star"><StarIcon />{dish.rating}</span>
      </div>
      <p className="price">{dish.price.toFixed(2)}$</p>
      <p className="desc">{dish.desc}</p>

      <h3 className="recent-title">Recently Viewed</h3>
      <div className="recent">
        {recents.map((d) => (
          <button key={d.id} className="recent-item" style={{ background: d.tint }}
            onClick={() => onOpen(d.id)}>
            {d.emoji}
          </button>
        ))}
      </div>

      <div className="cta-row">
        <button className={"fav-btn" + (fav ? " on" : "")} onClick={onFav} aria-label="Favorite">
          <HeartIcon filled={fav} />
        </button>
        <button className="add-btn" onClick={onAdd}>Add to cart</button>
      </div>
    </div>

    <BottomNav />
  </div>
);

/* ------------------------------- App ------------------------------- */

function App() {
  const [selected, setSelected] = useState(null);
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState(0);
  const [favs, setFavs] = useState([]);
  const [recent, setRecent] = useState([]);

  const openDish = (id) => {
    setSelected(id);
    setRecent((r) => [id, ...r.filter((x) => x !== id)].slice(0, 6));
  };

  const toggleFav = (id) =>
    setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const list = DISHES.filter(
    (d) =>
      (cat === "All" || d.cat === cat) &&
      d.name.toLowerCase().includes(query.toLowerCase())
  );

  const dish = DISHES.find((d) => d.id === selected);
  const recents = (recent.length ? recent : DISHES.map((d) => d.id))
    .filter((id) => id !== selected)
    .slice(0, 5)
    .map((id) => DISHES.find((d) => d.id === id));

  return (
    <div className="page">
      <div className="app">
        {!dish ? (
          <MenuScreen list={list} cat={cat} setCat={setCat}
            query={query} setQuery={setQuery} cart={cart} onOpen={openDish} />
        ) : (
          <DetailScreen dish={dish} recents={recents}
            fav={favs.includes(dish.id)}
            onBack={() => setSelected(null)}
            onOpen={openDish}
            onFav={() => toggleFav(dish.id)}
            onAdd={() => setCart((c) => c + 1)} />
        )}
      </div>
    </div>
  );
}

/* ---------------------------- Bootstrap ---------------------------- */

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);