#!/bin/bash

echo "🎓 Installation Portail Parents"
echo "================================"
echo ""

echo "📦 Installation des dépendances..."
npm install

echo ""
echo "🗄️ Initialisation de Prisma..."
npx prisma generate

echo ""
echo "✅ Installation terminée!"
echo ""
echo "🚀 Pour lancer l'application:"
echo "   npm run dev"
echo ""
echo "📱 L'application sera disponible sur http://localhost:3000"
echo ""
echo "🧪 Matricules de test:"
echo "   - MAT2024001 (Sophie Martin)"
echo "   - MAT2024002 (Lucas Dubois)"
echo ""
