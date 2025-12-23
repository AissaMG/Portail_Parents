# 🚀 Guide de Démarrage Rapide

## Installation en 3 étapes

### 1️⃣ Installer les dépendances
```bash
cd portail-parents
npm install
```

### 2️⃣ Initialiser Prisma
```bash
npx prisma generate
```

### 3️⃣ Lancer l'application
```bash
npm run dev
```

L'application sera disponible sur **http://localhost:3000**

## 🎯 Tester l'application

### Matricules de test
- `MAT2024001` - Sophie Martin (3ème A)
- `MAT2024002` - Lucas Dubois (4ème B)

### Pages disponibles
1. **Accueil** (`/`) - Recherche par matricule
2. **Profil élève** (`/student/MAT2024001`) - Vue d'ensemble
3. **Notes** (`/student/MAT2024001/grades`) - Tableau des notes
4. **Progression** (`/student/MAT2024001/progress`) - Graphique d'évolution
5. **Bulletins** (`/student/MAT2024001/reports`) - Bulletins trimestriels

## 📱 Tester la PWA

### Mode production
```bash
npm run build
npm start
```

### Sur iPhone
1. Ouvrir dans Safari
2. Partager → "Sur l'écran d'accueil"
3. L'app s'installe comme une application native

### Sur Chrome/Edge Desktop
1. Icône d'installation dans la barre d'adresse
2. Cliquer pour installer

## 🎨 Correspondance Maquette → Code

| Frame Figma | Route | Fichier |
|-------------|-------|---------|
| 01-Home-Search | `/` | `src/app/page.tsx` |
| 02-Student-Profile | `/student/[matricule]` | `src/app/student/[matricule]/page.tsx` |
| 03-Notes | `/student/[matricule]/grades` | `src/app/student/[matricule]/grades/page.tsx` |
| 04-Progression | `/student/[matricule]/progress` | `src/app/student/[matricule]/progress/page.tsx` |
| 05-Bulletins | `/student/[matricule]/reports` | `src/app/student/[matricule]/reports/page.tsx` |

## 🎨 Design System Implémenté

### Couleurs Tailwind
- `bg-primary` → #1E40AF
- `bg-primary-light` → #EFF6FF
- `text-success` → #16A34A
- `text-danger` → #DC2626
- `text-textGray` → #6B7280

### Classes CSS personnalisées
- `.card` - Carte avec shadow
- `.btn-primary` - Bouton principal
- `.input-field` - Champ de formulaire
- `.container-custom` - Container responsive

## 🔧 Personnalisation

### Ajouter de nouveaux élèves
Modifier `src/lib/mockData.ts` :
```typescript
export const mockStudents = [
  {
    id: '3',
    matricule: 'MAT2024003',
    firstName: 'Prénom',
    lastName: 'Nom',
    class: '5ème C',
    schoolYear: '2023-2024',
  },
]
```

### Modifier les couleurs
Modifier `tailwind.config.ts` :
```typescript
colors: {
  primary: {
    DEFAULT: '#VOTRE_COULEUR',
  },
}
```

## 📊 Utiliser une vraie base de données

1. Installer PostgreSQL/MySQL
2. Modifier `.env` :
```
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
```
3. Migrer :
```bash
npx prisma db push
```

## 🐛 Résolution de problèmes

### Erreur Prisma
```bash
npx prisma generate
```

### Port 3000 déjà utilisé
```bash
PORT=3001 npm run dev
```

### Recharts ne s'affiche pas
Vérifier que vous avez bien installé `recharts` :
```bash
npm install recharts
```

## 📝 Présentation client

**Points clés à mentionner :**
- ✅ Application web progressive (PWA)
- ✅ Installable sur mobile comme une app native
- ✅ Design moderne et responsive
- ✅ Prête pour production avec base de données réelle
- ✅ Code TypeScript sécurisé
- ✅ Performance optimisée Next.js 14
