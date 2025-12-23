# 🎓 Portail Parents - Application Web Progressive

Application web moderne pour la consultation des résultats scolaires, conçue pour être utilisée sur desktop et installable sur mobile comme une PWA.

## ✨ Fonctionnalités

- 🔍 **Recherche par matricule** - Accès sécurisé avec numéro de matricule
- 👤 **Profil élève** - Informations détaillées de l'élève
- 📊 **Notes** - Consultation des notes par matière et trimestre
- 📈 **Progression** - Visualisation graphique de l'évolution
- 📄 **Bulletins** - Accès et téléchargement des bulletins PDF
- 📱 **PWA** - Installation sur mobile (iPhone/Android)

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

# Initialiser la base de données Prisma
npx prisma generate
npx prisma db push

# Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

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

- **Matricule 1**: `MAT2024001` - Sophie Martin (3ème A)
- **Matricule 2**: `MAT2024002` - Lucas Dubois (4ème B)

## 📁 Structure du projet

```
portail-parents/
├── src/
│   ├── app/                    # Pages Next.js
│   │   ├── page.tsx           # 01-Home-Search
│   │   ├── student/
│   │   │   └── [matricule]/
│   │   │       ├── page.tsx   # 02-Student-Profile
│   │   │       ├── grades/    # 03-Notes
│   │   │       ├── progress/  # 04-Progression
│   │   │       └── reports/   # 05-Bulletins
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/            # Composants réutilisables
│   │   ├── Header.tsx
│   │   ├── StudentCard.tsx
│   │   ├── ActionCard.tsx
│   │   ├── GradeTable.tsx
│   │   └── AverageCard.tsx
│   └── lib/
│       └── mockData.ts        # Données de démonstration
├── prisma/
│   └── schema.prisma          # Schéma de base de données
├── public/                    # Assets statiques
│   └── manifest.json          # Configuration PWA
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

- [ ] Authentification sécurisée
- [ ] API backend réelle
- [ ] Notifications push
- [ ] Mode hors ligne
- [ ] Export PDF des bulletins
- [ ] Système de messagerie parent-professeur

## 📝 License

MIT
