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

1. Entrer le matricule : `MAT2024001`
2. Cliquer sur **Consulter**
3. Explorer les 3 sections : **Notes**, **Progression**, **Bulletins**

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
├── src/app/              → Pages Next.js
├── src/components/       → Composants UI
├── src/lib/mockData.ts   → Données de test
├── prisma/schema.prisma  → Base de données
└── public/manifest.json  → Config PWA
```

---

## 📚 Documentation Complète

- **README.md** → Documentation principale
- **GUIDE_DEMARRAGE.md** → Guide détaillé
- **ARCHITECTURE.md** → Architecture technique
- **PRESENTATION.md** → Présentation client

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

- [x] Application fonctionnelle
- [x] 5 pages complètes (Frames Figma 1-5)
- [x] Design responsive
- [x] PWA configurée
- [x] Données de test
- [x] Documentation complète
- [ ] Base de données production (à configurer)
- [ ] Authentification (Phase 2)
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

## 🎓 Formation Rapide (5 min)

1. **Page Accueil** : Entrer matricule → Consulter
2. **Profil** : Voir infos élève + 3 cartes
3. **Notes** : Filtrer par trimestre, code couleur
4. **Progression** : Graphique évolution
5. **Bulletins** : Voir/Télécharger PDF

**C'est tout ! Simple et intuitif.** 🎉

---

*Besoin d'aide ? Consultez README.md ou GUIDE_DEMARRAGE.md*
