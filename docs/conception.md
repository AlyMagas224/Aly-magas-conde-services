# Conception de ALY & CONDE Services

Ce document présente la phase de conception de notre projet : l'idée de départ, l'arborescence du site, les croquis, nos choix de design, l'architecture technique et la planification.

## 1. Idée de départ

L'entreprise ALY & CONDE Services est formée de deux associés qui vendent du matériel informatique et des services numériques à des particuliers et à de petites entreprises.

Le problème que nous voulons régler est simple : aujourd'hui, un client doit téléphoner ou se déplacer pour connaître un prix, réserver un service ou passer une commande. Notre objectif est de lui permettre de choisir, de commander et de suivre ses achats en ligne, en quelques clics, sur ordinateur comme sur téléphone.

Nous avons imaginé deux visiteurs types : une personne qui cherche un accessoire précis, et une petite entreprise qui a besoin d'un site Web ou d'un dépannage.

Ce qui rend notre offre particulière, c'est qu'un même panier peut contenir deux sortes d'articles :
- les produits, qui ont un stock, une livraison et une adresse ;
- les services, qui n'ont ni stock ni livraison, le rendez-vous étant fixé après la commande.

Pour la fonctionnalité supplémentaire, nous avons choisi les codes promotionnels. Ils sont utiles à un vrai commerce (offre de bienvenue, promotions), faciles à présenter, et ils posent un vrai défi de sécurité : le rabais doit être calculé côté serveur, sinon un visiteur pourrait le modifier. Nous avons écarté les avis clients (il faudrait les modérer), le paiement par carte (il demande un fournisseur externe) et le comparateur de produits.

## 2. Arborescence du site

```text
index.html (Accueil)
 ├── boutique.html (Catalogue : recherche, filtres, tri)
 │     └── produit.html?id=... (Fiche article)
 │            └── ajout au panier
 ├── panier.html (Panier et code promotionnel)
 │     └── commande.html (Coordonnées, paiement)  : exige un compte
 │            └── confirmation (numéro de commande)
 ├── compte.html (Connexion et inscription)
 │     └── Mon compte : commandes, favoris
 └── contact.html (Formulaire, coordonnées, questions fréquentes)
```

Le parcours d'achat va de l'accueil à la boutique, puis à la fiche de l'article, au panier, à la connexion si la personne n'est pas connectée, à la commande, à la confirmation et enfin au compte.

## 3. Croquis

Accueil sur ordinateur :

```text
┌────────────────────────────────────────────────────────────────────────────┐
│ ALY & CONDE   Accueil  Boutique  Services  Contact   Connexion  [Panier] │
├────────────────────────────────────────────────────────────────────────────┤
│  (fond vert profond)                                                       │
│  Matériel informatique                          ┌───────────┐              │
│  & services, au même                            │     &     │              │
│  endroit.                                       │  (géant,  │              │
│  [Voir la boutique]  [Nos services]             │  safran)  │              │
│                                                 └───────────┘              │
├────────────────────────────────────────────────────────────────────────────┤
│  Parcourir par catégorie                                                   │
│  [ Ordinateurs et écrans ]  [ Accessoires ]  [ Services ]                  │
│                                                                            │
│  À la une                                                                  │
│  [ carte ]   [ carte ]   [ carte ]   [ carte ]                             │
├────────────────────────────────────────────────────────────────────────────┤
│  Première commande ? Code BIENVENUE10 : 10 % de rabais (bandeau safran)    │
└────────────────────────────────────────────────────────────────────────────┘
```

Boutique sur ordinateur :

```text
┌────────────────────────────────────────────────────────────────────────────┐
│  Boutique : 22 articles                                                    │
│                                                                            │
│  ┌────────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐                  │
│  │ Rechercher │  │  photo   │  │  photo   │  │  photo   │                  │
│  │ Catégories │  │  Nom     │  │  Nom     │  │  Nom     │                  │
│  │ Trier par  │  │  Prix  ♡ │  │  Prix  ♡ │  │  Prix  ♡ │                  │
│  │ Disponible │  │[Ajouter] │  │[Ajouter] │  │[Ajouter] │                  │
│  └────────────┘  └──────────┘  └──────────┘  └──────────┘                  │
└────────────────────────────────────────────────────────────────────────────┘
```

Panier sur ordinateur :

```text
┌────────────────────────────────────────────────────────────────────────────┐
│  Votre panier                                                              │
│                                                                            │
│  [photo] Casque Bluetooth      [- 1 +]  Retirer    119,00 $                │
│  [photo] Souris ergonomique    [- 3 +]  Retirer    104,97 $                │
│  Vider le panier                       ┌───────────────────┐               │
│                                        │ Récapitulatif     │               │
│                                        │ Code promotionnel │               │
│                                        │ Sous-total        │               │
│                                        │ Rabais, livraison │               │
│                                        │ TPS et TVQ        │               │
│                                        │ TOTAL             │               │
│                                        │ [Commander]       │               │
│                                        └───────────────────┘               │
└────────────────────────────────────────────────────────────────────────────┘
```

Téléphone (accueil et boutique) :

```text
┌──────────────────┐   ┌──────────────────┐
│ ALY & CONDE   ☰ │   │ Boutique      ☰  │
├──────────────────┤   ├──────────────────┤
│ Matériel &       │   │ [Filtres ▾]      │
│ services, au même│   │ ┌──────────────┐ │
│ endroit.         │   │ │    photo     │ │
│ [Boutique]       │   │ │ Nom     Prix │ │
│                  │   │ │ [Ajouter]    │ │
└──────────────────┘   │ └──────────────┘ │
                       └──────────────────┘
```

## 4. Choix de design

Signature visuelle : une esperluette « & » en italique safran, géante à l'accueil et plus discrète dans le logo. Le nom de l'entreprise réunit deux associés, et le « & » représente leur lien. C'est le seul élément marquant, le reste du site reste sobre.

Couleurs : un vert-bleu profond (#0a3b3f et #0f5257), du safran (#e9a820), un fond clair (#f3f6f5) et un texte foncé (#10222b). Ces couleurs donnent un aspect sérieux et rassurant pour un commerce de matériel et de services. Le safran sert seulement à l'action principale et aux accents.

Polices : Fraunces pour les titres et le logo, parce qu'elle a du caractère et que son italique va bien avec le « & ». Hanken Grotesk pour le texte, parce qu'elle est sobre et lisible en petite taille.

Visuels des articles : des photos des produits et des services. Si une photo ne se charge pas, le site affiche un emoji sur fond de couleur à la place.

Contrastes : texte foncé sur le safran et texte blanc sur le vert profond, pour respecter les rapports de contraste recommandés.

Accessibilité : focus visible, lien d'évitement, libellés aria et prise en compte de prefers-reduced-motion.

Adaptation aux téléphones : grille fluide, menu déroulant et filtres repliables sous 820 px de largeur.

## 5. Architecture technique

```text
Pages HTML  ──►  js/pages/*.js  ──►  components.js / cart.js / pricing.js
                                            │
                                            ▼
                                       data.js  (un seul point d'accès aux données)
                                     ┌──────┴───────┐
                              adaptateur local   adaptateur Supabase
                              (localStorage)     (PostgreSQL, Auth, Storage, fonctions SQL)
```

Notre décision principale est que les pages ne savent jamais d'où viennent les données. Le site fonctionne dès l'ouverture de index.html (mode démonstration) et passe à Supabase quand on remplit les valeurs dans config.js.

Pour la sécurité des commandes, le navigateur envoie seulement l'identifiant et la quantité de chaque article. En mode Supabase, la fonction SQL place_order() relit les prix et les stocks, revérifie le code promotionnel, calcule les taxes et enregistre la commande dans une transaction.

## 6. Planification

Le projet s'étend sur les séances 2 à 8, avec une remise au plus tard le 29 octobre 2026.

- Séance 2 : conception (ce document) et formation de l'équipe. Fichiers : docs/conception.md et README.md.
- Séance 3 : structure HTML et publication avec GitHub Pages. Fichiers : les pages .html.
- Séance 4 : style CSS et choix de la fonctionnalité supplémentaire. Fichiers : css/base.css, css/components.css et css/pages.css.
- Séance 5 : interactivité JavaScript. Fichiers : js/utils.js, js/pricing.js, js/cart.js, js/components.js et js/pages/.
- Séance 6 : données avec Supabase. Fichiers : sql/schema.sql, js/data.js et js/config.js.
- Séance 7 : optimisation et adaptation, c'est-à-dire responsive, accessibilité et tests sur téléphone.
- Séance 8 : finalisation avec les tests, le README et les dernières corrections.

## 7. Adaptation de la thématique

 Une boutique en ligne. Voici les fonctionnalités de base équivalentes :

- inscription et connexion : inscription et connexion avec Supabase Auth ;
- liste de contacts : catalogue d'articles ;
- liste des salons : catégories d'articles ;
- envoi et réception de messages : panier et envoi de commande ;
- affichage avec l'heure : historique des commandes avec la date ;
- notifications : notifications à l'écran (ajout au panier, erreurs) ;
- indicateurs de statut : indicateurs de stock et statut des commandes.
