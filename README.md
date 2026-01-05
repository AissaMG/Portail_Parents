# Portail École - Application de Gestion Scolaire

Application web moderne pour la gestion d'un établissement scolaire, construite avec Next.js 14, React, TypeScript et Tailwind CSS.

## 📋 Table des matières

- [Vue d'ensemble](#vue-densemble)
- [Fonctionnalités](#fonctionnalités)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Structure du projet](#structure-du-projet)
- [Technologies](#technologies-utilisées)
- [Authentification](#authentification)

---

## 🎯 Vue d'ensemble

Le Portail École est une application web complète qui permet la gestion d'un établissement scolaire avec deux types d'utilisateurs :

- **Administrateurs** : Gestion complète de l'école
- **Parents/Élèves** : Consultation des informations personnelles

### Caractéristiques principales

✨ Interface moderne et responsive  
🎨 Design unifié avec glassmorphism  
🔐 Système d'authentification avec gestion des rôles  
📊 Tableaux de bord adaptatifs  
📱 Compatible mobile, tablette et desktop  
⚡ Performances optimisées avec Next.js 14

---

## 🚀 Fonctionnalités

### Pour les Administrateurs

- 📊 **Tableau de bord** : Vue d'ensemble des statistiques
- 👥 **Gestion des élèves** : CRUD complet avec recherche
- 📝 **Gestion des notes** : Saisie par matière et trimestre
- 📅 **Gestion des présences** : Pointage quotidien
- 📚 **Gestion des devoirs** : Création et planification
- 📢 **Annonces** : Publication d'informations
- 🎯 **Discipline** : Suivi comportemental
- 💰 **Finances** : Gestion des paiements

### Pour les Parents/Élèves

- 📊 **Tableau de bord personnel** : Vue des notes et moyennes
- 📝 **Notes** : Consultation par matière et trimestre
- 📅 **Présence** : Historique des absences/retards
- 📚 **Devoirs** : Liste avec dates d'échéance
- 📢 **Annonces** : Informations de l'école

---

## 💻 Installation

### Prérequis

- Node.js 18.x ou supérieur
- npm ou yarn

### Étapes

```bash
# 1. Cloner le repository
git clone https://github.com/votre-repo/portail-parents.git
cd portail-parents

# 2. Installer les dépendances
npm install

# 3. Configurer l'environnement
cp .env.example .env

# 4. Initialiser la base de données
npx prisma generate
npx prisma db push

# 5. Lancer le serveur de développement
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

---

## 🎮 Utilisation

### Connexion (Mode Démo)

**Compte Administrateur**
- Identifiant : n'importe quoi
- Mot de passe : `admin123`

**Compte Parent/Élève**
- Identifiant : `MAT2024001` (matricule)
- Mot de passe : laisser vide

### Navigation

L'interface s'adapte automatiquement selon le rôle de l'utilisateur connecté.

---

## 🏗️ Structure du projet

```
portail-parents/
├── src/
│   ├── app/                    # Pages Next.js
│   │   ├── admin/             # Routes protégées
│   │   │   ├── dashboard/     # Tableau de bord
│   │   │   ├── students/      # Gestion élèves
│   │   │   ├── grades/        # Gestion notes
│   │   │   └── ...
│   │   ├── login/             # Page de connexion
│   │   └── page.tsx           # Page d'accueil
│   │
│   ├── components/            # Composants réutilisables
│   │   └── admin/
│   │       ├── AdminLayout.tsx
│   │       ├── AdminSidebar.tsx
│   │       └── ProtectedRoute.tsx
│   │
│   └── lib/                   # Utilitaires
│       ├── auth.ts            # Authentification
│       └── mockData.ts        # Données de test
│
├── prisma/
│   └── schema.prisma          # Schéma BDD
│
└── package.json
```

---

## 🔧 Technologies utilisées

### Core
- **Next.js 14.1.0** - Framework React
- **React 18.2.0** - Bibliothèque UI
- **TypeScript 5** - Typage statique
- **Tailwind CSS 3.3.0** - Framework CSS
- **DaisyUI 5.5.14** - Composants UI

### Base de données
- **Prisma 5.8.0** - ORM
- **SQLite** - Base de données (dev)

### Autres
- **jsPDF** - Génération de PDF
- **Recharts 2.10.4** - Graphiques
- **Next-PWA** - Support PWA

---

## 🔐 Authentification

### Système actuel (Démo)

L'authentification utilise `localStorage` :

```typescript
// Admin
{ role: 'admin' }

// Parent
{ role: 'parent', matricule: 'MAT2024001' }
```

⚠️ **Important** : Mode démo uniquement. En production, utiliser JWT avec backend sécurisé.

### Flux d'authentification

1. Utilisateur entre identifiant + mot de passe
2. Système vérifie et attribue le rôle
3. Redirection vers tableau de bord adapté
4. Navigation protégée par `ProtectedRoute`

---

## 📊 Modèle de données

### Student (Élève)
- matricule, firstName, lastName
- class, schoolYear
- Relations : grades, reportCards

### Grade (Note)
- subject, grade, trimester
- coefficient, comment
- Relation : student

### ReportCard (Bulletin)
- trimester, average
- observations, pdfUrl
- Relation : student

---

## 🚀 Commandes disponibles

```bash
npm run dev          # Serveur de développement
npm run build        # Build de production
npm start            # Serveur de production
npm run lint         # Vérifier le code
npx prisma studio    # Interface BDD
```

---

## 🛡️ Sécurité

Pour la production :
- [ ] Implémenter JWT avec refresh tokens
- [ ] Hasher les mots de passe (bcrypt)
- [ ] Valider côté serveur
- [ ] Protection CSRF
- [ ] Rate limiting
- [ ] HTTPS obligatoire

---

## 📝 TODO

- [ ] Intégrer vraie base de données (PostgreSQL)
- [ ] API backend sécurisée
- [ ] Génération automatique de bulletins PDF
- [ ] Système de notifications
- [ ] Export des données (Excel)
- [ ] Tests unitaires et e2e

---

## 📄 Licence

MIT

---

**Version** : 1.0.0  
**Dernière mise à jour** : Janvier 2026
