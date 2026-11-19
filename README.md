# codetastic.io

Website der Codetastic GmbH: KI-Lösungen für kleine und mittelständische Unternehmen. Next.js (Pages Router), Tailwind, react-i18next (DE/EN), Kontaktformular über SendGrid. Deployment auf Vercel.

## Entwicklung

Node 22 (`.nvmrc`), Yarn 1.

```sh
yarn install
yarn dev      # http://localhost:3000
yarn test     # Vitest
yarn lint     # ESLint
yarn build    # Produktions-Build
```

## Umgebungsvariablen

Siehe `.env.example`: `SENDGRID_API_KEY`, `FROM_EMAIL` (in SendGrid verifizierter Absender), `TO_EMAIL` (Empfänger der Anfragen). Auf Vercel als Environment Variables setzen.

## Inhalte

Alle Texte liegen in `src/i18n/locales/de.json` und `en.json`. Design-Spec und Umsetzungsplan unter `docs/superpowers/`.
