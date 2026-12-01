# 100%Noor website – eerste versie in de huisstijl van het logo

## Huisstijl (rechtstreeks uit het logo)
- Kleuren, exact uit het logo gehaald: blauw #3A5C96 (hoofdkleur voor tekst en knoppen), oranje #D88241, zachtgeel #DAD993, lila #B488AE, groen #389F54. Witte achtergrond, heel licht warmgrijs voor afwisselende blokken.
- Lettertypes: het logo gebruikt een vette, ronde letter zonder schreef. Daarvoor kies ik Nunito (vet voor titels, gewoon voor tekst). De slogan staat in handschrift; daarvoor een rustig handgeschreven lettertype, enkel voor de slogan en een enkel accent.
- Het logo zelf staat bovenaan elke pagina. Het enige grafische element dat terugkomt is de cirkel uit het logo: ronde fotokaders en kleine gekleurde bolletjes als labels. Geen illustraties, patronen of versieringen.
- Elke activiteit krijgt één logo-kleur als accent, zodat de kleuren rustig verdeeld blijven.

## Pagina's
1. Home – grote openingsfoto, slogan, korte warme voorstelling, vier blokken naar het aanbod, contactknop.
2. Kinderfeestjes – hoe een feestje verloopt, onderdelen (speurtocht, spelletjes, knutselen, grime/glittertattoos, thema's op maat).
3. Knutseltafels & workshops – gelegenheden, begeleid of vrije inloop.
4. Kindergrime & glittertattoos – fotogalerij met korte uitleg.
5. Creatief op maat – naaiwerk, borduurwerk, kostuums, cadeautjes, geboortekaartjes, doopsuikerstickers.
6. Over 100%Noor – persoonlijke voorstelling in ik-vorm.
7. Contact – formulier met naam, e-mail, type activiteit, datum en bericht.

Overal: duidelijke menubalk (op gsm een uitklapmenu), contactknop bovenaan en onderaan elke pagina, natuurlijke Vlaamse teksten in ik-vorm.

## Foto's
Rustige tijdelijke fotovlakken in de logo-kleuren met een label ("Foto: feestje bij een gezin"), geen AI-foto's van lachende kinderen. Later vervang je ze door je eigen foto's.

## Contactformulier
Aanvragen worden bewaard in Lovable Cloud, zodat er geen aanvraag verloren gaat. Een e-mailmelding naar jou kan erbij zodra er een eigen domein is.

## Technische details
- Kleuren als oklch-tokens in src/styles.css (primary = blauw, accenten = oranje/geel/lila/groen), Nunito + handschriftfont via head-link.
- Logo als asset (lovable-assets vanaf de upload), ook als favicon-basis.
- Routes: /, /kinderfeestjes, /knutseltafels-workshops, /kindergrime-glittertattoos, /creatief-op-maat, /over, /contact, elk met eigen title/description.
- Teksten centraal in één inhoudsbestand zodat ze later makkelijk aan te passen zijn.
- Cloud inschakelen, tabel contact_submissions (RLS aan, insert enkel via server function met zod-validatie).
