# ⚡ Quick Start - Portail Parents

## 🚀 Démarrage Ultra-Rapide (3 commandes)

```bash
cd portail-parents
npm install && npx prisma generate
npm run dev
```

Ouvrir : **http://localhost:3000**

---

## 🧪 Test Immédiat

### 👨‍👩‍👧‍👦 Espace Parent
1. Cliquer sur **"Espace Parent"**
2. Entrer le matricule : `MAT2024001`
3. Cliquer sur **Consulter**
4. Explorer les 3 sections : **Notes**, **Progression**, **Bulletins**

### 🔐 Espace Admin (NOUVEAU !)
1. Cliquer sur **"Espace Admin"**
2. Entrer le mot de passe : `admin2024`
3. Explorer le dashboard avec statistiques
4. Tester : Ajouter un élève, Saisir des notes

---

## 📱 Installer comme PWA (iPhone)

1. Ouvrir dans **Safari**
2. Appuyer sur **Partager** (icône carré avec flèche)
3. Sélectionner **"Sur l'écran d'accueil"**
4. L'app apparaît comme une application native ! 🎉

---

## 🎯 Structure du Projet

```
portail-parents/
├── src/app/
│   ├── page.tsx              → Page d'accueil (Parent/Admin)
│   ├── student/              → 👨‍👩‍👧‍👦 Espace Parent
│   └── admin/                → 🔐 Espace Admin (NOUVEAU !)
│       ├── dashboard/        → Stats et vue d'ensemble
│       ├── students/         → Gestion élèves
│       └── grades/           → Gestion notes
├── src/components/
│   ├── admin/                → Composants admin
│   └── [autres...]           → Composants parents
├── src/lib/mockData.ts       → Données de test
├── doc/                      → 📚 Documentation complète
├── prisma/schema.prisma      → Base de données
└── public/manifest.json      → Config PWA
```

---

## 📚 Documentation Complète

- **doc/README.md** → Documentation principale
- **doc/DOCUMENTATION_ADMIN.md** → 📖 Guide admin complet (NOUVEAU !)
- **doc/QUICK_START.md** → Ce fichier
- **doc/ARCHITECTURE.md** → Architecture technique
- **doc/START_HERE.md** → Par où commencer

---

## 🔧 Commandes Utiles

```bash
# Développement
npm run dev

# Production
npm run build
npm start

# Prisma
npx prisma generate
npx prisma studio    # Interface graphique BDD

# Linter
npm run lint
```

---

## 💡 Astuce Pro

Pour tester rapidement sans attendre npm install :
```bash
./install.sh
```

---

## 🎨 Personnalisation Rapide

### Changer la couleur principale
**Fichier** : `tailwind.config.ts`
```typescript
primary: {
  DEFAULT: '#VOTRE_COULEUR',
}
```

### Ajouter un élève
**Fichier** : `src/lib/mockData.ts`
```typescript
{
  id: '3',
  matricule: 'MAT2024003',
  firstName: 'Jean',
  lastName: 'Dupont',
  class: '4ème C',
  schoolYear: '2023-2024',
}
```

---

## ✅ Checklist de Livraison

### Phase 1 - Terminée ✅
- [x] Application fonctionnelle
- [x] 5 pages complètes (Frames Figma 1-5)
- [x] Design responsive
- [x] PWA configurée
- [x] Données de test
- [x] Documentation complète

### Phase 2 - Terminée ✅
- [x] Interface administrateur
- [x] Gestion élèves (CRUD)
- [x] Gestion notes
- [x] Dashboard avec statistiques
- [x] Documentation admin complète

### Phase 3 - À faire
- [ ] Connexion base de données Prisma
- [ ] Persistance des données
- [ ] Authentification JWT
- [ ] Déploiement en ligne (Vercel/Netlify)

---

## 🐛 Problèmes Courants

### Port 3000 occupé
```bash
PORT=3001 npm run dev
```

### Erreur Prisma
```bash
npx prisma generate
```

### Module introuvable
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 🎓 Formation Rapide (10 min)

### Espace Parent (5 min)
1. **Page Accueil** : Cliquer "Espace Parent" → Entrer matricule
2. **Profil** : Voir infos élève + 3 cartes
3. **Notes** : Filtrer par trimestre, code couleur
4. **Progression** : Graphique évolution
5. **Bulletins** : Voir/Télécharger PDF

### Espace Admin (5 min)
1. **Connexion** : Cliquer "Espace Admin" → Mot de passe `admin2024`
2. **Dashboard** : Voir statistiques globales
3. **Élèves** : Ajouter/Modifier/Supprimer un élève
4. **Notes** : Sélectionner élève → Ajouter des notes

**C'est tout ! Simple et intuitif.** 🎉

---

*Besoin d'aide ? Consultez README.md ou GUIDE_DEMARRAGE.md*
