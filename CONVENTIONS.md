# Conventions de Code - Portail École

## 📝 Règles générales

### Langue
- **Code** : Anglais (variables, fonctions, commentaires techniques)
- **UI** : Français (labels, messages, contenu utilisateur)
- **Documentation** : Français

```typescript
// ✅ Bon
const studentData = getStudentByMatricule(matricule)
return <h1>Bienvenue {studentData.firstName}</h1>

// ❌ Éviter
const donneesEleve = recupererEleveParMatricule(matricule)
```

---

## 🎯 TypeScript

### Types et Interfaces

```typescript
// ✅ Interface pour les objets
interface Student {
  id: number
  firstName: string
  lastName: string
}

// ✅ Type pour les unions
type UserRole = 'admin' | 'parent' | null

// ✅ Type pour les props React
interface ButtonProps {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary'
}
```

### Éviter any

```typescript
// ❌ Éviter
function processData(data: any) { }

// ✅ Préférer
function processData(data: Student[]) { }
// ou
function processData(data: unknown) {
  if (Array.isArray(data)) { }
}
```

---

## ⚛️ React / Next.js

### Composants

```typescript
// ✅ Fonction fléchée exportée par défaut
export default function ComponentName() {
  return <div>...</div>
}

// ✅ 'use client' en haut si nécessaire
'use client'

import { useState } from 'react'
// ...
```

### Hooks

```typescript
// ✅ Ordre des hooks
const [state, setState] = useState()
const value = useMemo(() => compute(), [deps])
const callback = useCallback(() => {}, [deps])
useEffect(() => {}, [deps])
```

### Props

```typescript
// ✅ Destructuration dans les paramètres
export default function Button({ label, onClick, disabled = false }: ButtonProps) {
  return <button onClick={onClick} disabled={disabled}>{label}</button>
}
```

---

## 🎨 Tailwind CSS

### Classes

```typescript
// ✅ Ordre logique des classes
className="
  flex items-center gap-4          // Layout
  w-full p-4                       // Sizing & Spacing
  bg-white rounded-xl              // Background & Borders
  text-gray-900 font-semibold      // Typography
  shadow-lg hover:shadow-xl        // Effects
  transition-all duration-300      // Animations
"

// ❌ Éviter les classes inline longues
<div className="flex items-center justify-between gap-4 p-6 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl shadow-xl hover:shadow-2xl transition-all">
  
// ✅ Extraire en constante si réutilisé
const cardClasses = "bg-white rounded-2xl shadow-xl p-6"
<div className={cardClasses}>
```

### Responsive

```typescript
// ✅ Mobile-first
className="text-sm sm:text-base lg:text-lg"
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

// Breakpoints Tailwind
sm: 640px   // Tablet
md: 768px   // Tablet landscape
lg: 1024px  // Desktop
xl: 1280px  // Large desktop
```

---

## 📁 Organisation des fichiers

### Nommage

```
Composants:     PascalCase      AdminLayout.tsx
Pages:          kebab-case      login/page.tsx
Utils:          camelCase       auth.ts
Types:          PascalCase      types.ts
Constants:      UPPER_CASE      constants.ts
```

### Structure d'un composant

```typescript
'use client'  // Si nécessaire

// 1. Imports externes
import { useState } from 'react'
import Link from 'next/link'

// 2. Imports internes
import { getAuthUser } from '@/lib/auth'

// 3. Types/Interfaces
interface ComponentProps {
  title: string
}

// 4. Composant
export default function Component({ title }: ComponentProps) {
  // 4.1 Hooks
  const [isOpen, setIsOpen] = useState(false)
  
  // 4.2 Fonctions
  const handleClick = () => {
    setIsOpen(!isOpen)
  }
  
  // 4.3 Render
  return (
    <div>
      <h1>{title}</h1>
    </div>
  )
}
```

---

## 🔧 Fonctions

### Nommage

```typescript
// ✅ Verbes pour les actions
function getStudent() { }
function createStudent() { }
function updateStudent() { }
function deleteStudent() { }
function calculateAverage() { }

// ✅ Préfixes pour les booléens
function isAdmin() { }
function hasPermission() { }
function canEdit() { }

// ✅ Handlers d'événements
const handleClick = () => { }
const handleSubmit = () => { }
const handleChange = () => { }
```

### Fonctions pures

```typescript
// ✅ Fonction pure (pas d'effets de bord)
function calculateAverage(grades: number[]): number {
  if (grades.length === 0) return 0
  return grades.reduce((a, b) => a + b, 0) / grades.length
}

// ❌ Éviter les effets de bord
function calculateAverage(grades: number[]): number {
  console.log('Calculating...')  // Effet de bord
  localStorage.setItem('lastCalc', Date.now())  // Effet de bord
  return grades.reduce((a, b) => a + b, 0) / grades.length
}
```

---

## 📊 Gestion des données

### Fetch / API

```typescript
// ✅ Async/await avec try-catch
async function fetchStudents() {
  try {
    const response = await fetch('/api/students')
    if (!response.ok) throw new Error('Failed to fetch')
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching students:', error)
    throw error
  }
}
```

### État local

```typescript
// ✅ Nommage clair
const [isLoading, setIsLoading] = useState(false)
const [students, setStudents] = useState<Student[]>([])
const [error, setError] = useState<string | null>(null)

// ❌ Éviter
const [data, setData] = useState()
const [flag, setFlag] = useState(false)
```

---

## 🎨 UI/UX

### Messages utilisateur

```typescript
// ✅ Messages clairs et en français
setError('Matricule non trouvé')
setSuccess('Élève ajouté avec succès')

// ❌ Messages techniques
setError('404 Not Found')
setError('ERROR_STUDENT_NOT_FOUND')
```

### Accessibilité

```typescript
// ✅ Labels et aria
<label htmlFor="matricule">Matricule</label>
<input id="matricule" aria-label="Matricule de l'élève" />

// ✅ Alt text pour images
<img src="..." alt="Photo de l'élève" />

// ✅ Boutons sémantiques
<button type="submit">Envoyer</button>
<button type="button">Annuler</button>
```

---

## 🔐 Sécurité

### Validation

```typescript
// ✅ Valider les entrées
function loginAsParent(matricule: string) {
  if (!matricule || matricule.trim() === '') {
    throw new Error('Matricule requis')
  }
  if (!/^MAT\d{7}$/.test(matricule)) {
    throw new Error('Format de matricule invalide')
  }
  // ...
}
```

### Sanitization

```typescript
// ✅ Nettoyer les inputs
const sanitized = input.trim().toLowerCase()

// ✅ Échapper le HTML (React le fait automatiquement)
<div>{userInput}</div>  // Sécurisé

// ❌ Éviter dangerouslySetInnerHTML sans sanitization
<div dangerouslySetInnerHTML={{ __html: userInput }} />
```

---

## 🧪 Commentaires

### Quand commenter

```typescript
// ✅ Commenter le "pourquoi", pas le "quoi"
// Calcule la moyenne pondérée par coefficient
function calculateWeightedAverage(grades: Grade[]) {
  // ...
}

// ❌ Éviter les commentaires évidents
// Récupère les étudiants
function getStudents() {  // C'est déjà clair
  // ...
}
```

### JSDoc pour les fonctions publiques

```typescript
/**
 * Récupère un étudiant par son matricule
 * @param matricule - Le matricule de l'étudiant (format: MAT2024001)
 * @returns L'étudiant trouvé ou null
 */
export function getStudentByMatricule(matricule: string): Student | null {
  return mockStudents.find(s => s.matricule === matricule) ?? null
}
```

---

## 🚀 Performance

### Éviter les re-renders inutiles

```typescript
// ✅ useMemo pour calculs coûteux
const average = useMemo(() => 
  calculateAverage(grades), 
  [grades]
)

// ✅ useCallback pour fonctions dans deps
const handleSubmit = useCallback(() => {
  // ...
}, [dependency])

// ✅ React.memo pour composants purs
export default React.memo(StudentCard)
```

### Lazy loading

```typescript
// ✅ Dynamic import
const PDFViewer = dynamic(() => import('./PDFViewer'), {
  loading: () => <p>Chargement...</p>,
  ssr: false
})
```

---

## 📦 Imports

### Ordre

```typescript
// 1. React / Next.js
import { useState } from 'react'
import Link from 'next/link'

// 2. Bibliothèques externes
import { format } from 'date-fns'

// 3. Imports internes (alias @/)
import { getAuthUser } from '@/lib/auth'
import AdminLayout from '@/components/admin/AdminLayout'

// 4. Types
import type { Student } from '@/types'

// 5. Styles (si nécessaire)
import './styles.css'
```

### Alias de chemins

```typescript
// ✅ Utiliser @ pour les imports
import { auth } from '@/lib/auth'

// ❌ Éviter les chemins relatifs longs
import { auth } from '../../../lib/auth'
```

---

## ✅ Checklist avant commit

- [ ] Code compilé sans erreurs TypeScript
- [ ] Pas de console.log oubliés
- [ ] Imports inutilisés supprimés
- [ ] Nommage cohérent et clair
- [ ] Commentaires pertinents ajoutés
- [ ] Code formaté (Prettier)
- [ ] Tests passent (si applicable)

---

**Dernière mise à jour** : Janvier 2026
