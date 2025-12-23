#!/bin/bash

echo "🔍 Vérification de l'installation - Portail Parents"
echo "=================================================="
echo ""

# Check Node.js
echo "📦 Node.js:"
if command -v node &> /dev/null; then
    echo "   ✅ Installé: $(node --version)"
else
    echo "   ❌ Non installé"
    exit 1
fi

# Check npm
echo "📦 npm:"
if command -v npm &> /dev/null; then
    echo "   ✅ Installé: $(npm --version)"
else
    echo "   ❌ Non installé"
    exit 1
fi

echo ""
echo "📂 Structure des fichiers:"

# Check key files
files=(
    "package.json"
    "next.config.js"
    "tailwind.config.ts"
    "tsconfig.json"
    "prisma/schema.prisma"
    "src/app/page.tsx"
    "src/app/layout.tsx"
    "src/components/Header.tsx"
    "src/lib/mockData.ts"
)

for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "   ✅ $file"
    else
        echo "   ❌ $file (manquant)"
    fi
done

echo ""
echo "📁 Répertoires:"

dirs=(
    "src/app"
    "src/components"
    "src/lib"
    "prisma"
    "public"
)

for dir in "${dirs[@]}"; do
    if [ -d "$dir" ]; then
        echo "   ✅ $dir/"
    else
        echo "   ❌ $dir/ (manquant)"
    fi
done

echo ""
echo "📄 Documentation:"

docs=(
    "START_HERE.md"
    "README.md"
    "QUICK_START.md"
    "GUIDE_DEMARRAGE.md"
    "ARCHITECTURE.md"
    "PRESENTATION.md"
)

for doc in "${docs[@]}"; do
    if [ -f "$doc" ]; then
        echo "   ✅ $doc"
    else
        echo "   ❌ $doc (manquant)"
    fi
done

echo ""
echo "🗄️ Base de données:"
if [ -f "prisma/schema.prisma" ]; then
    echo "   ✅ Schema Prisma présent"
    models=$(grep -c "^model" prisma/schema.prisma)
    echo "   📊 $models modèles définis"
else
    echo "   ❌ Schema Prisma manquant"
fi

echo ""
echo "📱 PWA:"
if [ -f "public/manifest.json" ]; then
    echo "   ✅ manifest.json présent"
else
    echo "   ❌ manifest.json manquant"
fi

echo ""
echo "📊 Statistiques:"
echo "   📄 Fichiers TypeScript: $(find src -name "*.tsx" -o -name "*.ts" 2>/dev/null | wc -l)"
echo "   🧩 Composants: $(find src/components -name "*.tsx" 2>/dev/null | wc -l)"
echo "   📑 Pages: $(find src/app -name "page.tsx" 2>/dev/null | wc -l)"
echo "   📚 Documentation: $(ls *.md 2>/dev/null | wc -l) fichiers"

echo ""
echo "✅ Vérification terminée !"
echo ""
echo "🚀 Prochaines étapes:"
echo "   1. npm install"
echo "   2. npx prisma generate"
echo "   3. npm run dev"
echo ""
