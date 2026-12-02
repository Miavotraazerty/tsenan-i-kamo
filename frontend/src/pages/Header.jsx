import { useState } from "react";
import { Logo } from "./Logo";

export function Header({ recherche, definirRecherche, panier }) {
    const [menuOuvert, definirMenuOuvert] = useState(false);
    return (
        <header className="header">
            <div className="header-inner">
                <a href="#accueil" className="brand"
                    onClick={() => definirMenuOuvert(false)}>
                    <Logo />
                </a>
                <button
                    className="mobile-toggle"
                    onClick={() => definirMenuOuvert(!menuOuvert)}
                    aria-label="Menu"
                >
                    ☰
                </button>
                <nav className={`nav ${menuOuvert ? "open" : ""}`}>
                    <a className="active" href="#accueil"
                        onClick={() => definirMenuOuvert(false)}>
                        ACCUEIL
                    </a>
                    <a href="#produits"
                        onClick={() => definirMenuOuvert(false)}>
                        NOS PRODUITS
                    </a>
                    <a href="#actus"
                        onClick={() => definirMenuOuvert(false)}>
                        ACTUS
                    </a>
                    <a href="#contact"
                        onClick={() => definirMenuOuvert(false)}>
                        CONTACT
                    </a>
                </nav>
                <div className="header-actions">
                    <div className="search">
                        <input
                            value={recherche}
                            onChange={(evenement) =>
                                definirRecherche(evenement.target.value)
                            }
                            placeholder="Rechercher"
                        />
                        <span>⌕</span>
                    </div>
                    <button className="icon-action" title="Compte">
                        ♙ <small>Compte</small>
                    </button>
                    <button className="cart-action" title="Panier">
                        🛒 <span className="cart-badge">{panier.length}</span>
                        <small>Panier</small>
                    </button>
                </div>
            </div>
        </header>
    );
}