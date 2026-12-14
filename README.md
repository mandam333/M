# M. — Psychology Academy

Application Android éducative de psychologie, **premium noir & or**, fonctionnant
**100 % hors ligne**. Aucune IA, aucune connexion obligatoire, aucun backend : tout
est embarqué et les données de progression restent sur l'appareil (IndexedDB).

- **Identifiant Android** : `com.m.psychologyacademy`
- **Plateforme cible** : Android 10 (API 29) et versions ultérieures
- **Langue** : français

## Stack technique

| Élément | Choix |
| --- | --- |
| Interface | React 18 + TypeScript |
| Outillage | Vite 5 |
| Styles | Tailwind CSS (mode sombre permanent) |
| Icônes | Lucide React |
| Persistance | IndexedDB (via `idb`) |
| Contenus | JSON/TS embarqués (aucun fetch réseau) |
| Android | Capacitor 6 |

Versions verrouillées dans `package-lock.json`.

## Démarrage (développement)

```bash
npm ci          # installe les dépendances verrouillées
npm run dev     # serveur de développement
npm run typecheck   # vérification TypeScript
npm run build   # build de production (tsc + vite)
```

## Compilation Android

```bash
npm run build
npx cap sync android
node scripts/configure-android.mjs   # minSdk 29, palette noir/or
cd android && ./gradlew assembleDebug
```

APK généré : `android/app/build/outputs/apk/debug/app-debug.apk`

> Le workflow GitHub Actions `.github/workflows/build-apk.yml` réalise ces étapes
> automatiquement et publie l'APK comme artifact téléchargeable.

## Architecture du code

```
src/
├── components/     # UI réutilisable (Carte, Bouton, Logo, BarreHaut, BarreOnglets…)
├── pages/          # Écrans (Accueil, Académie, Leçon, Quiz, Correction…)
├── services/       # contenu, recherche locale, moteur de quiz, sauvegarde
├── database/       # IndexedDB : schéma, migrations et dépôts par collection
├── hooks/          # useProgression, useSuiviLecture
├── content/        # 12 matières pédagogiques (séparées de l'interface)
├── state/          # AppContext (état global persistant)
├── styles/         # global.css (design system noir & or)
├── types/          # types du domaine
└── lib/            # utilitaires (formatage, fichiers)
```

## Structure pédagogique

12 matières, organisées en 3 niveaux :

- **Niveau 1 — Débutant** : Introduction, Neurosciences, Cognitive, Comportementale
- **Niveau 2 — Intermédiaire** : Émotionnelle, Sociale, Personnalité, Développement
- **Niveau 3 — Avancé** : Psychopathologie, Clinique, Communication, Appliquée

Chaque leçon suit une structure complète : objectifs, introduction, théorie
approfondie, concepts essentiels, exemples du quotidien, étude scientifique
(avec statut *établi / hypothèse / débat*), application pratique, exercice,
quiz corrigé, résumé et sources.

## Collections IndexedDB

`subjects` (contenus), `chapters`, `lessons`, `exercises` → livrés en contenu embarqué ;
`quiz_results`, `completed_lessons`, `bookmarks` / `favorites`, `personal_notes`,
`revision_sheets`, `user_settings`, `learning_statistics` → persistés localement.
Un système de versionnement (`VERSION_BASE`) prévoit les migrations futures.

## Sauvegarde

Export / restauration de la progression au format JSON (`src/services/sauvegarde.ts`),
avec validation du format, confirmation avant écrasement et réinitialisation explicite.
Aucune donnée n'est jamais supprimée automatiquement.

## Limites éducatives

Cette application est un outil pédagogique. Elle ne fournit **aucun diagnostic**,
**aucun conseil de traitement médical** et ne remplace jamais un professionnel
qualifié (voir la page *Notice* dans l'application).

---

Conçu avec AshnaAI · M. — Psychology Academy
