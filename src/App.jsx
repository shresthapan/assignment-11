import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart") || "[]"));
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem("wish") || "[]"));
  const [showCart, setShowCart] = useState(false);
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(1);
  const perPage = 8;

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("fail");
        setProducts(await res.json());
      } catch (e) { setError("API cholche na! Internet check kor."); }
      setLoading(false);
    };
    load();
  }, []);

  useEffect(() => { localStorage.setItem("cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("wish", JSON.stringify(wishlist)); }, [wishlist]);

  const categories = ["all", ...new Set(products.map(p => p.category))];

  let filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === "all" || p.category === category)
  );
  if (sort === "low") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "high") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === "rating") filtered = [...filtered].sort((a, b) => b.rating.rate - a.rating.rate);

  const totalPages = Math.ceil(filtered.length / perPage);
  const show = filtered.slice((page - 1) * perPage, page * perPage);

  const addToCart = (p) => {
    const f = cart.find(c => c.id === p.id);
    if (f) setCart(cart.map(c => c.id === p.id ? { ...c, qty: c.qty + 1 } : c));
    else setCart([...cart, { ...p, qty: 1 }]);
  };
  const removeFromCart = (id) => setCart(cart.filter(c => c.id !== id));
  const toggleWish = (p) => {
    if (wishlist.find(w => w.id === p.id)) setWishlist(wishlist.filter(w => w.id !== p.id));
    else setWishlist([...wishlist, p]);
  };
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);

  return (
    <div className="wrap">
      <header>
        <h1>🛍️ My Shop</h1>
        <div>
          <button onClick={() => setShowCart(!showCart)}>🛒 Cart ({cart.reduce((s, c) => s + c.qty, 0)}) - ${total.toFixed(2)}</button>
        </div>
      </header>

      <div className="filters">
        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="🔍 Search product..." />
        <select value={category} onChange={e => { setCategory(e.target.value); setPage(1); }}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="">Sort By</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {loading && <p>⏳ Loading products...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && !error && filtered.length === 0 && <p>No products found!</p>}

      <div className="grid">
        {show.map(p => (
          <div key={p.id} className="card">
            <img src={p.image} alt={p.title} onClick={() => setSelected(p)} />
            <h3>{p.title.slice(0, 40)}...</h3>
            <p className="cat">{p.category}</p>
            <p>⭐ {p.rating.rate} ({p.rating.count})</p>
            <h3>${p.price}</h3>
            <div className="btns">
              <button onClick={() => addToCart(p)}>Add to Cart</button>
              <button onClick={() => toggleWish(p)} className={wishlist.find(w => w.id === p.id) ? "fav" : ""}>
                {wishlist.find(w => w.id === p.id) ? "❤️" : "🤍"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="page">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
          <span>Page {page} / {totalPages}</span>
          <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}

      {showCart && (
        <div className="modal"><div className="modal-box">
          <button className="close" onClick={() => setShowCart(false)}>X</button>
          <h2>🛒 Your Cart</h2>
          {cart.length === 0 && <p>Cart is empty</p>}
          {cart.map(c => (
            <div key={c.id} className="cart-row">
              <img src={c.image} alt="" /><span>{c.title.slice(0, 30)}...</span>
              <span>${c.price} x {c.qty}</span>
              <button onClick={() => removeFromCart(c.id)}>Remove</button>
            </div>
          ))}
          <h3>Total: ${total.toFixed(2)}</h3>
          {cart.length > 0 && <button className="checkout" onClick={() => { alert("Order placed!"); setCart([]); setShowCart(false); }}>Checkout</button>}
        </div></div>
      )}

      {selected && (
        <div className="modal"><div className="modal-box">
          <button className="close" onClick={() => setSelected(null)}>X</button>
          <h2>{selected.title}</h2>
          <img src={selected.image} alt="" />
          <p><b>Category:</b> {selected.category} | ⭐ {selected.rating.rate}</p>
          <p>{selected.description}</p>
          <h3>${selected.price}</h3>
          <button className="checkout" onClick={() => { addToCart(selected); setSelected(null); }}>Add to Cart</button>
        </div></div>
      )}
    </div>
  );
}