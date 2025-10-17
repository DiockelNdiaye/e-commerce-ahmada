# ÉLÉGANCE+ - Plateforme E-commerce Mode

Une plateforme e-commerce complète dédiée à la mode, avec des interfaces séparées pour les clients, créateurs et livreurs.

## 🚀 Fonctionnalités Principales

### 1. Espace Client (Acheteur)
- **Navigation par catégories** : Homme, Femme, Accessoires, Chaussures
- **Système de boost** : Produits mis en avant par les créateurs
- **Panier et checkout** : Processus de commande complet
- **Paiements mobiles** : Intégration Wave et Orange Money
- **Chat en temps réel** : Communication avec créateurs et livreurs
- **Suivi GPS** : Localisation en temps réel des commandes
- **Options de livraison** : Express, Standard, Points de stockage

### 2. Espace Créateur (Vendeur)
- **Tableau de bord** : Vue d'ensemble des ventes et commandes
- **Gestion produits** : CRUD complet pour le catalogue
- **Système de boost** : Mise en avant payante des produits
- **Gestion commandes** : Suivi des statuts et communication
- **Analyses** : Statistiques de ventes et performance
- **Chat client** : Support direct aux acheteurs

### 3. Interface Livreur
- **Gestion des livraisons** : Attribution et suivi des commandes
- **Navigation GPS** : Intégration carte et géolocalisation
- **Points de stockage** : Livraisons groupées économiques
- **Chat client** : Communication pendant la livraison
- **Confirmation de livraison** : Multiples méthodes de validation

## 📁 Structure du Projet

```
e-commerce/
├── client/                 # Interface client
│   ├── index.html         # Page d'accueil
│   ├── cart.html          # Panier
│   ├── checkout.html      # Paiement
│   ├── tracking.html      # Suivi commande
│   ├── client.css         # Styles client
│   └── client.js          # Logique client
├── creator/               # Interface créateur
│   ├── index.html         # Tableau de bord
│   ├── boost.html         # Gestion boost
│   ├── creator.css        # Styles créateur
│   └── creator.js         # Logique créateur
├── delivery/              # Interface livreur
│   ├── index.html         # Dashboard livraison
│   ├── delivery.css       # Styles livraison
│   └── delivery.js        # Logique livraison
├── shared/                # Ressources partagées
│   ├── styles.css         # Styles globaux
│   └── utils.js           # Utilitaires communs
└── images/                # Assets images
```

## 🛠️ Technologies Utilisées

- **Frontend** : HTML5, CSS3, JavaScript ES6+
- **Cartes** : Leaflet.js pour la géolocalisation
- **Icons** : Remix Icons
- **Paiements** : API Wave et Orange Money
- **Responsive** : Design mobile-first

## 🚀 Installation et Lancement

1. **Cloner le projet**
```bash
git clone [url-du-repo]
cd e-commerce
```

2. **Lancer un serveur local**
```bash
# Option 1: Python
python -m http.server 8000

# Option 2: Node.js
npx live-server

# Option 3: PHP
php -S localhost:8000
```

3. **Accéder aux interfaces**
- Client : `http://localhost:8000/client/`
- Créateur : `http://localhost:8000/creator/`
- Livreur : `http://localhost:8000/delivery/`

## 💳 Configuration des Paiements

### Wave API
```javascript
// Dans shared/utils.js
static async processWavePayment(amount, phone) {
    const response = await fetch('/api/payments/wave', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, phone })
    });
    return response.json();
}
```

### Orange Money API
```javascript
// Configuration similaire pour Orange Money
static async processOrangeMoneyPayment(amount, phone) {
    // Implémentation API Orange Money
}
```

## 🗺️ Intégration GPS

Le suivi en temps réel utilise Leaflet.js :

```javascript
// Initialisation de la carte
const map = L.map('map').setView([14.6937, -17.4441], 12);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

// Ajout de marqueurs dynamiques
const deliveryMarker = L.marker([lat, lng]).addTo(map);
```

## 📱 Fonctionnalités Chat

Chat en temps réel entre tous les acteurs :

```javascript
// Initialisation du chat
Utils.initChat('chatMessages', 'client');

// Envoi de message
Utils.sendMessage(text, recipientType, recipientId);
```

## 🎯 Système de Boost

Les créateurs peuvent booster leurs produits :

- **Express** : 1,000 FCFA / 24h
- **Standard** : 2,500 FCFA / 7 jours  
- **Premium** : 6,000 FCFA / 15 jours

## 🚚 Options de Livraison

1. **Express** : 24-48h, 2,500 FCFA
2. **Standard** : 3-5 jours, 1,500 FCFA
3. **Point de stockage** : 2-3 jours, 750 FCFA

## 📊 Points de Stockage

Livraisons groupées vers des points de collecte :
- Centre Dakar
- Plateau  
- Parcelles Assainies
- Guédiawaye

## 🔧 Personnalisation

### Ajouter une nouvelle catégorie
1. Modifier `Utils.getProducts()` dans `shared/utils.js`
2. Ajouter la catégorie dans `client/index.html`
3. Mettre à jour les filtres CSS

### Nouveau mode de paiement
1. Ajouter la méthode dans `shared/utils.js`
2. Mettre à jour `client/checkout.html`
3. Implémenter l'API correspondante

## 🚀 Déploiement

### Production
1. Configurer les vraies API de paiement
2. Remplacer les données simulées par des appels API
3. Configurer HTTPS pour les paiements
4. Optimiser les images et le code

### Variables d'environnement
```javascript
const config = {
    API_BASE_URL: 'https://api.eleganceplus.com',
    WAVE_API_KEY: 'your-wave-key',
    ORANGE_MONEY_KEY: 'your-orange-key',
    MAPS_API_KEY: 'your-maps-key'
};
```

## 📈 Évolutions Futures

- [ ] Application mobile React Native
- [ ] Notifications push
- [ ] Programme de fidélité
- [ ] Marketplace multi-vendeurs
- [ ] IA pour recommandations
- [ ] Réalité augmentée (essayage virtuel)

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature
3. Commit les changements
4. Push vers la branche
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT - voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 👥 Équipe

- **Développement** : [Votre nom]
- **Design UX/UI** : [Designer]
- **Backend API** : [Dev Backend]
- **Mobile** : [Dev Mobile]

## 📞 Support

Pour toute question ou support :
- Email : support@eleganceplus.com
- Téléphone : +221 77 123 45 67
- Documentation : [docs.eleganceplus.com](https://docs.eleganceplus.com)