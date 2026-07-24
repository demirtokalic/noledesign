# Nole Design — deploy-ready demo web

Premium statička web stranica za minhenskog molera/renovatora. Nema frameworka, build procesa ni vanjskih zavisnosti: HTML, CSS, JavaScript i SVG asseti.

## Šta je uključeno

- `index.html` — javna njemačka web stranica
- `angebot.html` — zasebna DS Consulting ponuda s 3 paketa
- `styles.css` — kompletan responsive dizajn
- `script.js` — navigacija, FAQ, animacije i mailto forma
- `assets/` — logo, favicon, hero i projektne ilustracije
- `impressum.html` i `datenschutz.html` — placeholder pravne stranice
- `robots.txt`, `sitemap.xml`, `site.webmanifest`
- `netlify.toml` — sigurnosni headeri i 404 pravilo
- `docs/launch-checklist.md` — obavezne izmjene prije objave

## Lokalni pregled

```bash
cd nole-design-web
python3 -m http.server 8080
```

Zatim otvori `http://localhost:8080`.

## Git i GitHub Pages

```bash
git init
git add .
git commit -m "Initial Nole Design website"
git branch -M main
git remote add origin git@github.com:TVOJ-USER/nole-design-web.git
git push -u origin main
```

U GitHub repozitoriju otvori **Settings → Pages**, izaberi **Deploy from a branch**, branch `main`, folder `/root`.

## Netlify

1. Pushaj folder u GitHub.
2. U Netlify izaberi **Add new site → Import an existing project**.
3. Build command ostavi prazno, publish directory stavi `.`.
4. Deploy.

## Vercel / Cloudflare Pages

Repo se može importovati kao statički projekt. Framework preset: `Other`; build command: prazno; output/publish directory: `.`.

## Obavezne izmjene

Globalno pretraži i zamijeni:

- `+49 000 00000000`
- `4900000000000`
- `info@nole-design.de`
- `kontakt@ds-consulting.example`
- `https://www.nole-design.de/`
- sve podatke u Impressumu i Datenschutzu

`angebot.html` ima `noindex,nofollow` i blokiran je u `robots.txt`, ali to nije zaštita lozinkom. Za povjerljivu ponudu koristi privremeni deploy URL ili access control hostinga.

## Kontakt forma

Demo forma ne šalje podatke na server. Validira unos i otvara korisnikov e-mail program preko `mailto:`. Za produkciju možeš povezati Formspree, Netlify Forms ili vlastiti backend; tada obavezno ažuriraj Datenschutz i consent setup gdje je potreban.

## SEO osnova

Uključeni su title/description, canonical, Open Graph, semantička struktura, sitemap, robots, mobile dizajn i `HomeAndConstructionBusiness` JSON-LD. Strukturirani podaci sadrže placeholdere i moraju odgovarati stvarnom Google Business Profileu.

## Važno o recenzijama

Ne ubacuj lažne recenzije. Nakon verifikacije Google Business Profilea koristi službeni review link ili QR kod i traži mišljenje samo od stvarnih kupaca bez nagrade/popusta za pozitivnu recenziju.

## Cijene DS Consulting paketa

- **Startklar:** 590 € jednokratno
- **Local Growth:** 1.790 € setup + 390 €/mjesečno
- **Marktführer:** 3.490 € setup + 890 €/mjesečno

Ads budžet, hosting/domena, plaćeni alati i produkcija na lokaciji nisu uključeni osim ako se posebno ugovore.
