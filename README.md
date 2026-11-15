# WebhostingKompas

Nederlands kennis- en adviesplatform over webhosting, gebouwd met Next.js 16, React 19, TypeScript en Tailwind CSS 4.

## Ontwikkelen

```bash
npm install
npm run dev
```

## Kwaliteitscontroles

```bash
npm run lint
npm run typecheck
npm run build
```

De productiebuild wordt als statische website naar `dist/` geëxporteerd.

## Projectstructuur

- `app/`: routes, metadata, sitemap, robots en globale stijlen.
- `components/`: herbruikbare layout-, content- en interactiecomponenten.
- `lib/`: site-instellingen, kennisbankcontent, metadata en structured data.
- `public/`: logo, favicon en Open Graph-afbeelding.

De Cloud86-affiliate-URL staat centraal in `lib/affiliateConfig.ts`. Pas commerciële gegevens alleen aan na controle van de officiële bron en werk de controledatum bij.
