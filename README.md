# Listahan (ShoppingApp) 🛒

> **Votre compagnon intelligent de listes de courses sur mobile.**  
> Site officiel : [https://christreb.github.io/Listahan-website/](https://christreb.github.io/Listahan-website/)

Application mobile **React Native CLI** (`0.88.1`, Nouvelle Architecture activée) compilable **100 % en local** sur Android (sans Expo ni service cloud EAS), utilisant une base de données locale **SQLite** embarquée pour un fonctionnement hors-ligne, fluide et rétrocompatible avec les données existantes.

---

## 📋 Sommaire

- [Fonctionnalités & Description Métier](#-fonctionnalités--description-métier)
  - [1. Liste de courses active (My list)](#1-liste-de-courses-active-my-list)
  - [2. Catalogue & Recherche (Products)](#2-catalogue--recherche-products)
  - [3. Tableau de bord & Historique (Dashboard)](#3-tableau-de-bord--historique-dashboard)
  - [4. Import & Export CSV](#4-import--export-csv)
  - [5. Catalogue initial pré-intégré](#5-catalogue-initial-pré-intégré)
- [Architecture & Description Technique](#-architecture--description-technique)
  - [Stack technologique](#stack-technologique)
  - [Structure du projet](#structure-du-projet)
  - [Modèle de données (SQLite)](#modèle-de-données-sqlite)
  - [Optimisations & compatibilité appliquées](#optimisations--compatibilité-appliquées)
- [Guide de Démarrage & Déploiement Local](#-guide-de-démarrage--déploiement-local)
  - [Prérequis](#prérequis)
  - [Installation](#installation)
  - [Lancer en développement (Metro)](#lancer-en-développement-metro)
  - [Générer un APK / AAB Android en local](#générer-un-apk--aab-android-en-local)
  - [Compiler avec Android Studio](#compiler-avec-android-studio)
- [Scripts npm disponibles](#-scripts-npm-disponibles)

---

## 📱 Fonctionnalités & Description Métier

### 1. Liste de courses active (My list)
* **Visualisation immédiate** : Affiche les articles de la liste en cours classés par catégorie avec leurs icônes dédiées.
* **Mode Panier interactif** : Durant les courses, touchez un produit pour le marquer comme pris dans votre caddie et le retirer de l'affichage en direct.
* **Édition de liste** : Bouton d'édition rapide permettant de supprimer des articles de la liste active sans les effacer du catalogue permanent.
* **Gestion de l'état vide** : Visuel et message d'accueil conviviaux invitant l'utilisateur à créer une liste ou à sélectionner des articles.

### 2. Catalogue & Recherche (Products)
* **Recherche instantanée** : Filtre en temps réel sur les noms de produits et les rayons/catégories.
* **Ajout en un clic** : Bouton `+` pour insérer un produit directement dans la liste active en cours. Un indicateur visuel signale les articles déjà présents.
* **Ajout de produit personnalisé** : Modal de saisie rapide d'un article avec le composant sélecteur de catégorie `TypePicker`.
* **Création d'une nouvelle liste** : Saisie d'un nom de liste (max. 24 caractères) qui devient instantanément la liste active.
* **Suppression sécurisée** : Confirmation par dialogue avant toute suppression définitive d'un article du catalogue.

### 3. Tableau de bord & Historique (Dashboard)
* **Gestion des listes sauvegardées** : Consultation de toutes les listes créées avec date de création et nombre d'articles.
* **Bascule de liste active** : Activez n'importe quelle ancienne liste en un seul clic grâce à une transaction atomique.
* **Consultation & export d'une liste** : Modal d'inspection détaillée du contenu de chaque liste archivée avec bouton de partage/export CSV direct.
* **Zone de danger sécurisée** : Purge et réinitialisation séparée du catalogue produit ou de l'historique des listes.

### 4. Import & Export CSV
* **Export Catalog** : Génération et partage d'un fichier `shopping_catalog_YYYY-MM-DD.csv` conforme RFC 4180.
* **Export List** : Exportation de la liste active courante (`shopping_[nom]_YYYY-MM-DD.csv`) ou d'une liste archivée depuis sa modale d'aperçu.
* **Export History** : Exportation complète de l'historique de toutes les listes de courses sauvegardées (`shopping_history_YYYY-MM-DD.csv`) avec colonnes `listId`, `listName`, `createdAt`, `isActive`, `productName`, `category`.
* **Import CSV intelligent** :
  * Détection automatique du délimiteur (virgule `,` ou point-virgule `;` standard Excel FR) et suppression éventuelle du BOM UTF-8.
  * Reconnaissance automatique des en-têtes (`name`, `nom`, `produit` / `type`, `catégorie`, etc.).
  * Traitement par lots sans doublons (mise à jour si existant, création sinon).

### 5. Catalogue initial pré-intégré
À la première installation, l'application détecte une base vierge et injecte automatiquement **40 produits essentiels** de supermarché répartis sur 8 rayons :
* 🍎 **Fruits et légumes** : Pommes Golden, Bananes, Tomates grappe, Salade, Carottes...
* 🧀 **Produits frais** : Lait, Beurre doux, Oeufs, Emmental, Blancs de poulet, Camembert...
* 🍝 **Épicerie** : Pâtes Penne, Riz basmati, Café, Huile d'olive, Thon, Sauce tomate...
* 💧 **Liquides** : Eau minérale, Jus d'orange, Lait d'amande, Thé vert...
* ❄️ **Surgelés** : Haricots verts, Pizza Margherita, Glace vanille, Saumon...
* 🧼 **Hygiène & Droguerie** : Dentifrice, Gel douche, Papier toilette, Lessive, Liquide vaisselle...
* Une première liste active intitulée **"Mes premières courses"** est pré-générée pour permettre un test immédiat.

---

## 🛠️ Architecture & Description Technique

### Stack technologique

| Composant | Technologie / Version | Rôle |
| :--- | :--- | :--- |
| **Runtime Mobile** | React Native `0.88.1` | Moteur applicatif natif (Nouvelle Architecture & Hermes) |
| **CLI & Bundler** | `@react-native-community/cli` `^21.1.2` / Metro | Outillage React Native CLI pur, build et bundling local |
| **UI Framework** | React `19.3.0` | Rendu déclaratif par composants fonctionnels et Hooks |
| **Base de Données** | Module natif `LocalSQLiteModule` (`SQLiteDatabase` Android) | SQLite synchrone embarqué avec mode WAL et chemin compatible (`filesDir/SQLite/db.db`) |
| **Fichiers & Partage** | Module natif `LocalFileShareModule` (`FileProvider` & SAF) | Export/partage CSV et sélection de fichiers via `ACTION_OPEN_DOCUMENT` |
| **Navigation** | `@react-navigation/bottom-tabs` `^7.22.0` | Navigation par onglets inférieurs React Navigation v7 |
| **Interface Système** | `WindowInsetsControllerCompat` (`MainActivity.kt`) | Masquage immersif natif de la barre de navigation Android |
| **Icônes** | `@react-native-vector-icons/ionicons` `^14.0.2` | Iconographie vectorielle Ionicons |

### Structure du projet

```
shoppingApp/
├── android/                 # Projet natif Android (Gradle, Manifest, Kotlin)
│   └── app/src/main/java/com/soysauce/shoppingapp/
│       ├── LocalAppPackage.kt       # Enregistrement des modules natifs locaux
│       ├── LocalFileShareModule.kt  # Partage via FileProvider & sélecteur CSV
│       ├── LocalSQLiteModule.kt     # Pont SQLite synchrone compatible db.db
│       ├── MainActivity.kt          # Activité principale & barre système immersive
│       └── MainApplication.kt       # Point d'entrée ReactHost / PackageList
├── assets/                  # Icônes de l'application (icon, adaptive-icon, favicon)
├── components/              # Composants réutilisables optimisés
│   ├── SearchBar.jsx        # Barre de recherche avec détection d'effacement
│   └── TypePicker.jsx       # Sélecteur modal de catégories avec icônes visuelles
├── database/                # Gestion de la persistance locale
│   ├── functions/
│   │   └── DatabaseConnect.jsx  # Adaptateur SQLite natif, service dbService & migrations
│   └── seedData.js          # Jeu de données initial de 40 articles supermarché
├── img/                     # Ressources graphiques et illustrations
│   ├── home/                # Illustration d'état vide (cat.png)
│   └── products/            # Icônes haute résolution par catégorie de produit
├── lists/functions/         # Fonctions utilitaires métier
│   ├── GetProductImage.jsx  # Résolution O(1) de l'image selon la catégorie
│   └── GetProductsFromList.jsx # Parser résilient JSON / format texte
├── navigation/              # Architecture de navigation
│   ├── MainContainer.jsx    # Configuration du TabNavigator et de la StatusBar
│   └── screens/
│       ├── HomeScreen.jsx       # Écran "My list"
│       ├── ProductsScreen.jsx   # Écran "Products"
│       └── OverviewScreen.jsx   # Écran "Dashboard" & Import/Export
├── services/
│   └── csvService.js        # Parser et générateur CSV RFC 4180
├── variables/               # Constantes globales
│   ├── theme.js             # Design tokens (palette de couleurs, bordures)
│   └── Types.jsx            # Nomenclature des 9 catégories de produits
├── App.js                   # Composant racine & initialisation DB
├── index.js                 # Point d'entrée AppRegistry React Native
├── app.json                 # Nom et configuration de l'application
├── babel.config.js          # Preset Babel React Native
├── metro.config.js          # Configuration Metro Bundler
└── package.json             # Dépendances unifiées npm
```

### Modèle de données (SQLite)

Le schéma relationnel repose sur deux tables principales gérées dans `database/functions/DatabaseConnect.jsx` :

#### Table `products`
```sql
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(50) NOT NULL,
  type VARCHAR(50) NOT NULL,
  inCurrentList INTEGER DEFAULT 0,
  lastOrder TIMESTAMP,
  numOrdered INTEGER DEFAULT 0,
  averagePrice REAL DEFAULT 0
);
```
*(Lors d'une mise à jour depuis une version antérieure, une migration automatique via `PRAGMA table_info(products)` ajoute la colonne `averagePrice` sans perte de données.)*

#### Table `productsLists`
```sql
CREATE TABLE IF NOT EXISTS productsLists (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  listName VARCHAR(50) NOT NULL,
  createdAt TIMESTAMP,
  products TEXT,
  currentList INTEGER DEFAULT 0
);
```

### Optimisations & compatibilité appliquées

1. **Rétrocompatibilité SQLite** : `LocalSQLiteModule` ouvre la base directement dans `<filesDir>/SQLite/db.db`, assurant la conservation des listes et produits existants issus des versions précédentes.
2. **Requêtes préparées & sécurité SQL** : Toutes les opérations utilisent des requêtes préparées avec paramètres positionnels (`?`), éliminant tout risque d'injection SQL et protégeant l'application contre les plantages sur les apostrophes (ex : *"Jus d'orange"*).
3. **Transactions atomiques (ACID)** : Les opérations multi-tables (activation d'une liste, création de liste, import par lots) sont exécutées dans des blocs `withTransactionSync()` uniques.
4. **Write-Ahead Logging (WAL)** : Le mode WAL est activé à l'ouverture de la base pour accélérer les opérations d'écriture et de lecture concurrentes.
5. **Feuilles de style statiques** : Tous les `StyleSheet.create()` sont déclarés hors des fonctions de composants, évitant la réallocation d'objets à chaque cycle de rendu.
6. **Mémoïsation FlatList (60 FPS)** :
   * Items encapsulés dans `React.memo` pour prévenir les re-rendus intempestifs.
   * Callbacks stabilisés avec `useCallback`.
   * Paramètres FlatList optimisés : `initialNumToRender={15}`, `maxToRenderPerBatch={10}`, `windowSize={5}`, `removeClippedSubviews={true}`.
7. **Moteur JS Hermes & R8** : Bundling optimisé en bytecode Hermes et minification R8 en release.

---

## 🚀 Guide de Démarrage & Déploiement Local

### Prérequis
* [Node.js](https://nodejs.org/) (version 22.13+ recommandée, conforme à React Native `0.88.1`).
* Gestionnaire de paquets **npm** (inclus avec Node.js).
* **JDK 17+** et [Android Studio](https://developer.android.com/studio) configuré avec le SDK Android (API 34+, Build Tools 37, NDK 27) pour les builds natifs locaux.

### Installation
Clonez le dépôt puis installez les dépendances :
```bash
npm install
```

### Lancer en développement (Metro)
Démarrez le bundler Metro :
```bash
npm start
```
Dans un autre terminal (avec un appareil Android en débogage USB ou un émulateur actif) :
```bash
npm run android
```

### Générer un APK / AAB Android en local
Pour compiler l'APK release sans passer par le cloud :
```bash
npm run build:android
```
Ou directement avec Gradle depuis le dossier `android/` :
```bash
cd android
./gradlew assembleRelease   # Sur Windows PowerShell : .\gradlew.bat assembleRelease
```
L'APK généré se trouve dans :
`android/app/build/outputs/apk/release/app-release.apk`

Pour générer un Android App Bundle (`.aab`) pour le Play Store :
```bash
cd android
./gradlew bundleRelease     # Sur Windows PowerShell : .\gradlew.bat bundleRelease
```
*(Pensez à configurer votre keystore de signature release dans `android/app/build.gradle` avant publication sur le Play Store.)*

### Compiler avec Android Studio
1. Ouvrez **Android Studio**.
2. Cliquez sur **Open** (Ouvrir un projet existant).
3. Sélectionnez le sous-dossier **`shoppingApp/android`**.
4. Laissez Gradle synchroniser les dépendances et indexer le projet.
5. Branchez un appareil Android avec le débogage USB activé ou démarrez un Virtual Device (AVD).
6. Cliquez sur **Run 'app'** (`Shift + F10`) ou utilisez **Build > Generate Signed Bundle / APK**.

---

## 📜 Scripts npm disponibles

* `npm start` : Démarre le serveur de développement Metro (`react-native start`).
* `npm run android` : Compile et exécute l'application sur un appareil/émulateur Android (`react-native run-android`).
* `npm run ios` : Lance le build sur simulateur iOS (`react-native run-ios`, nécessite macOS et Xcode).
* `npm run build:android` : Compile l'APK release Android en local (`react-native build-android --mode=release`).
