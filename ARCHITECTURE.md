# 🏗️ Architecture de l'Application

## 📐 Vue d'ensemble

Application Next.js 14 avec App Router, TypeScript, Tailwind CSS et Prisma.

## 🗂️ Structure détaillée

```
portail-parents/
│
├── 📁 src/
│   ├── 📁 app/                          # Routes Next.js (App Router)
│   │   ├── layout.tsx                   # Layout principal + Meta PWA
│   │   ├── page.tsx                     # 🏠 Page d'accueil (Frame 01)
│   │   ├── globals.css                  # Styles Tailwind + classes custom
│   │   │
│   │   └── 📁 student/[matricule]/      # Routes dynamiques élève
│   │       ├── page.tsx                 # 👤 Profil élève (Frame 02)
│   │       ├── 📁 grades/
│   │       │   └── page.tsx            # 📊 Notes (Frame 03)
│   │       ├── 📁 progress/
│   │       │   └── page.tsx            # 📈 Progression (Frame 04)
│   │       └── 📁 reports/
│   │           └── page.tsx            # 📄 Bulletins (Frame 05)
│   │
│   ├── 📁 components/                   # Composants réutilisables
│   │   ├── Header.tsx                   # Header avec logo
│   │   ├── StudentCard.tsx              # Carte élève avec avatar
│   │   ├── ActionCard.tsx               # Cartes cliquables (Notes/Progression/Bulletins)
│   │   ├── GradeTable.tsx               # Tableau des notes avec code couleur
│   │   └── AverageCard.tsx              # Carte moyenne avec gradient
│   │
│   └── 📁 lib/
│       └── mockData.ts                  # Données de démonstration
│
├── 📁 prisma/
│   └── schema.prisma                    # Schéma BDD (Student, Grade, ReportCard)
│
├── 📁 public/
│   ├── manifest.json                    # Configuration PWA
│   └── favicon.ico
│
├── 📄 Configuration
│   ├── package.json                     # Dépendances
│   ├── tsconfig.json                    # Config TypeScript
│   ├── tailwind.config.ts               # Design system
│   ├── next.config.js                   # Config Next.js + PWA
│   ├── postcss.config.js                # Config PostCSS
│   └── .env                             # Variables d'environnement
│
└── 📄 Documentation
    ├── README.md                        # Documentation principale
    ├── GUIDE_DEMARRAGE.md               # Guide rapide
    └── ARCHITECTURE.md                  # Ce fichier
```

## 🎨 Design System

### Couleurs (Tailwind)

```css
primary: #1E40AF        → bg-primary, text-primary
primary-light: #EFF6FF  → bg-primary-light
success: #16A34A        → text-success
danger: #DC2626         → text-danger
textGray: #6B7280       → text-textGray
```

### Classes CSS personnalisées

```css
.card                   → Carte blanche avec shadow
.btn-primary            → Bouton bleu principal
.input-field            → Champ de formulaire
.container-custom       → Container responsive max-w-7xl
```

## 🔄 Flux de navigation

```
┌─────────────────┐
│   Page Accueil  │  /
│  (Recherche)    │
└────────┬────────┘
         │ Entre matricule
         ▼
┌─────────────────┐
│  Profil Élève   │  /student/MAT2024001
│  (3 cartes)     │
└────────┬────────┘
         │
    ┌────┴────┬─────────┐
    ▼         ▼         ▼
┌───────┐ ┌────────┐ ┌─────────┐
│ Notes │ │Progress│ │Bulletins│
└───────┘ └────────┘ └─────────┘
```

## 🗄️ Modèle de données (Prisma)

### Student
```prisma
id          String    (UUID)
matricule   String    (Unique)
firstName   String
lastName    String
class       String
schoolYear  String
photoUrl    String?
```

### Grade
```prisma
id          String    (UUID)
studentId   String    (FK → Student)
subject     String
grade       Float
trimester   Int       (1, 2, 3)
coefficient Float
comment     String?
```

### ReportCard
```prisma
id           String   (UUID)
studentId    String   (FK → Student)
trimester    Int
average      Float
pdfUrl       String?
observations String?
```

## 🎯 Fonctionnalités par page

### 1. Page Accueil (`/`)
- ✅ Input matricule avec validation
- ✅ Bouton de recherche
- ✅ Message sécurisé
- ✅ Aide avec matricules de test

### 2. Profil Élève (`/student/[matricule]`)
- ✅ Carte élève (avatar, nom, classe)
- ✅ 3 cartes d'action cliquables
- ✅ Navigation vers sous-pages
- ✅ Bouton retour

### 3. Notes (`/student/[matricule]/grades`)
- ✅ Filtres par trimestre
- ✅ Tableau avec code couleur (vert/orange/rouge)
- ✅ Carte moyenne générale
- ✅ Responsive

### 4. Progression (`/student/[matricule]/progress`)
- ✅ Graphique ligne (Recharts)
- ✅ Évolution par trimestre
- ✅ Statistiques résumées
- ✅ Axes X/Y configurés

### 5. Bulletins (`/student/[matricule]/reports`)
- ✅ Liste des bulletins
- ✅ Boutons Voir / Télécharger
- ✅ Observations affichées
- ✅ Design cartes

## 📱 Configuration PWA

### Fichiers générés
- `manifest.json` - Métadonnées de l'app
- `sw.js` - Service Worker (auto-généré par next-pwa)

### Fonctionnalités
- ✅ Installation sur écran d'accueil
- ✅ Mode standalone
- ✅ Thème personnalisé (#1E40AF)
- ✅ Icônes 192x192 et 512x512

## 🔧 Technologies

| Tech | Version | Usage |
|------|---------|-------|
| Next.js | 14.1.0 | Framework React |
| TypeScript | 5.x | Typage statique |
| Tailwind CSS | 3.3.0 | Styles utilitaires |
| Prisma | 5.8.0 | ORM Database |
| Recharts | 2.10.4 | Graphiques |
| next-pwa | 5.6.0 | PWA |

## 🚀 Déploiement

### Vercel (recommandé)
```bash
npm install -g vercel
vercel
```

### Autres plateformes
- Netlify
- Railway
- Render
- AWS Amplify

### Variables d'environnement requises
```
DATABASE_URL="postgresql://..."
```

## 🔐 Sécurité (à implémenter)

- [ ] Authentification JWT
- [ ] Hash des mots de passe
- [ ] Rate limiting
- [ ] CSRF protection
- [ ] Validation Zod
- [ ] Permissions par rôle

## 📈 Améliorations futures

### Court terme
- [ ] Authentification parents
- [ ] Export PDF réel
- [ ] Upload de photos élèves
- [ ] Mode sombre

### Moyen terme
- [ ] Notifications push
- [ ] Messagerie parent-prof
- [ ] Planning des devoirs
- [ ] Absences/Retards

### Long terme
- [ ] Application mobile native
- [ ] Intégration cahier de texte
- [ ] Paiement en ligne (cantine, etc.)
- [ ] Module professeur
