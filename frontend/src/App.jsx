import { useMemo, useState, useEffect } from "react";
import { obtenirProduits } from "./pages/Produits";
import { Logo } from "./pages/Logo";
import { Header } from "./pages/Header";
import monLogo from './assets/Logo.png';

function App() {
  // Les états de notre application
  const [panier, definirPanier] = useState([]);
  const [recherche, definirRecherche] = useState("");
  const [produits, definirProduits] = useState([]);
  const [chargement, definirChargement] = useState(true);
  const [erreur, definirErreur] = useState("");
  const [messageNewsletter, definirMessageNewsletter] = useState("");
  const [notification, definirNotification] = useState("");

  useEffect(() => {
    const chargerProduits = async () => {
        try {
            const donnees = await obtenirProduits();
            definirProduits(donnees);
        } catch (error) {
            console.error(error);
            definirErreur("Impossible de charger les produits.");
        } finally {
            definirChargement(false);
        }
    };
    chargerProduits();
}, []);
  // Filtrer les produits selon la recherche
const produitsFiltres = useMemo(() => {
    const valeurRecherche = recherche.toLowerCase().trim();
    if (!valeurRecherche) return produits;
    return produits.filter((produit) =>
        `${produit.nom} ${produit.categorie}`
            .toLowerCase()
            .includes(valeurRecherche)
    );
}, [recherche, produits]);

  // Ajouter un produit au panier
  const ajouterAuPanier = (produit) => {
    definirPanier((panierActuel) => [...panierActuel, produit]);
    definirNotification(`${produit.nom} ajouté au panier`);
    setTimeout(() => definirNotification(""), 2200);
  };

  // Calculer le prix total du panier
  const totalPanier = panier.reduce(
    (total, article) => total + article.prix,
    0
  );

  // Envoyer le message de la newsletter
  const envoyerMessage = (evenement) => {
    evenement.preventDefault();
    if (!messageNewsletter.trim()) return;
    definirNotification("Merci ! Vous êtes inscrit à notre newsletter.");
    definirMessageNewsletter("");
    setTimeout(() => definirNotification(""), 2500);
  };

  return (
    <div className="app">
      {notification && (
        <div className="toast">{notification}</div>
      )}
      <Header recherche={recherche} definirRecherche={definirRecherche} panier={panier} />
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
              <h2>
                " Mpiasabe vonton'anatra, eny an-tsena avy no manao mbay ilalana"
              </h2>
              <a href="#produits" className="primary-btn">
                DÉCOUVRIR NOS PANIERS
              </a>
            </div>
          </div>
        </section>
        <section id="produits" className="products-section container">
          <div className="section-heading">
            <div>
              <p className="eyebrow green">NOS PRODUITS</p>
            </div>
            <span>{produitsFiltres.length} produit(s)</span>
          </div>
          {chargement ? (
              <p>Chargement des produits...</p>
          ) : erreur ? (
              <p>{erreur}</p>
          ) : produitsFiltres.length === 0 ? (
              <div className="empty">
                  Aucun produit trouvé pour « {recherche} ».
              </div>
          ) : (
              <div className="product-grid">
                  {produitsFiltres.map((produit) => (
                      <CarteProduit
                          key={produit.id}
                          produit={produit}
                          ajouterAuPanier={ajouterAuPanier}
                      />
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
              <img
                src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"
                alt="Salade fraîche"
              />
              <div>
                <span>RECETTE</span>
                <h3>Recette de la Salade Malgache</h3>
                <p>Une idée simple, fraîche et colorée pour votre table.</p>
              </div>
            </article>
            <article className="news-card">
              <img
                src="https://images.unsplash.com/photo-1605027990121-cbae9e0642df?auto=format&fit=crop&w=900&q=85"
                alt="Mangues"
              />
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
  {/* Partie principale */}
  <div className="footer-main">
    {/* Présentation */}
    <div className="footer-column footer-about">
      <Logo />
      <p>
        Votre marché de proximité en ligne.
        Nous vous proposons des produits frais,
        de qualité et sélectionnés avec soin.
      </p>
      <div className="footer-socials">
        <a href="#" aria-label="Facebook">f</a>
        <a href="#" aria-label="X">𝕏</a>
        <a href="#" aria-label="Instagram">◎</a>
      </div>
    </div>
    {/* Navigation */}
    <div className="footer-column">
      <h3>Navigation</h3>
      <a href="#accueil">Accueil</a>
      <a href="#produits">Nos produits</a>
      <a href="#actus">Actualités</a>
      <a href="#contact">Contact</a>
    </div>
    {/* Informations */}
    <div className="footer-column">
      <h3>Informations</h3>
      <a href="#produits">Nos paniers</a>
      <a href="#actus">Nos recettes</a>
      <a href="#contact">À propos</a>
      <a href="#contact">Conditions d'utilisation</a>
    </div>
    {/* Newsletter */}
    <div className="footer-column footer-newsletter">
      <h3>Restons en contact !</h3>
      <p>
        Inscrivez-vous pour découvrir nos nouveautés
        et recevoir nos actualités.
      </p>
      <form onSubmit={envoyerMessage} className="newsletter">
        <input
          type="text"
          value={messageNewsletter}
          onChange={(evenement) =>
            definirMessageNewsletter(evenement.target.value)
          }
          placeholder="Votre adresse e-mail"
        />
        <button type="submit" aria-label="Envoyer">
          ➤
        </button>
      </form>
    </div>
  </div>
  {/* Barre inférieure */}
  <div className="footer-bottom">
    <p>© 2026 Tsena'i Kamo. Tous droits réservés.</p>
    <p>
      Fait avec ❤️ à Madagascar
    </p>
  </div>
</footer>

      {panier.length > 0 && (
        <div className="floating-cart">
          <span>🛒 {panier.length} article(s)</span>
          <strong>
            {totalPanier.toFixed(2).replace(".", ",")} €
          </strong>
        </div>
      )}
    </div>
  );
}

// Composant pour afficher chaque produit
function CarteProduit({ produit, ajouterAuPanier }) {
    return (
        <article className="product-card">
            <div className="product-image">
                <img src={produit.image} alt={produit.nom} />
                <span>{produit.categorie}</span>
            </div>
            <div className="product-body">
                <h3>{produit.nom}</h3>
                <strong>
                    {Number(produit.prix).toLocaleString("fr-FR")} Ar / kg
                </strong>
                <button onClick={() => ajouterAuPanier(produit)}>
                    AJOUTER AU PANIER
                </button>
            </div>
        </article>
    );
}

export default App;
