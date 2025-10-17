# 🔍 Composants de Recherche Professionnels - ÉLÉGANCE+

## 📦 Nouveaux Composants

### 1. Search Box (Barre de Recherche)

#### Structure HTML
```html
<div class="search-box">
    <i class="ri-search-line search-icon"></i>
    <input type="text" placeholder="Rechercher..." class="search-input">
</div>
```

#### Caractéristiques
- ✅ **Icône de recherche** intégrée à gauche
- ✅ **Fond gris clair** (#fafafa) au repos
- ✅ **Fond blanc** au focus
- ✅ **Animation smooth** avec transform translateY(-1px)
- ✅ **Shadow ring** au focus (rgba primary)
- ✅ **Icône change de couleur** au focus
- ✅ **Border-radius** : 10px (moderne)
- ✅ **Padding optimisé** : 0.65rem avec space pour icône (2.7rem left)
- ✅ **Font-size** : 0.8rem (compact)

#### États
1. **Normal** : 
   - Background: #fafafa
   - Border: 1px solid #e0e0e0
   - Icon: var(--gray)

2. **Hover** : 
   - Cursor: text

3. **Focus** :
   - Background: var(--white)
   - Border: var(--primary-color)
   - Box-shadow: 0 0 0 3px rgba(26, 26, 46, 0.08)
   - Transform: translateY(-1px)
   - Icon: var(--primary-color)

---

### 2. Select Wrapper (Menu Déroulant avec Icône)

#### Structure HTML
```html
<div class="select-wrapper">
    <i class="ri-filter-line select-icon"></i>
    <select class="select-input">
        <option value="">Toutes catégories</option>
        <option value="option1">Option 1</option>
        <option value="option2">Option 2</option>
    </select>
</div>
```

#### Caractéristiques
- ✅ **Icône personnalisée** à gauche (Remix Icons)
- ✅ **Flèche SVG** personnalisée à droite
- ✅ **Appearance: none** (supprime le style natif)
- ✅ **Fond gris clair** au repos
- ✅ **Fond blanc** au hover/focus
- ✅ **Animation lift** au focus
- ✅ **Min-width** : 160px
- ✅ **Font-weight** : 500 (medium)
- ✅ **Custom SVG arrow** : 12×12px, couleur #666

#### Icônes Suggérées
- **Catégories** : `ri-list-check`
- **Filtre statut** : `ri-filter-line`
- **Tri** : `ri-sort-desc`
- **Date** : `ri-calendar-line`
- **Localisation** : `ri-map-pin-line`

---

## 🎨 Design System

### Couleurs
```css
/* Background */
--search-bg: #fafafa;
--search-bg-focus: #ffffff;

/* Borders */
--search-border: #e0e0e0;
--search-border-hover: #cccccc;
--search-border-focus: var(--primary-color);

/* Icons */
--icon-color: var(--gray);
--icon-color-focus: var(--primary-color);

/* Placeholder */
--placeholder-color: #aaaaaa;
```

### Dimensions
```css
/* Padding */
--search-padding-vertical: 0.65rem;
--search-padding-horizontal: 0.85rem;
--search-padding-left-with-icon: 2.7rem;

/* Border Radius */
--search-radius: 10px;

/* Icon Size */
--search-icon-size: 1.1rem;
--select-icon-size: 1rem;

/* Font Size */
--search-font-size: 0.8rem;
```

### Animations
```css
/* Transition */
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

/* Focus Transform */
transform: translateY(-1px);

/* Focus Shadow */
box-shadow: 0 0 0 3px rgba(26, 26, 46, 0.08);
```

---

## 📍 Utilisation dans les Pages

### ✅ Products Page (products.html)
```html
<!-- Search + 2 Filtres -->
<div class="search-box" style="flex: 1; min-width: 220px;">
    <i class="ri-search-line search-icon"></i>
    <input type="text" id="searchProducts" placeholder="Rechercher un produit..." class="search-input">
</div>
<div class="select-wrapper">
    <i class="ri-list-check select-icon"></i>
    <select id="filterCategory" class="select-input">...</select>
</div>
<div class="select-wrapper">
    <i class="ri-filter-line select-icon"></i>
    <select id="filterStatus" class="select-input">...</select>
</div>
```

### ✅ Orders Page (orders.html)
```html
<!-- Search seule -->
<div class="search-box" style="max-width: 280px;">
    <i class="ri-search-line search-icon"></i>
    <input type="text" id="searchOrders" placeholder="Rechercher une commande..." class="search-input">
</div>
```

### ✅ Chat Page (chat.html)
```html
<!-- Conversations Header -->
<div class="conversations-header">
    <div class="search-box">
        <i class="ri-search-line search-icon"></i>
        <input type="text" placeholder="Rechercher une conversation..." class="search-input">
    </div>
</div>
```

---

## 📱 Responsive Design

### Mobile (<640px)
```css
@media (max-width: 640px) {
  .search-box,
  .select-wrapper {
    width: 100%;
  }
  
  .select-input {
    min-width: 100%;
  }
}
```

- ✅ **Full width** sur mobile
- ✅ **Stacking vertical** automatique avec flexbox
- ✅ **Même padding** conservé
- ✅ **Touch-friendly** (65% padding = ~40px touch target)

---

## 🎯 Avantages du Design

### UX/UI
1. ✨ **Visuel moderne** avec icônes intégrées
2. 🎨 **Feedback visuel clair** (couleurs, ombres, transform)
3. 🖱️ **Interactions fluides** avec transitions smooth
4. 👁️ **Hiérarchie visuelle** claire (icônes + placeholder)
5. 📱 **Mobile-first** responsive

### Accessibilité
1. ♿ **Contraste suffisant** pour lisibilité
2. ⌨️ **Keyboard navigation** supportée
3. 🎯 **Focus states** bien définis
4. 📏 **Touch targets** de taille appropriée
5. 🔊 **Placeholders descriptifs**

### Performance
1. ⚡ **CSS pur** (pas de JavaScript requis)
2. 🎨 **SVG inline** pour la flèche (pas d'image externe)
3. 🚀 **GPU acceleration** avec transform
4. 💨 **Transitions optimisées** avec cubic-bezier

---

## 🔧 Personnalisation

### Changer l'Icône
```html
<!-- Recherche classique -->
<i class="ri-search-line search-icon"></i>

<!-- Recherche avancée -->
<i class="ri-search-2-line search-icon"></i>

<!-- Filtre -->
<i class="ri-filter-line select-icon"></i>

<!-- Tri -->
<i class="ri-sort-desc select-icon"></i>
```

### Ajuster la Taille
```css
/* Compact (actuel) */
.search-input { padding: 0.65rem 0.85rem 0.65rem 2.7rem; }

/* Large */
.search-input { padding: 0.85rem 1rem 0.85rem 3rem; }
```

### Changer la Couleur d'Accent
```css
.search-input:focus {
  border-color: #your-color;
  box-shadow: 0 0 0 3px rgba(your-color-rgb, 0.08);
}
```

---

## 📊 Comparaison Avant/Après

### Avant
```html
<input type="text" class="form-input" placeholder="Rechercher...">
```
- ❌ Input basique sans style
- ❌ Pas d'icône visuelle
- ❌ Transitions basiques
- ❌ Pas de feedback visuel fort

### Après
```html
<div class="search-box">
    <i class="ri-search-line search-icon"></i>
    <input type="text" placeholder="Rechercher..." class="search-input">
</div>
```
- ✅ Composant professionnel
- ✅ Icône intégrée
- ✅ Animations smooth
- ✅ Feedback visuel riche (shadow, transform, colors)

---

## 🎬 Exemples d'Utilisation Avancée

### Recherche avec Bouton
```html
<div class="search-box" style="display: flex;">
    <i class="ri-search-line search-icon"></i>
    <input type="text" placeholder="Rechercher..." class="search-input" style="border-radius: 10px 0 0 10px;">
    <button class="btn btn-primary" style="border-radius: 0 10px 10px 0; padding: 0.65rem 1rem;">
        <i class="ri-search-line"></i>
    </button>
</div>
```

### Recherche avec Clear Button
```html
<div class="search-box">
    <i class="ri-search-line search-icon"></i>
    <input type="text" placeholder="Rechercher..." class="search-input" id="searchInput">
    <button class="clear-btn" onclick="document.getElementById('searchInput').value=''" style="position: absolute; right: 0.85rem; background: none; border: none; color: var(--gray); cursor: pointer;">
        <i class="ri-close-line"></i>
    </button>
</div>
```

---

**Version** : 1.0  
**Date** : 8 octobre 2025  
**Statut** : ✅ Production Ready
