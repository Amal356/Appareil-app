# Appareils App - Application Angular & Node.js

Application de gestion d'appareils électriques avec Angular (frontend) et Node.js/Express (backend) avec MongoDB.

## 🚀 Démarrage rapide avec Docker

### Prérequis
- Docker et Docker Compose installés
- Git (pour cloner le repository)

### Installation

1. **Cloner le repository**
```bash
git clone [VOTRE_LIEN_GITHUB]
cd appareils-app
```

2. **Lancer l'application avec Docker Compose**
```bash
docker-compose up -d
```

3. **Accéder aux services**
- Frontend Angular : http://localhost:4200
- Backend API : http://localhost:3001/api/appareils
- MongoDB Express : http://localhost:8081 (admin/admin123)

### Commandes Docker utiles

```bash
# Voir les logs
docker-compose logs -f

# Arrêter les services
docker-compose down

# Reconstruire les images
docker-compose build --no-cache

# Voir les conteneurs en cours
docker ps
```

## 📁 Structure du projet

```
appareils-app/
├── src/                          # Frontend Angular
│   ├── app/
│   │   ├── appareil/            # Composant appareil
│   │   ├── appareil-dashboard/  # Dashboard principal
│   │   ├── appareil-detail/     # Détail d'un appareil
│   │   ├── authentif/           # Authentification
│   │   ├── contact/             # Contact
│   │   ├── welcome/             # Page d'accueil
│   │   ├── services/            # Services Angular
│   │   └── models/               # Modèles TypeScript
├── backend/                      # Backend Node.js
│   ├── models/                   # Modèles MongoDB
│   └── routes/                   # Routes API
├── docker-compose.yml            # Configuration Docker
├── Dockerfile.frontend           # Image Angular
├── Dockerfile.backend            # Image Node.js
└── nginx.conf                    # Configuration Nginx
```

## 🔧 Configuration

### Variables d'environnement

Le backend utilise les variables suivantes (déjà configurées dans docker-compose.yml):
- `NODE_ENV=production`
- `MONGODB_URI=mongodb://mongo:27017/appareilsDB`

### Ports
- **4200** : Frontend Angular
- **3001** : Backend Node.js
- **27017** : MongoDB
- **8081** : MongoDB Express (interface web)

## 🧪 Tests

### Test du backend
```bash
# Liste des appareils
curl http://localhost:3001/api/appareils

# Créer un appareil
curl -X POST http://localhost:3001/api/appareils \
  -H "Content-Type: application/json" \
  -d '{"name":"Nouvel Appareil","status":"Allumé"}'
```

### Test du frontend
Ouvrir http://localhost:4200 dans votre navigateur.

## 🚀 Déploiement sur GitHub/GitLab

1. **Créer un repository sur GitHub/GitLab**

2. **Pousser le code**
```bash
git init
git add .
git commit -m "Initial commit - Appareils App with Docker"
git branch -M main
git remote add origin [VOTRE_LIEN_REPOSITORY]
git push -u origin main
```

3. **Vérifier que tous les fichiers Docker sont présents**
- `docker-compose.yml`
- `Dockerfile.frontend`
- `Dockerfile.backend`
- `nginx.conf`
- `.dockerignore`

## 📋 Fonctionnalités

- ✅ Liste des appareils avec statut (Allumé/Éteint)
- ✅ Boutons pour allumer/éteindre chaque appareil
- ✅ Boutons "Allumer tout" / "Éteindre tout"
- ✅ Responsive design avec Bootstrap
- ✅ Routing Angular
- ✅ Communication avec backend via HTTP
- ✅ CRUD complet avec MongoDB
- ✅ Interface MongoDB Express pour gestion DB

## 🛠️ Technologies utilisées

- **Frontend** : Angular 17, TypeScript, Bootstrap 5
- **Backend** : Node.js, Express.js
- **Database** : MongoDB
- **Containerisation** : Docker, Docker Compose
- **Web Server** : Nginx

## 🔍 Support

Pour toute question ou problème, ouvrez une issue sur GitHub/GitLab.

## 📄 License

Ce projet est sous licence MIT.
