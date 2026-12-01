# Runbook: 100noor.be naar Cloudflare

Doel: `100noor.be` en `www.100noor.be` serveren vanaf de Cloudflare Worker `100-noor`, zonder dat de mail op `hallo@100noor.be` onderbreekt. Jij doet alles: Cloudflare, GitHub-secrets en DNS. De code staat klaar en is gepusht; de eerste deploy faalt tot fase 1 af is.

## Architectuur

- **Worker `100-noor`:** SSR en server functions (contactformulier, reviews). Cloudflare Free-plan, 100k requests/dag.
- **Database:** Supabase in Lovable Cloud. Verandert niet; de Worker praat ermee via HTTPS met een service-role key.
- **Deploy:** GitHub Actions bij elke push naar `main` (`.github/workflows/deploy.yml`) → `wrangler deploy`.
- **Registrar:** blijft waar het domein nu zit. Enkel de nameservers wijzigen naar Cloudflare.

## Fase 1: deploy op workers.dev

Nodig: admin-toegang tot [github.com/100procentNoor/100-noor](https://github.com/100procentNoor/100-noor) en toegang tot het Lovable-project van Noor.

1. Maak een Cloudflare-account op het e-mailadres van Noor, Free-plan.
2. **My Profile → API Tokens → Create Token →** template **Edit Cloudflare Workers**. Account Resources: het account van Noor. Zone Resources: All zones.
3. Haal de Supabase-gegevens uit Lovable Cloud: `SUPABASE_URL` en de **service role key** (niet de anon/publishable key).
4. GitHub-repo → **Settings → Secrets and variables → Actions → New repository secret**:

   | Secret                      | Waarde                                            |
   | --------------------------- | ------------------------------------------------- |
   | `CLOUDFLARE_API_TOKEN`      | token uit stap 2                                  |
   | `CLOUDFLARE_ACCOUNT_ID`     | Cloudflare → **Workers & Pages**, rechterzijbalk  |
   | `SUPABASE_URL`              | uit stap 3                                        |
   | `SUPABASE_SERVICE_ROLE_KEY` | uit stap 3                                        |

5. **Actions → Deploy to Cloudflare Workers → Run workflow** (branch `main`).
6. Test op `https://100-noor.<subdomein>.workers.dev`: alle pagina's en foto's laden, verstuur een testbericht via `/contact` en een testreview via `/reviews`, en controleer in Lovable Cloud dat ze in `contact_submissions` en `reviews` staan. Verwijder ze daarna.

Pas als stap 6 lukt: fase 2.

## Fase 2: DNS naar Cloudflare

Vooraf: exporteer de huidige zone bij de registrar (of maak schermafdrukken), noteer de huidige nameservers en of DNSSEC aan staat.

1. Cloudflare → **Add a domain** → `100noor.be`, Free, records automatisch laten scannen.
2. Vergelijk de geïmporteerde records met de export. Mailrecords moeten er allemaal staan, op **DNS only** (grijze wolk): MX, SPF (TXT), DKIM (TXT of CNAME), DMARC (`_dmarc` TXT), en eventueel `autodiscover`/`autoconfig`.
3. Verwijder de A-, AAAA- en CNAME-records voor `@` en `www` die naar de oude hosting wijzen. De Worker maakt ze in stap 7 zelf aan.
4. DNSSEC aan bij de registrar? Verwijder eerst de DS-records daar en wacht de TTL af (meestal 1 uur), anders wordt het domein onbereikbaar.
5. Registrar: vervang de nameservers door de twee die Cloudflare toewijst.
6. Wacht tot de zone in Cloudflare op **Active** staat (meestal < 1 uur, max. 24 uur).
7. **Workers & Pages → 100-noor → Settings → Domains & Routes → Add → Custom domain:** voeg `100noor.be` toe, daarna `www.100noor.be`. Cloudflare maakt de DNS-records en het certificaat aan.
8. Optioneel: DNSSEC aanzetten in Cloudflare (**DNS → Settings**) en de DS-record die Cloudflare toont bij de registrar invoeren.
9. Laat Noor weten dat het live is.

Bronnen: [Cloudflare: full setup](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/), [Workers custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), [DNSSEC](https://developers.cloudflare.com/dns/dnssec/).

## Verificatie

```bash
dig +short NS 100noor.be
dig +short MX 100noor.be
curl -sI https://100noor.be | grep -iE '^(HTTP|server)'
curl -sI https://www.100noor.be | grep -iE '^(HTTP|server)'
```

| Check                    | Verwacht                                      |
| ------------------------ | --------------------------------------------- |
| NS                       | de twee Cloudflare-nameservers uit stap 5     |
| MX                       | identiek aan de export van voor de wijziging  |
| `https://100noor.be`     | `HTTP/2 200`, `server: cloudflare`            |
| `https://www.100noor.be` | `HTTP/2 200`, `server: cloudflare`            |
| Mail                     | testmail naar `hallo@100noor.be` komt binnen  |

## Troubleshooting

| Symptoom                                   | Oorzaak en oplossing                                                                    |
| ------------------------------------------ | --------------------------------------------------------------------------------------- |
| Zone blijft op Pending                     | Nameservers bij de registrar niet (juist) aangepast.                                    |
| Custom domain toevoegen faalt              | Er staat nog een A/AAAA/CNAME voor die naam in Cloudflare DNS. Verwijder het.           |
| `SERVFAIL` bij `dig`                       | Oude DS-record staat nog bij de registrar. Verwijder hem (fase 2, stap 4).              |
| Mail komt niet meer binnen                 | Ontbrekend MX/SPF/DKIM-record, of mailrecord geproxied (oranje wolk). Zet op DNS only.  |
| Site geeft 500 op `/reviews` of `/contact` | Supabase-secrets ontbreken of zijn fout. Zet ze opnieuw in GitHub en run de workflow.   |

## Rollback

Zet bij de registrar de oude nameservers terug (en, als DNSSEC eerst aan stond, de oude DS-records). De Worker blijft daarnaast bereikbaar op `workers.dev`.

## Onderhoud

Wijzigingen die Noor in Lovable maakt, komen als push op `main` in GitHub en worden automatisch gedeployd. De knop **Publish** in Lovable werkt enkel de Lovable-kopie bij, niet de Worker.

| Wijziging in Lovable                          | Actie                                                                                                   |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Tekst, pagina's, layout, foto's               | geen, deploy loopt vanzelf                                                                              |
| Databasewijziging                             | geen, Lovable past Supabase rechtstreeks aan                                                            |
| Nieuwe server-side secret (bv. een connector) | voeg hem toe als GitHub-secret én aan de `secrets:`-lijst in `.github/workflows/deploy.yml`             |
| Deploy faalt                                  | oude versie blijft online; zie de log onder **Actions**. Zet GitHub-mails voor gefaalde workflows aan.  |

Reviews modereren: Noor zet in Lovable Cloud → Database → `reviews` het veld `approved` op `true`. Ze verschijnen meteen.

## Open risico's

- **Service role key:** niet gecontroleerd of Lovable Cloud die key toont. Lukt fase 1 stap 3 niet, dan kan de Worker niet aan de database en werken het contactformulier en de reviews niet. Vraag het dan aan Lovable support.
- **Kosten Lovable Cloud:** de database blijft in Lovable Cloud. Of die gratis blijft, hangt af van het Lovable-plan van Noor, niet van Cloudflare.
- **Foto's:** de workflow haalt ze op van `id-preview--ad35acba-f2d3-423c-af02-c756ef3f327b.lovable.app`. Als Lovable die host afschermt of wijzigt, faalt de deploy bij de stap `fetch-lovable-assets.sh`.
- **Code-afspraak:** pas niets aan buiten `.github/`. De rest beheert Lovable, en `AGENTS.md` verbiedt force-pushes.
