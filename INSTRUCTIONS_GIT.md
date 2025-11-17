# 🚀 INSTRUCTIONS POUR LE DÉPÔT GITHUB/GITLAB

## 📤 Créer et pousser votre repository

### 1. Créer un repository sur GitHub/GitLab
- Allez sur GitHub.com ou GitLab.com
- Cliquez sur "New repository"
- Nommez-le : `appareils-app`
- Gardez-le public
- Ne cochez PAS "Initialize with README" (vous avez déjà le vôtre)

### 2. Pousser votre code existant

```bash
# Initialiser git (si pas déjà fait)
git init

# Ajouter tous les fichiers
git add .

# Créer un commit
git commit -m "Initial commit - Appareils App with Docker configuration"

# Créer la branche main
git branch -M main

# Ajouter le remote (remplacez par VOTRE lien)
git remote add origin https://github.com/VOTRE_USERNAME/appareils-app.git

# Pousser le code
git push -u origin main
```

### 3. Vérifier que tous les fichiers sont présents

Votre repository DOIT contenir :

✅ **Fichiers du projet Angular/Node.js :**
- `src/` (tout le dossier Angular)
- `backend/` (tout le dossier backend)
- `package.json`
- `server.js`
- `angular.json`
- `tsconfig.json`

✅ **Fichiers Docker (OBLIGATOIRES) :**
- `docker-compose.yml`
- `Dockerfile.frontend`
- `Dockerfile.backend`
- `nginx.conf`
- `.dockerignore`

✅ **Documentation :**
- `README.md`

### 4. Lien du repository

**Le lien à rendre doit ressembler à :**
```
https://github.com/VOTRE_USERNAME/appareils-app
```

**OU pour GitLab :**
```
https://gitlab.com/VOTRE_USERNAME/appareils-app
```

## 🧪 Tester votre déploiement Docker

### Avant de rendre, testez votre configuration :

```bash
# Cloner votre repository dans un nouveau dossier
git clone https://github.com/VOTRE_USERNAME/appareils-app.git test-folder
cd test-folder

# Lancer avec Docker Compose
docker-compose up -d

# Vérifier que tout fonctionne :
# - Frontend : http://localhost:4200 ✅
# - Backend API : http://localhost:3001/api/appareils ✅
# - MongoDB Express : http://localhost:8081 ✅

# Arrêter les services
docker-compose down
```

## 📋 CHECKLIST FINAL

- [ ] Repository créé sur GitHub/GitLab
- [ ] Tous les fichiers poussés
- [ ] Docker Compose fonctionne
- [ ] Application accessible sur les ports
- [ ] README.md contient les instructions
- [ ] Lien du repository prêt à être rendu

## 🎯 LIEN À RENDRE

**Copiez-collez ce lien dans votre rendu :**
```
https://github.com/VOTRE_USERNAME/appareils-app
```

**Remplacez `VOTRE_USERNAME` par votre vrai nom d'utilisateur GitHub/GitLab !**