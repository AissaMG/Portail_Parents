# 🎓 Portail Parents - Application Web Progressive

Application web moderne pour la consultation des résultats scolaires et la gestion administrative, conçue pour être utilisée sur desktop et installable sur mobile comme une PWA.

## ✨ Fonctionnalités

### 👨‍👩‍👧‍👦 Espace Parent
- 🔍 **Recherche par matricule** - Accès simple avec numéro de matricule (sans mot de passe)
- 👤 **Profil élève** - Informations détaillées de l'élève
- 📊 **Notes** - Consultation des notes par matière et trimestre
- 📈 **Progression** - Visualisation graphique de l'évolution
- 📄 **Bulletins** - Accès et téléchargement des bulletins PDF
- 📱 **PWA** - Installation sur mobile (iPhone/Android)

### 🔐 Espace Administrateur (NOUVEAU !)
- 📊 **Dashboard** - Statistiques et vue d'ensemble de l'école
- 👥 **Gestion des élèves** - Ajouter, modifier, supprimer des élèves
- 📝 **Gestion des notes** - Saisir et modifier les notes par trimestre
- 🔍 **Recherche avancée** - Filtrer élèves par classe, matricule, nom
- 🔐 **Authentification** - Accès sécurisé par mot de passe
- 📈 **Statistiques** - Moyennes, nombre d'élèves, notes saisies

## 🎨 Design System

### Couleurs
- **Bleu principal**: `#1E40AF`
- **Bleu clair**: `#EFF6FF`
- **Gris texte**: `#6B7280`
- **Vert succès**: `#16A34A`
- **Rouge échec**: `#DC2626`

### Police
- **Inter** / Poppins

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Créer le fichier .env
cp .env.example .env

# Initialiser la base de données Prisma (optionnel)
npx prisma generate
npx prisma db push

# Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🎯 Accès aux interfaces

### 👨‍👩‍👧‍👦 Mode Parent
1. Allez sur http://localhost:3000
2. Cliquez sur **"Espace Parent"**
3. Entrez un matricule : `MAT2024001` ou `MAT2024002`
4. Consultez les résultats

### 🔐 Mode Administrateur
1. Allez sur http://localhost:3000
2. Cliquez sur **"Espace Admin"**
3. Entrez le mot de passe : `admin2024`
4. Accédez au dashboard admin

**📖 Pour plus de détails sur l'interface admin, consultez [DOCUMENTATION_ADMIN.md](DOCUMENTATION_ADMIN.md)**

## 📱 Tester la PWA

### Sur Desktop (Chrome/Edge)
1. Ouvrir l'application en mode production (`npm run build && npm start`)
2. Cliquer sur l'icône d'installation dans la barre d'adresse

### Sur iPhone
1. Ouvrir dans Safari
2. Appuyer sur le bouton de partage
3. Sélectionner "Sur l'écran d'accueil"

## 🧪 Données de test

L'application utilise des données mock pour la démonstration :

### Élèves de test
- **Matricule 1**: `MAT2024001` - Sophie Martin (3ème A)
- **Matricule 2**: `MAT2024002` - Lucas Dubois (4ème B)

### Compte administrateur
- **Mot de passe**: `admin2024`

**Note :** Les données sont actuellement stockées en mémoire (mockData.ts). Pour persister les données, connectez-vous à une vraie base de données Prisma. Voir [DOCUMENTATION_ADMIN.md](DOCUMENTATION_ADMIN.md) section "Connexion à la base de données".

## 📁 Structure du projet

```
portail-parents/
├── src/
│   ├── app/                          # Pages Next.js
│   │   ├── page.tsx                  # Page d'accueil unifiée (Parent/Admin)
│   │   ├── student/                  # 👨‍👩‍👧‍👦 ESPACE PARENT
│   │   │   └── [matricule]/
│   │   │       ├── page.tsx          # Profil élève
│   │   │       ├── grades/           # Notes
│   │   │       ├── progress/         # Progression
│   │   │       └── reports/          # Bulletins
│   │   ├── admin/                    # 🔐 ESPACE ADMIN (NOUVEAU !)
│   │   │   ├── dashboard/            # Dashboard avec stats
│   │   │   ├── students/             # Gestion élèves
│   │   │   │   ├── page.tsx          # Liste
│   │   │   │   ├── new/              # Ajouter
│   │   │   │   └── [id]/edit/        # Modifier
│   │   │   └── grades/               # Gestion notes
│   │   │       ├── page.tsx          # Liste
│   │   │       └── add/              # Ajouter
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/                   # Composants réutilisables
│   │   ├── admin/                    # Composants admin
│   │   │   ├── AdminLayout.tsx       # Layout avec sidebar
│   │   │   └── AdminSidebar.tsx      # Navigation
│   │   ├── Header.tsx
│   │   ├── StudentCard.tsx
│   │   ├── ActionCard.tsx
│   │   ├── GradeTable.tsx
│   │   └── AverageCard.tsx
│   └── lib/
│       └── mockData.ts               # Données de démonstration
├── doc/                              # 📚 Documentation
│   ├── README.md                     # Ce fichier
│   ├── DOCUMENTATION_ADMIN.md        # Guide admin complet
│   ├── ARCHITECTURE.md
│   └── [autres docs...]
├── prisma/
│   └── schema.prisma                 # Schéma de base de données
├── public/                           # Assets statiques
│   └── manifest.json                 # Configuration PWA
└── package.json
```

## 🗄️ Base de données (Prisma)

Le schéma inclut:
- **Student** - Informations élèves
- **Grade** - Notes par matière
- **ReportCard** - Bulletins trimestriels

### Migrer vers une vraie base de données

1. Modifier `DATABASE_URL` dans `.env`
2. Exécuter `npx prisma db push`
3. Remplacer `mockData.ts` par des appels Prisma

## 🛠️ Technologies utilisées

- **Next.js 14** - Framework React
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styles utilitaires
- **Prisma** - ORM base de données
- **Recharts** - Graphiques
- **next-pwa** - Configuration PWA

## 📐 Maquette Figma

L'application est conçue d'après une maquette Figma professionnelle avec:
- Layout 1440x900 (Desktop)
- Grille 12 colonnes
- Design responsive Desktop → Mobile
- 6 frames principaux

## 🎯 Prochaines étapes

### Phase 2 - En cours
- [x] Interface administrateur
- [x] Gestion des élèves (CRUD)
- [x] Gestion des notes
- [x] Dashboard avec statistiques
- [ ] Connexion base de données Prisma
- [ ] Persistance des données

### Phase 3 - À venir
- [ ] Authentification JWT sécurisée
- [ ] Multi-utilisateurs admin (rôles et permissions)
- [ ] Gestion des bulletins PDF
- [ ] Import/Export CSV
- [ ] Notifications push
- [ ] Mode hors ligne
- [ ] Système de messagerie parent-professeur
- [ ] API REST complète

**📖 Voir la roadmap complète dans [DOCUMENTATION_ADMIN.md](DOCUMENTATION_ADMIN.md)**

## 📝 License

MIT
