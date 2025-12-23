# 📚 Documentation - Interface Administrateur

## 📋 Table des matières

1. [Vue d'ensemble](#vue-densemble)
2. [Accès à l'interface admin](#accès-à-linterface-admin)
3. [Structure des pages](#structure-des-pages)
4. [Fonctionnalités](#fonctionnalités)
5. [Guide d'utilisation](#guide-dutilisation)
6. [Architecture technique](#architecture-technique)
7. [Connexion à la base de données](#connexion-à-la-base-de-données)
8. [Personnalisation](#personnalisation)

---

## 🎯 Vue d'ensemble

L'interface administrateur permet de gérer complètement l'école :
- ✅ Gestion des élèves (ajout, modification, suppression)
- ✅ Saisie et gestion des notes
- ✅ Vue d'ensemble avec statistiques
- ✅ Interface intuitive et responsive

### Différence entre les accès

| Type d'accès | URL | Authentification | Fonctionnalités |
|--------------|-----|------------------|-----------------|
| **Parent** | `/` | Matricule uniquement | Consultation des notes et bulletins |
| **Admin** | `/admin/*` | Mot de passe | Gestion complète (CRUD élèves, notes) |

---

## 🔐 Accès à l'interface admin

### Étape 1 : Page d'accueil
1. Ouvrez votre navigateur sur : `http://localhost:3000`
2. Vous verrez deux options :
   - **👨‍👩‍👧‍👦 Espace Parent** (bleu)
   - **🔐 Espace Admin** (gris)

### Étape 2 : Connexion admin
1. Cliquez sur **"Espace Admin"**
2. Entrez le mot de passe : `admin2024`
3. Cliquez sur **"Se connecter"**

### Étape 3 : Accès au dashboard
Une fois connecté, vous êtes redirigé vers `/admin/dashboard`

### Déconnexion
Cliquez sur le bouton **🚪 Déconnexion** en bas de la sidebar

---

## 🗂️ Structure des pages

```
/                           → Page d'accueil unifiée (choix Parent/Admin)
├── /admin/dashboard        → 📊 Dashboard principal
├── /admin/students         → 👥 Liste des élèves
│   ├── /new               → ➕ Ajouter un élève
│   └── /[id]/edit         → ✏️ Modifier un élève
└── /admin/grades           → 📝 Gestion des notes
    └── /add               → ➕ Ajouter une note
```

---

## ⚡ Fonctionnalités

### 📊 Dashboard (`/admin/dashboard`)

**Statistiques affichées :**
- Nombre total d'élèves
- Nombre total de notes
- Nombre de bulletins
- Moyenne générale de l'école

**Sections :**
- Cartes de statistiques (4 indicateurs clés)
- Liste des élèves récents
- Actions rapides (3 boutons : ajouter élève, saisir notes, gérer élèves)

### 👥 Gestion des élèves (`/admin/students`)

**Liste des élèves :**
- Tableau avec : Matricule, Nom complet, Classe, Année scolaire
- Barre de recherche (filtre par matricule, nom, prénom ou classe)
- Compteur d'élèves trouvés

**Actions disponibles :**
- **👁️ Voir** : Ouvre le profil élève (vue parent) dans un nouvel onglet
- **✏️ Modifier** : Édite les informations de l'élève
- **🗑️ Supprimer** : Supprime l'élève (avec confirmation)

### ➕ Ajouter un élève (`/admin/students/new`)

**Formulaire :**
```
- Matricule * (texte unique, ex: MAT2024003)
- Prénom * (texte)
- Nom * (texte)
- Classe * (sélection : 6ème A, 6ème B, 5ème A, 5ème B, 4ème A, 4ème B, 3ème A, 3ème B)
- Année scolaire * (sélection : 2023-2024, 2024-2025, 2025-2026)
```

**Validation :**
- Tous les champs marqués * sont obligatoires
- Messages d'erreur en rouge sous chaque champ

**Boutons :**
- **✅ Enregistrer l'élève** : Sauvegarde les données
- **Annuler** : Retour à la liste

### ✏️ Modifier un élève (`/admin/students/[id]/edit`)

**Même formulaire que "Ajouter"** mais pré-rempli avec les données existantes

**Bouton :**
- **💾 Enregistrer les modifications**

### 📝 Gestion des notes (`/admin/grades`)

**Filtres :**
- Sélection de l'élève (menu déroulant)
- Sélection du trimestre (1, 2 ou 3)

**Affichage :**
- Carte d'information de l'élève sélectionné
- Tableau des notes avec :
  - Matière
  - Note (avec couleur : vert ≥16, bleu ≥14, jaune ≥10, rouge <10)
  - Coefficient
  - Commentaire
  - Actions (✏️ Modifier, 🗑️ Supprimer)
- Calcul automatique de la moyenne du trimestre

### ➕ Ajouter une note (`/admin/grades/add`)

**Formulaire :**
```
- Élève * (sélection : liste de tous les élèves)
- Matière * (sélection : Mathématiques, Français, Anglais, etc.)
- Note * (nombre entre 0 et 20, pas de 0.5)
- Coefficient * (sélection : 1, 2, 3, 4, 5)
- Trimestre * (sélection : 1, 2, 3)
- Commentaire (texte libre, optionnel)
```

**Prévisualisation :**
Une carte affiche l'élève sélectionné avec sa photo, nom et classe

**Boutons :**
- **✅ Enregistrer la note**
- **Annuler**

---

## 📖 Guide d'utilisation

### Scénario 1 : Ajouter un nouvel élève

1. Connectez-vous à l'admin
2. Cliquez sur **"👥 Élèves"** dans la sidebar
3. Cliquez sur **"➕ Ajouter un élève"**
4. Remplissez le formulaire :
   - Matricule : `MAT2024003`
   - Prénom : `Jean`
   - Nom : `Dupont`
   - Classe : `5ème A`
   - Année : `2023-2024`
5. Cliquez sur **"✅ Enregistrer l'élève"**
6. Confirmation affichée → Redirection vers la liste

### Scénario 2 : Modifier un élève existant

1. Allez dans **"👥 Élèves"**
2. Trouvez l'élève dans la liste
3. Cliquez sur **"✏️ Modifier"**
4. Modifiez les champs nécessaires
5. Cliquez sur **"💾 Enregistrer les modifications"**

### Scénario 3 : Saisir des notes

1. Cliquez sur **"📝 Notes"** dans la sidebar
2. Sélectionnez un élève dans le menu déroulant
3. Sélectionnez le trimestre
4. Cliquez sur **"➕ Ajouter une note"**
5. Remplissez le formulaire :
   - L'élève est déjà sélectionné
   - Choisissez la matière : `Mathématiques`
   - Entrez la note : `15.5`
   - Choisissez le coefficient : `4`
   - Trimestre déjà sélectionné
   - Commentaire optionnel : `Bon travail`
6. Cliquez sur **"✅ Enregistrer la note"**

### Scénario 4 : Consulter les statistiques

1. Allez sur **"📊 Dashboard"**
2. Visualisez :
   - Nombre total d'élèves
   - Nombre de notes saisies
   - Moyenne générale de l'école
3. Accédez rapidement aux actions courantes via les cartes

---

## 🏗️ Architecture technique

### Structure des fichiers

```
src/
├── app/
│   ├── page.tsx                          # Page d'accueil unifiée (Parent/Admin)
│   ├── admin/
│   │   ├── dashboard/
│   │   │   └── page.tsx                  # Dashboard principal
│   │   ├── students/
│   │   │   ├── page.tsx                  # Liste des élèves
│   │   │   ├── new/
│   │   │   │   └── page.tsx              # Ajouter un élève
│   │   │   └── [id]/
│   │   │       └── edit/
│   │   │           └── page.tsx          # Modifier un élève
│   │   └── grades/
│   │       ├── page.tsx                  # Gestion des notes
│   │       └── add/
│   │           └── page.tsx              # Ajouter une note
│   └── student/
│       └── [matricule]/                  # Vue parent (inchangée)
│
├── components/
│   ├── admin/
│   │   ├── AdminLayout.tsx               # Layout avec sidebar + auth
│   │   └── AdminSidebar.tsx              # Navigation sidebar
│   └── [autres composants parents...]
│
└── lib/
    └── mockData.ts                       # Données de démonstration
```

### Composants clés

#### `AdminLayout.tsx`
```tsx
// Wrapper pour toutes les pages admin
// - Vérifie l'authentification (sessionStorage)
// - Affiche la sidebar
// - Redirige vers "/" si non authentifié
```

#### `AdminSidebar.tsx`
```tsx
// Navigation latérale
// - Dashboard, Élèves, Notes
// - Bouton de déconnexion
// - Highlight de la page active
```

### Authentification

**Mécanisme actuel (simple) :**
```javascript
// Connexion
sessionStorage.setItem('adminAuth', 'true')

// Vérification
const isAuth = sessionStorage.getItem('adminAuth')

// Déconnexion
sessionStorage.removeItem('adminAuth')
```

**Mot de passe par défaut :** `admin2024`

**⚠️ Note :** C'est une authentification basique pour la démo. Pour la production, utilisez :
- JWT tokens
- Base de données pour les comptes admin
- Hashage des mots de passe (bcrypt)
- Sessions sécurisées

### Données actuelles

**Source :** `src/lib/mockData.ts`

```javascript
// Données en mémoire (réinitialisées au redémarrage)
export const mockStudents = [...]
export const mockGrades = [...]
export const mockReportCards = [...]
```

**⚠️ Limitation :** Les modifications ne sont pas persistées (données en RAM)

---

## 💾 Connexion à la base de données

### Étape 1 : Configuration Prisma

Le schéma Prisma est déjà défini dans `prisma/schema.prisma` :

```prisma
model Student {
  id            String   @id @default(uuid())
  matricule     String   @unique
  firstName     String
  lastName      String
  class         String
  schoolYear    String
  photoUrl      String?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  grades        Grade[]
  reportCards   ReportCard[]
}

model Grade {
  id          String   @id @default(uuid())
  studentId   String
  subject     String
  grade       Float
  trimester   Int
  coefficient Float    @default(1.0)
  comment     String?
  createdAt   DateTime @default(now())
  
  student     Student  @relation(fields: [studentId], references: [id], onDelete: Cascade)
}

model ReportCard {
  id          String   @id @default(uuid())
  studentId   String
  trimester   Int
  average     Float
  pdfUrl      String?
  observations String?
  createdAt   DateTime @default(now())
  
  student     Student  @relation(fields: [studentId], references: [id], onDelete: Cascade)
}
```

### Étape 2 : Initialiser la base de données

```bash
# 1. Installer Prisma Client
npm install @prisma/client

# 2. Générer le client Prisma
npx prisma generate

# 3. Créer la base de données
npx prisma db push

# 4. (Optionnel) Seed les données de test
npx prisma db seed
```

### Étape 3 : Remplacer mockData par Prisma

**Exemple : Créer un élève**

Remplacer dans `src/app/admin/students/new/page.tsx` :

```tsx
// ❌ AVANT (mockData)
const handleSubmit = (e: React.FormEvent) => {
  console.log('Données à sauvegarder:', formData)
  alert('Élève ajouté avec succès!')
  router.push('/admin/students')
}

// ✅ APRÈS (Prisma)
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  
  try {
    const response = await fetch('/api/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
    
    if (response.ok) {
      alert('Élève ajouté avec succès!')
      router.push('/admin/students')
    }
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de l\'ajout')
  }
}
```

**Créer l'API Route** : `src/app/api/students/route.ts`

```tsx
import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function POST(request: Request) {
  try {
    const data = await request.json()
    
    const student = await prisma.student.create({
      data: {
        matricule: data.matricule,
        firstName: data.firstName,
        lastName: data.lastName,
        class: data.class,
        schoolYear: data.schoolYear,
      },
    })
    
    return NextResponse.json(student)
  } catch (error) {
    return NextResponse.json({ error: 'Erreur' }, { status: 500 })
  }
}

export async function GET() {
  const students = await prisma.student.findMany({
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(students)
}
```

### Étape 4 : Autres opérations CRUD

**Modifier un élève** : `PUT /api/students/[id]`
**Supprimer un élève** : `DELETE /api/students/[id]`
**Ajouter une note** : `POST /api/grades`

---

## 🎨 Personnalisation

### Changer le mot de passe admin

**Fichier :** `src/app/page.tsx`

```tsx
// Ligne ~22
if (password === 'admin2024') {  // ← Changez ici
  sessionStorage.setItem('adminAuth', 'true')
  router.push('/admin/dashboard')
}
```

### Ajouter une classe

**Fichier :** `src/app/admin/students/new/page.tsx`

```tsx
// Ligne ~82
<select id="class" ...>
  <option value="6ème A">6ème A</option>
  <option value="6ème B">6ème B</option>
  {/* Ajoutez vos classes ici */}
  <option value="6ème C">6ème C</option>
</select>
```

### Ajouter une matière

**Fichier :** `src/app/admin/grades/add/page.tsx`

```tsx
// Ligne ~7
const subjects = [
  'Mathématiques',
  'Français',
  'Anglais',
  // Ajoutez vos matières ici
  'Espagnol',
  'Informatique',
]
```

### Modifier les couleurs

**Fichier :** `src/app/globals.css`

```css
:root {
  --primary: #1E40AF;      /* Bleu principal */
  --primary-light: #EFF6FF; /* Bleu clair */
  --text-gray: #6B7280;     /* Gris texte */
  --success: #16A34A;       /* Vert */
  --danger: #DC2626;        /* Rouge */
}
```

### Ajouter une page admin

1. Créer le dossier : `src/app/admin/nouvelle-page/`
2. Créer le fichier : `page.tsx`
3. Utiliser le layout :

```tsx
'use client'
import AdminLayout from '@/components/admin/AdminLayout'

export default function NouvellePage() {
  return (
    <AdminLayout>
      <div className="p-8">
        <h1>Ma nouvelle page</h1>
      </div>
    </AdminLayout>
  )
}
```

4. Ajouter dans la sidebar : `src/components/admin/AdminSidebar.tsx`

```tsx
const navItems = [
  { icon: '📊', label: 'Dashboard', href: '/admin/dashboard' },
  { icon: '👥', label: 'Élèves', href: '/admin/students' },
  { icon: '📝', label: 'Notes', href: '/admin/grades' },
  { icon: '🆕', label: 'Nouvelle', href: '/admin/nouvelle-page' }, // ← Ajout
]
```

---

## 🔧 Dépannage

### Erreur 404 sur `/admin/dashboard`

**Problème :** Le fichier `dashboard/page.tsx` n'existe pas
**Solution :** Vérifiez que le fichier existe dans `src/app/admin/dashboard/page.tsx`

### Erreur "Module not found: AdminLayout"

**Problème :** Le composant `AdminLayout` n'est pas trouvé
**Solution :** Vérifiez que `src/components/admin/AdminLayout.tsx` existe

### La connexion admin ne fonctionne pas

**Vérifications :**
1. Le mot de passe est-il `admin2024` ?
2. Le serveur tourne-t-il sur le bon port ?
3. Ouvrez la console du navigateur (F12) pour voir les erreurs

### Les modifications ne sont pas sauvegardées

**Explication :** Les données sont en mémoire (`mockData.ts`)
**Solution :** Connectez à la vraie base de données (voir section "Connexion à la base de données")

### Redirection automatique vers "/"

**Problème :** L'authentification admin est perdue
**Cause :** `sessionStorage` est effacé (onglet fermé, cache vidé)
**Solution :** Reconnectez-vous avec le mot de passe

---

## 📊 Fonctionnalités à venir

### Phase 2 (À implémenter)

- [ ] **Connexion à Prisma** : Persistance des données
- [ ] **Gestion des bulletins** : Créer/modifier/télécharger PDF
- [ ] **Import CSV** : Ajouter plusieurs élèves en masse
- [ ] **Export Excel** : Exporter les notes
- [ ] **Statistiques avancées** : Graphiques par classe, matière
- [ ] **Gestion des professeurs** : Assigner des matières
- [ ] **Historique** : Logs des modifications

### Phase 3 (Production)

- [ ] **Authentification JWT** : Sécurité renforcée
- [ ] **Comptes utilisateurs** : Multi-admins avec rôles
- [ ] **Permissions** : Admin, Professeur, Secrétaire
- [ ] **Notifications** : Alertes pour notes faibles
- [ ] **API REST complète** : Documentation Swagger
- [ ] **Tests unitaires** : Jest + React Testing Library

---

## 📞 Support

### Fichiers importants

| Fichier | Description |
|---------|-------------|
| `doc/DOCUMENTATION_ADMIN.md` | Ce fichier - Guide admin complet |
| `doc/README.md` | Documentation générale du projet |
| `doc/ARCHITECTURE.md` | Architecture technique détaillée |

### Ressources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

**📅 Dernière mise à jour :** 23 Décembre 2024  
**✍️ Version :** 1.0  
**🏫 Projet :** Portail Parents - Interface Admin
