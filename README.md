# ALY & CONDE Services : boutique en ligne

Projet final du cours 8WEB101, Conception et programmation Web.
Université du Québec à Chicoutimi (UQAC), automne 2026.

Site en ligne : https://alymagas224.github.io/Aly-magas-conde-services/

Dépôt : https://github.com/AlyMagas224/Aly-magas-conde-services

## Équipe

| Membre Rôle principal Contributions
| Aly Magassouba 
| Mamadou Saliou Conde 
| Abdoul Karim Souare 

## Description

ALY & CONDE Services est une boutique en ligne de matériel informatique (ordinateurs, accessoires) et de services numériques (installation, dépannage, création de site, formation). Le visiteur parcourt le catalogue, remplit un panier, crée un compte, passe commande et retrouve son historique.

Le projet couvre toute la chaîne du cours : conception, structure HTML, style CSS, interactivité JavaScript, enregistrement des données avec Supabase et publication avec GitHub Pages. La conception (arborescence, parcours, choix de design) est décrite dans [docs/conception.md](docs/conception.md).

Codes promotionnels de test :

| Code | Effet |
|---|---|
| `BIENVENUE10` | 10 % de rabais, sans minimum |
| `MAGAS15` | 15 % de rabais dès 100 $ d'achats |
| `LIVRAISON` | Livraison offerte |

## Fonctionnalités

- Catalogue de 22 articles en 3 catégories (ordinateurs et écrans, accessoires, services), avec photos.
- Recherche sans tenir compte des accents, filtres par catégorie et disponibilité, tri par prix ou par nom. Les filtres sont conservés dans l'adresse, ce qui rend le lien partageable.
- Fiche article : description, caractéristiques, disponibilité, quantité et articles de la même catégorie.
- Panier conservé après fermeture de l'onglet, avec quantités plafonnées au stock.
- Commande avec formulaire validé (courriel, téléphone, code postal du Québec), deux modes de paiement et confirmation avec numéro de commande.
- Compte : inscription, connexion, historique des commandes et favoris.
- Gestion des stocks : badges « En stock », « Plus que N » et « Rupture ».
- Formulaire de contact avec questions fréquentes.
- Accessibilité : navigation au clavier, lien d'évitement, libellés `aria`, affichage adapté aux téléphones.

Fonctionnalité supplémentaire choisie par l'équipe : les codes promotionnels. Un code saisi au panier est vérifié, applique son rabais (pourcentage ou livraison offerte, avec un minimum d'achat possible), puis est revérifié à la commande. En mode Supabase, la vérification et le calcul se font côté serveur (fonctions SQL `validate_promo` et `place_order`) : un visiteur ne peut pas modifier un prix depuis son navigateur.

### Règles de calcul

| Élément | Règle |
|---|---|
| Rabais | Pourcentage du sous-total si le minimum d'achat du code est atteint |
| Livraison | 9,99 $ sous 100 $ (après rabais), offerte sinon, aucune pour des services seulement |
| Taxes | TPS 5 % et TVQ 9,975 % sur (sous-total moins rabais plus livraison) |
| Arrondis | Calculés en cents (nombres entiers) pour éviter les erreurs de décimales |

Les paramètres se modifient dans `js/config.js` et, en mode Supabase, dans `sql/schema.sql`.

## Structure du projet

```text
Aly-magas-conde-services/
├── index.html          Accueil
├── boutique.html       Catalogue (recherche, filtres, tri)
├── produit.html        Fiche article (produit.html?id=...)
├── panier.html         Panier et code promotionnel
├── commande.html       Commande et confirmation
├── compte.html         Connexion, inscription, commandes, favoris
├── contact.html        Contact et questions fréquentes
├── assets/             Photos des produits et image d'accueil
├── css/
│   ├── base.css        Variables, typographie, boutons, formulaires, en-tête, pied de page
│   ├── components.css  Cartes, badges, quantité, récapitulatif, notifications
│   └── pages.css       Mises en page propres à chaque page
├── js/
│   ├── config.js       Paramètres (coordonnées, Supabase, taxes)
│   ├── catalogue.js    Produits et codes promo du mode démonstration
│   ├── utils.js        Outils : DOM, formats, stockage, notifications
│   ├── pricing.js      Calcul des montants (fonction pure, en cents)
│   ├── data.js         Accès aux données : adaptateur local ou Supabase
│   ├── cart.js         Panier (localStorage)
│   ├── components.js   Carte produit, quantité, favoris
│   ├── layout.js       En-tête, pied de page, démarrage des pages
│   └── pages/          Un script par page (home, shop, product, cart-page, checkout, account, contact)
├── sql/
│   └── schema.sql      Tables, sécurité RLS, fonctions, données de départ
└── docs/
    └── conception.md   Conception, arborescence, choix de design
```

Conventions : noms de fichiers en minuscules, commentaires en français en tête de chaque fichier, une responsabilité par fichier. Seul `data.js` sait d'où viennent les données, ce qui permet de passer du mode démonstration à Supabase sans modifier les pages.

## Modèle de données (Supabase)

```mermaid
erDiagram
    products ||--o{ favorites : "est aimé"
    products ||--o{ order_items : "est acheté"
    orders ||--|{ order_items : "contient"

    products {
        text id PK
        text name
        text category
        text kind "produit ou service"
        numeric price
        int stock "null pour un service"
        bool featured
    }
    favorites {
        uuid user_id PK
        text product_id PK
    }
    orders {
        uuid id PK
        text number UK
        uuid user_id FK
        numeric subtotal
        numeric discount
        numeric shipping
        numeric tps
        numeric tvq
        numeric total
        text promo_code
        text payment_method
        jsonb customer
    }
    order_items {
        bigint id PK
        uuid order_id FK
        text product_id FK
        text name
        numeric unit_price
        int quantity
    }
    promo_codes {
        text code PK
        text kind
        numeric value
        numeric min_subtotal
    }
    contact_messages {
        bigint id PK
        text name
        text email
        text subject
        text message
    }
```
### Stockage des photos (Supabase Storage)

Le fichier `sql/storage.sql` crée un bucket public nommé `produits`, limité à 5 Mo par fichier et aux formats JPEG, PNG et WebP. Il est en lecture publique, car les photos s'affichent pour tous les visiteurs. Aucune politique d'écriture n'est créée : le public ne peut ni ajouter ni supprimer de fichiers, les téléversements se font seulement depuis le tableau de bord Supabase.

Quand `STORAGE_BUCKET` est renseigné dans `js/config.js`, la fonction `imageUrl()` de `data.js` transforme le chemin d'image d'un article (par exemple `assets/produits/ecran-24.jpg`) en adresse Storage.
## Limites connues

- Pas de paiement en ligne : paiement à la livraison ou virement Interac. Un paiement par carte demanderait un fournisseur comme Stripe.
- Pas de courriel automatique : les commandes se consultent dans Supabase.
- Les prix et coordonnées de l'entreprise sont des données d'exemple.
- Les taxes sont celles du Québec et la livraison se fait au Québec seulement.
- Le formulaire de contact n'a pas de protection anti-pourriel.

## Crédits

Projet réalisé dans le cadre du cours 8WEB101 (UQAC). Polices : Fraunces et Hanken Grotesk (Google Fonts). Supabase pour les données, GitHub Pages pour l'hébergement.

