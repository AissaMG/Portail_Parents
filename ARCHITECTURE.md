# Architecture Technique - Portail École

## 📐 Vue d'ensemble

Application Next.js 14 utilisant l'App Router avec une architecture client-side pour la démo et préparée pour une migration vers une architecture full-stack.

---

## 🏛️ Structure de l'application

### Architecture en couches

```
┌─────────────────────────────────────┐
│         Présentation Layer          │
│   (Components, Pages, Styles)       │
├─────────────────────────────────────┤
│          Business Logic             │
│   (Auth, Data Processing)           │
├─────────────────────────────────────┤
│         Data Access Layer           │
│   (Prisma ORM, Mock Data)           │
├─────────────────────────────────────┤
│          Data Storage               │
│   (SQLite / PostgreSQL)             │
└─────────────────────────────────────┘
```

---

## 📁 Organisation des fichiers

### `/src/app` - Pages et Routes

```
app/
├── layout.tsx              # Layout racine global
├── page.tsx                # Page d'accueil (redirection)
├── globals.css             # Styles globaux Tailwind
│
├── login/                  # Page de connexion
│   └── page.tsx           # Formulaire unifié
│
└── admin/                  # Routes protégées
    ├── dashboard/         # Tableau de bord
    ├── students/          # CRUD élèves
    ├── grades/            # Gestion notes
    ├── attendance/        # Présences
    ├── homework/          # Devoirs
    ├── announcements/     # Annonces
    ├── discipline/        # Discipline
    └── finance/           # Finances
```

### `/src/components` - Composants réutilisables

```
components/
└── admin/
    ├── AdminLayout.tsx         # Layout avec header/sidebar
    ├── AdminSidebar.tsx        # Navigation latérale
    ├── ProtectedRoute.tsx      # HOC de protection
    ├── StudentCard.tsx         # Card élève
    ├── GradeTable.tsx          # Tableau de notes
    └── ...
```

### `/src/lib` - Logique métier

```
lib/
├── auth.ts                # Gestion authentification
│   ├── isAuthenticated()
│   ├── getAuthUser()
│   ├── loginAsAdmin()
│   ├── loginAsParent()
│   └── logout()
│
├── mockData.ts            # Données de test
│   ├── mockStudents
│   ├── mockGrades
│   ├── getStudentByMatricule()
│   └── calculateAverage()
│
└── pdfGenerator.ts        # Génération PDF bulletins
```

---

## 🔐 Système d'authentification

### Types

```typescript
type UserRole = 'admin' | 'parent' | null

interface AuthUser {
  role: UserRole
  matricule?: string  // Pour les parents
}
```

### Flux

```
1. LOGIN PAGE
   ↓
2. Validation
   ├─→ Admin (password = "admin123")
   └─→ Parent (matricule valide)
   ↓
3. localStorage.setItem('auth', {...})
   ↓
4. Redirection
   ├─→ Admin: /admin/dashboard
   └─→ Parent: /admin/students/[matricule]
   ↓
5. ProtectedRoute vérifie à chaque navigation
```

### Fonctions principales

```typescript
// Vérifier authentification
isAuthenticated(): boolean

// Récupérer utilisateur
getAuthUser(): AuthUser | null

// Vérifier rôle
isAdmin(): boolean
isParent(): boolean

// Connexion
loginAsAdmin(): void
loginAsParent(matricule: string): void

// Déconnexion
logout(): void
```

---

## 🛡️ Protection des routes

### ProtectedRoute Component

```typescript
<ProtectedRoute allowedRoles={['admin', 'parent']}>
  <AdminLayout>
    {children}
  </AdminLayout>
</ProtectedRoute>
```

### Logique

1. Récupère l'utilisateur via `getAuthUser()`
2. Vérifie si l'utilisateur est authentifié
3. Vérifie si le rôle est autorisé
4. Redirige vers `/login` si non autorisé
5. Affiche le contenu si autorisé

---

## 🎨 Système de design

### Thème

```typescript
// Couleurs principales
primary: blue-600      // Actions principales
secondary: indigo-600  // Actions secondaires
accent: purple-600     // Éléments spéciaux

// États
success: green-600
warning: amber-600
error: red-600
```

### Composants de base

```
Boutons:
- bg-gradient-to-r from-blue-600 to-indigo-600
- hover:scale-105
- shadow-lg

Cards:
- bg-white rounded-3xl
- shadow-xl
- border border-gray-100

Inputs:
- border-2 border-gray-200
- focus:ring-4 focus:ring-blue-500/20
- rounded-xl
```

### Glassmorphism

```css
backdrop-blur-xl
bg-white/80
border border-white/30
```

---

## 📊 Gestion des données

### Mock Data (Développement)

```typescript
// mockData.ts
export const mockStudents: Student[] = [...]
export const mockGrades: Grade[] = [...]
export const mockReportCards: ReportCard[] = [...]

// Helper functions
export function getStudentByMatricule(matricule: string)
export function getGradesByStudent(studentId: number)
export function calculateAverage(grades: Grade[])
```

### Prisma ORM (Production)

```prisma
model Student {
  id          Int      @id @default(autoincrement())
  matricule   String   @unique
  firstName   String
  lastName    String
  grades      Grade[]
  reportCards ReportCard[]
}
```

---

## 🚦 Routing et Navigation

### App Router (Next.js 14)

```
Pages dynamiques:
/admin/students/[matricule]
/admin/students/[matricule]/edit
/admin/reports/[reportId]

Pages statiques:
/login
/admin/dashboard
/admin/students
/admin/grades
```

### Navigation conditionnelle

```typescript
// AdminSidebar.tsx
const navItems = isAdminUser 
  ? adminNavItems    // 8 items
  : parentNavItems   // 1 item
```

---

## 🎭 Rendu et Performance

### Client Side Rendering

Toutes les pages utilisent `'use client'` pour le moment.

### Optimisations

```typescript
// Images
<Image 
  src={...} 
  alt={...} 
  width={...} 
  height={...}
  loading="lazy"
/>

// Dynamic imports
const Component = dynamic(() => import('./Component'))

// Memoization
const memoizedValue = useMemo(() => compute(), [deps])
```

---

## 🔄 État de l'application

### Local State (useState)

```typescript
// Dans les composants
const [searchQuery, setSearchQuery] = useState('')
const [isOpen, setIsOpen] = useState(false)
```

### Authentication State (localStorage)

```typescript
// Stockage persistant
localStorage.getItem('auth')
localStorage.setItem('auth', JSON.stringify(user))
localStorage.removeItem('auth')
```

### Future: React Context ou Zustand

```typescript
// TODO: Pour la production
const { user, login, logout } = useAuth()
```

---

## 🎯 Composants clés

### AdminLayout

```
┌──────────────────────────────────┐
│          Header                   │
│  [Menu] [User Info] [Logout]    │
├───────────┬──────────────────────┤
│           │                      │
│  Sidebar  │     Content         │
│           │                      │
│  [Menu]   │   {children}        │
│  Items    │                      │
│           │                      │
└───────────┴──────────────────────┘
```

### Dashboard adaptatif

```typescript
if (isAdmin) {
  return <AdminDashboard stats={adminStats} />
} else {
  return <ParentDashboard stats={parentStats} />
}
```

---

## 🔌 Intégrations futures

### API REST

```typescript
// api/students/route.ts
export async function GET(request: Request) {
  const students = await prisma.student.findMany()
  return Response.json(students)
}
```

### Authentification JWT

```typescript
// Middleware
export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')
  if (!token) return NextResponse.redirect('/login')
  
  try {
    jwt.verify(token, SECRET)
    return NextResponse.next()
  } catch {
    return NextResponse.redirect('/login')
  }
}
```

---

## 📦 Build et Déploiement

### Build

```bash
npm run build
# Génère le dossier .next/
```

### Serveur de production

```bash
npm start
# Lance le serveur Next.js
```

### Variables d'environnement

```env
NODE_ENV=production
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="..."
NEXTAUTH_URL="https://..."
```

---

## 🧪 Tests (À implémenter)

### Tests unitaires

```typescript
// __tests__/auth.test.ts
describe('Authentication', () => {
  it('should login as admin', () => {
    loginAsAdmin()
    expect(getAuthUser()).toEqual({ role: 'admin' })
  })
})
```

### Tests E2E

```typescript
// e2e/login.spec.ts
test('login flow', async ({ page }) => {
  await page.goto('/login')
  await page.fill('#identifier', 'admin')
  await page.fill('#password', 'admin123')
  await page.click('button[type="submit"]')
  await expect(page).toHaveURL('/admin/dashboard')
})
```

---

## 🔐 Sécurité

### Actuel (Démo)

- ❌ localStorage (non sécurisé)
- ❌ Pas de validation backend
- ❌ Mots de passe en clair

### À implémenter (Production)

- ✅ JWT avec HttpOnly cookies
- ✅ Bcrypt pour hasher les mots de passe
- ✅ Validation Zod côté serveur
- ✅ CSRF protection
- ✅ Rate limiting
- ✅ SQL injection prevention (Prisma)
- ✅ XSS protection (React)

---

## 📈 Évolutivité

### Migration vers API

```
Actuel:                     Future:
┌─────────────┐            ┌─────────────┐
│   Browser   │            │   Browser   │
│             │            │             │
│ Components  │            │ Components  │
│     ↓       │            │     ↓       │
│  mockData   │     →      │  API calls  │
└─────────────┘            └──────┬──────┘
                                  ↓
                           ┌──────────────┐
                           │  API Routes  │
                           │      ↓       │
                           │    Prisma    │
                           │      ↓       │
                           │      DB      │
                           └──────────────┘
```

### Scalabilité

- Séparation frontend/backend
- Microservices potentiels
- Cache Redis
- CDN pour assets statiques
- Load balancing

---

**Dernière mise à jour** : Janvier 2026
