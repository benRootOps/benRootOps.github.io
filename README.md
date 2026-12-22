# NexaChat — Frontend React
## Installation en 4 étapes

### Étape 1 — Prérequis
Tu dois avoir **Node.js** installé sur ton ordinateur.
Vérifie avec cette commande dans ton terminal :
```
node --version
```
Si tu n'as pas Node.js → télécharge-le sur https://nodejs.org (prends la version LTS)

---

### Étape 2 — Copier le fichier d'environnement
Dans le dossier `nexachat-frontend`, copie le fichier `.env.example` et renomme-le `.env` :
```
cp .env.example .env
```
Le fichier `.env` contient deux lignes :
```
VITE_API_URL=http://localhost:8000/api
VITE_SOCKET_URL=http://localhost:6001
```
→ `VITE_API_URL` = l'adresse de ton backend Laravel
→ `VITE_SOCKET_URL` = l'adresse du serveur WebSocket

---

### Étape 3 — Installer les packages
Ouvre un terminal dans le dossier `nexachat-frontend` et lance :
```
npm install
```
Cette commande installe automatiquement tous les packages listés ci-dessous.

---

### Étape 4 — Lancer l'application
```
npm run dev
```
L'application sera disponible sur → **http://localhost:5173**

---

## Liste des packages installés

### Packages principaux
| Package | Version | Rôle |
|---|---|---|
| react | 18.3 | Framework UI |
| react-dom | 18.3 | Rendu dans le navigateur |
| react-router-dom | 6.x | Navigation entre les pages |
| axios | 1.7 | Appels HTTP vers l'API |
| zustand | 4.5 | Gestion de l'état global (auth, chat) |
| @tanstack/react-query | 5.x | Cache et synchronisation des données |
| laravel-echo | 1.16 | Connexion aux canaux WebSocket Laravel |
| socket.io-client | 4.7 | WebSocket temps réel |
| date-fns | 3.x | Formatage des dates |
| react-hot-toast | 2.4 | Notifications (succès, erreur) |
| emoji-picker-react | 4.9 | Sélecteur d'emoji |
| react-dropzone | 14.x | Upload de fichiers par drag & drop |
| clsx | 2.x | Gestion conditionnelle des classes CSS |

### Packages de développement
| Package | Rôle |
|---|---|
| vite | Serveur de développement ultra-rapide |
| @vitejs/plugin-react | Support React dans Vite |
| tailwindcss | Framework CSS utilitaire |
| postcss | Outil de transformation CSS |
| autoprefixer | Compatibilité navigateurs automatique |
| eslint | Détection d'erreurs dans le code |

---

## Structure des dossiers

```
nexachat-frontend/
│
├── index.html              ← Page HTML principale
├── package.json            ← Liste des packages
├── vite.config.js          ← Configuration Vite
├── tailwind.config.js      ← Configuration TailwindCSS
├── postcss.config.js       ← Configuration PostCSS
├── .env                    ← Variables d'environnement (à créer)
│
└── src/
    ├── main.jsx            ← Point d'entrée de l'app
    ├── App.jsx             ← Routes principales
    ├── index.css           ← Styles globaux
    │
    ├── pages/              ← Pages de l'application
    │   ├── Login.jsx       ← Page de connexion
    │   ├── Register.jsx    ← Page d'inscription
    │   ├── Chat.jsx        ← Page principale du chat
    │   ├── Profile.jsx     ← Page de profil
    │   └── Settings.jsx    ← Page des paramètres
    │
    ├── components/         ← Composants réutilisables
    │   ├── Chat/           ← Zone de conversation
    │   ├── Message/        ← Bulles de message, input, typing...
    │   ├── Sidebar/        ← Menu latéral + liste des conversations
    │   ├── Group/          ← Création et gestion de groupes
    │   ├── Contacts/       ← Recherche de contacts
    │   └── UI/             ← Boutons, modals, avatars...
    │
    ├── hooks/              ← Logique réutilisable
    │   ├── useSocket.js    ← WebSocket temps réel
    │   ├── useMessages.js  ← Chargement des messages
    │   ├── useConversations.js
    │   ├── useUsers.js
    │   ├── useNotifications.js
    │   └── useEphemeral.js ← Messages qui disparaissent
    │
    ├── services/           ← Communication avec le backend
    │   ├── api.js          ← Tous les appels API (Axios)
    │   └── socket.js       ← Configuration WebSocket
    │
    ├── store/              ← État global de l'application
    │   ├── authStore.js    ← Utilisateur connecté, token
    │   └── chatStore.js    ← Messages, conversations, typing...
    │
    └── utils/              ← Fonctions utilitaires
        ├── format.js       ← Formatage dates, tailles fichiers
        └── constants.js    ← Constantes (réactions, types...)
```

---

## Commandes disponibles

| Commande | Description |
|---|---|
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Compile l'application pour la production |
| `npm run preview` | Prévisualise la version compilée |
| `npm run lint` | Vérifie les erreurs dans le code |

---

## Important
Le frontend seul ne fonctionnera pas sans le backend Laravel lancé.
Assure-toi que le backend tourne sur `http://localhost:8000` avant de tester.
