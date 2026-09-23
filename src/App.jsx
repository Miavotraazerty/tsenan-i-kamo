import { useMemo, useState } from "react";
import monLogo from './assets/Logo.png';

const products = [
  {
    id: 1,
    name: "Panier ",
    price: 15.000,
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=85",
    category: "Paniers"
  },
  {
    id: 2,
    name: "Manga",
    price: 3.000,
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=700&q=85",
    category: "Fruits"
  },
  {
    id: 3,
    name: "Zavoka",
    price: 5.000,
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=700&q=85",
    category: "Légumes"
  },
  {
    id: 4,
    name: "karoty",
    price: 4.000,
    image: "https://images.unsplash.com/photo-1447175008436-170170753d52?auto=format&fit=crop&w=700&q=85",
    category: "Légumes"
  },
  {
    id: 5,
    name: "akondro",
    price: 2.000,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=85",
    category: "Fruits"
  }
];

function Logo() {
  return (
    <div className="logo">
      <div className="logo-mark">
        <img className="logoKely" src={monLogo} alt="Logo de mon application" />
      </div>
    </div>
  );
}

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [newsletter, setNewsletter] = useState("");
  const [message, setMessage] = useState("");

  const filteredProducts = useMemo(() => {
    const value = search.toLowerCase().trim();
    if (!value) return products;
    return products.filter((p) =>
      `${p.name} ${p.category}`.toLowerCase().includes(value)
    );
  }, [search]);

  const addToCart = (product) => {
    setCart((current) => [...current, product]);
    setMessage(`${product.name} ajouté au panier`);
    setTimeout(() => setMessage(""), 2200);
  };

  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  const subscribe = (e) => {
    e.preventDefault();
    if (!newsletter.trim()) return;
    setMessage("Merci ! Vous êtes inscrit à notre newsletter.");
    setNewsletter("");
    setTimeout(() => setMessage(""), 2500);
  };

  return (
    <div className="app">
      {message && <div className="toast">{message}</div>}

      <header className="header">
        <div className="header-inner">
          <a href="#accueil" className="brand" onClick={() => setMenuOpen(false)}>
            <Logo />
          </a>

          <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            ☰
          </button>

          <nav className={`nav ${menuOpen ? "open" : ""}`}>
            <a className="active" href="#accueil" onClick={() => setMenuOpen(false)}>ACCUEIL</a>
            <a href="#produits" onClick={() => setMenuOpen(false)}>NOS PRODUITS</a>
            <a href="#actus" onClick={() => setMenuOpen(false)}>ACTUS</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
          </nav>

          <div className="header-actions">
            <div className="search">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher"
              />
              <span>⌕</span>
            </div>
            <button className="icon-action" title="Compte">♙ <small>Compte</small></button>
            <button className="cart-action" title="Panier">
              🛒 <span className="cart-badge">{cart.length}</span>
              <small>Panier</small>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="accueil" className="hero">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <div className="hero-logo">
              <div className="logo-mark">
                <img className="logoBe" src={monLogo} alt="Logo de mon application" />
              </div>
            </div>
            <div className="hero-copy">
              <h2>" Mpiasabe vonton'anatra, eny an-tsena avy no manao mbay ilalana"</h2>
              <a href="#produits" className="primary-btn">DÉCOUVRIR NOS PANIERS</a>
            </div>
          </div>
        </section>

        <section id="produits" className="products-section container">
          <div className="section-heading">
            <div>
              <p className="eyebrow green">NOS PRODUITS</p>
            </div>
            <span>{filteredProducts.length} produit(s)</span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty">Aucun produit trouvé pour « {search} ».</div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={addToCart} />
              ))}
            </div>
          )}
        </section>

        <section id="actus" className="news-section container">
          <div className="section-heading">
            <div>
              <p className="eyebrow green">NOS ACTUALITÉS</p>
              <h2>Actualités & Recettes</h2>
            </div>
          </div>
          <div className="news-grid">
            <article className="news-card">
              <img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85" alt="Salade fraîche" />
              <div>
                <span>RECETTE</span>
                <h3>Recette de la Salade Malgache</h3>
                <p>Une idée simple, fraîche et colorée pour votre table.</p>
              </div>
            </article>
            <article className="news-card">
              <img src="https://images.unsplash.com/photo-1605027990121-cbae9e0642df?auto=format&fit=crop&w=900&q=85" alt="Mangues" />
              <div>
                <span>SAISON</span>
                <h3>La saison des mangues</h3>
                <p>Découvrez nos conseils pour choisir et conserver vos mangues.</p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer id="contact" className="footer">
        <div className="footer-inner">
          <div>
            <Logo />
            <p>Le marché frais de Madagascar, directement chez vous.</p>
          </div>
          <div>
            <h3>LIENS UTILES</h3>
            <a href="#produits">Produits</a>
            <a href="#actus">Actus</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <h3>SUIVEZ-NOUS</h3>
            <div className="socials"><span>f</span><span>𝕏</span><span>◎</span></div>
          </div>
          <div>
            <h3>MESSAGES</h3>
            <form onSubmit={subscribe} className="newsletter">
              <input
                value={newsletter}
                onChange={(e) => setNewsletter(e.target.value)}
                type="text"
                placeholder="ENVOYER UN MESSAGE"
              />
              <button type="submit">➤</button>
            </form>
          </div>
        </div>
        <div className="copyright">© 2026 Tsena'i Kamo — Tous droits réservés.</div>
      </footer>

      {cart.length > 0 && (
        <div className="floating-cart">
          <span>🛒 {cart.length} article(s)</span>
          <strong>{cartTotal.toFixed(2).replace(".", ",")} €</strong>
        </div>
      )}
    </div>
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <span>{product.category}</span>
      </div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <strong>{product.price.toFixed(3)} Ar / kg</strong>
        <button onClick={() => onAdd(product)}>AJOUTER AU PANIER</button>
      </div>
    </article>
  );
}

export default App;