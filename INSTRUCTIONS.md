# 📘 Instructions de Configuration et d'Utilisation

## ✅ État actuel du projet

Le projet a été créé avec succès! Tous les fichiers sont en place:

### Frontend Angular ✓
- ✅ Tous les composants créés (appareil, dashboard, detail, welcome, authentif, contact, premier)
- ✅ Service AppareilService avec HttpClient configuré
- ✅ Routing configuré avec toutes les routes
- ✅ Bootstrap 5 intégré
- ✅ FormsModule pour le two-way binding
- ✅ Modèle Appareil créé

### Backend Node.js/Express ✓
- ✅ Serveur Express configuré
- ✅ Routes API REST complètes (GET, POST, PUT, DELETE)
- ✅ Modèle Mongoose pour MongoDB
- ✅ Middleware CORS configuré
- ✅ Gestion des fichiers statiques

## 🚀 Étapes suivantes

### 1. Configuration MongoDB (IMPORTANT)

Vous devez configurer votre connexion MongoDB Atlas:

1. Créez un compte sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Créez un cluster gratuit
3. Créez une base de données nommée `appareilsDB`
4. Créez une collection nommée `appareils`
5. Obtenez votre chaîne de connexion
6. Modifiez le fichier `server.js` ligne 11-13:

```javascript
mongoose.connect(
  'mongodb+srv://VOTRE_USER:VOTRE_PASSWORD@cluster0.xxxxx.mongodb.net/appareilsDB?retryWrites=true&w=majority'
)
```

**Remplacez:**
- `VOTRE_USER` par votre nom d'utilisateur MongoDB
- `VOTRE_PASSWORD` par votre mot de passe
- `cluster0.xxxxx` par votre URL de cluster

### 2. Ajouter des données de test dans MongoDB

Vous pouvez ajouter des appareils de test directement dans MongoDB Atlas:

```json
[
  { "name": "Machine à laver", "status": "Eteint" },
  { "name": "Tv", "status": "Allumé" },
  { "name": "Climatiseur", "status": "Eteint" },
  { "name": "PC", "status": "Allumé" },
  { "name": "Micro onde", "status": "Eteint" },
  { "name": "Four", "status": "Allumé" },
  { "name": "Aspirateur", "status": "Eteint" }
]
```

### 3. Démarrer l'application

#### Option A: Mode Développement (Recommandé pour le développement)

**Terminal 1 - Frontend:**
```bash
cd C:\Users\amaly\CascadeProjects\appareils-app
npm start
```
→ Frontend accessible sur http://localhost:4200

**Terminal 2 - Backend:**
```bash
cd C:\Users\amaly\CascadeProjects\appareils-app
npm run server
```
→ Backend accessible sur http://localhost:3001

#### Option B: Mode Production

```bash
# 1. Construire le frontend
ng build --output-path backend/public

# 2. Démarrer le serveur
node server.js
```
→ Application complète sur http://localhost:3001

## 🧪 Tester l'application

### Frontend (http://localhost:4200)

1. **Page d'accueil** (`/home`): Message de bienvenue
2. **Appareils** (`/appareils`): 
   - Liste des appareils avec statut (vert = allumé, rouge = éteint)
   - Boutons "Allumer tout" et "Eteindre tout" (activés après 4s)
   - Boutons individuels pour chaque appareil
   - Bouton "Détail" pour voir les détails
3. **Détails** (`/appareils/:id`): Affiche les détails d'un appareil
4. **Contact** (`/contact`): Page de contact
5. **Login** (`/login`): Page d'authentification (à implémenter)

### Backend API (http://localhost:3001/api/appareils)

Testez avec Postman ou curl:

```bash
# GET tous les appareils
curl http://localhost:3001/api/appareils

# GET un appareil par ID
curl http://localhost:3001/api/appareils/VOTRE_ID

# POST créer un appareil
curl -X POST http://localhost:3001/api/appareils \
  -H "Content-Type: application/json" \
  -d '{"name":"Nouveau appareil","status":"Eteint"}'

# PUT modifier un appareil
curl -X PUT http://localhost:3001/api/appareils/VOTRE_ID \
  -H "Content-Type: application/json" \
  -d '{"name":"Appareil modifié","status":"Allumé"}'

# DELETE supprimer un appareil
curl -X DELETE http://localhost:3001/api/appareils/VOTRE_ID
```

## 🔍 Fonctionnalités implémentées

### Frontend
- ✅ **String Interpolation**: `{{ appareilName }}`, `{{ getStatus() }}`
- ✅ **Property Binding**: `[disabled]="!isAuth"`
- ✅ **Event Binding**: `(click)="onAllumer()"`
- ✅ **Two-way Binding**: `[(ngModel)]="appareilName"`
- ✅ **Directives structurelles**: `*ngFor`, `*ngIf`
- ✅ **Directives d'attributs**: `[ngClass]`
- ✅ **@Input()**: Communication parent → enfant
- ✅ **@Output()**: Communication enfant → parent
- ✅ **Services**: AppareilService avec injection de dépendances
- ✅ **HttpClient**: Communication avec le backend
- ✅ **Routing**: Navigation entre les pages
- ✅ **Route Parameters**: `/appareils/:id`
- ✅ **Bootstrap**: Interface responsive

### Backend
- ✅ **Express Server**: Serveur web Node.js
- ✅ **MongoDB/Mongoose**: Base de données NoSQL
- ✅ **API REST**: CRUD complet
- ✅ **CORS**: Gestion des requêtes cross-origin
- ✅ **Static Files**: Servir le frontend Angular

## 📝 Notes importantes

### Sécurité
⚠️ **NE JAMAIS** commiter vos identifiants MongoDB dans Git!
- Utilisez des variables d'environnement en production
- Ajoutez `.env` dans `.gitignore`

### Performance
- Le build Angular affiche un warning sur la taille du bundle (518 kB vs 500 kB)
- C'est normal pour une application avec Bootstrap
- En production, utilisez le lazy loading pour optimiser

### Dépendances
- Angular 17 utilise la nouvelle syntaxe de contrôle de flux
- Le caractère `@` dans les templates doit être échappé: `&#64;`
- `provideHttpClient()` remplace `HttpClientModule` dans Angular 17

## 🐛 Résolution de problèmes

### Le frontend ne se connecte pas au backend
1. Vérifiez que le backend tourne sur le port 3001
2. Vérifiez l'URL dans `appareil.service.ts`: `http://localhost:3001/api/appareils/`
3. Vérifiez que CORS est activé dans `server.js`

### Erreur de connexion MongoDB
1. Vérifiez vos identifiants
2. Autorisez votre IP dans MongoDB Atlas (Network Access)
3. Vérifiez le nom de la base de données

### Erreur "Cannot find module"
```bash
npm install
```

### Port déjà utilisé
```bash
# Windows
taskkill /F /IM node.exe

# Ou changez le port dans angular.json ou server.js
```

## 📚 Ressources

- [Documentation Angular](https://angular.io/docs)
- [Documentation Express](https://expressjs.com/)
- [Documentation MongoDB](https://docs.mongodb.com/)
- [Documentation Mongoose](https://mongoosejs.com/)
- [Bootstrap Documentation](https://getbootstrap.com/docs/)

## 🎓 Concepts couverts

Ce projet couvre tous les concepts demandés dans le TP:
1. ✅ Création et configuration du projet Angular
2. ✅ Intégration de Bootstrap
3. ✅ Création de composants
4. ✅ String interpolation et binding
5. ✅ Gestion d'événements
6. ✅ Directives Angular
7. ✅ Services et injection de dépendances
8. ✅ Routing et navigation
9. ✅ Communication HTTP
10. ✅ Backend Node.js/Express
11. ✅ Base de données MongoDB
12. ✅ API REST complète
13. ✅ Liaison Frontend-Backend

## ✨ Prochaines étapes suggérées

1. Implémenter l'authentification complète
2. Ajouter la validation des formulaires
3. Implémenter la gestion d'erreurs
4. Ajouter des animations Angular
5. Implémenter le lazy loading
6. Ajouter des tests unitaires
7. Déployer sur un service cloud (Heroku, Vercel, etc.)

---

**Bon développement! 🚀**
