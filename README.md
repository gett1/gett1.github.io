# GETTONE / GETT1

Portfolio statico bilingue di GETT1. GitHub Pages serve gli HTML versionati dalla radice di `main`.

## Sorgenti e build

- `content/data.json` contiene link, catalogo, prezzi regolari, finestra promozionale, portfolio, foto e attrezzatura.
- `tools/build.mjs` genera tutte le pagine IT/EN, le pagine di ingresso, la sitemap e `robots.txt`.
- `assets/style.css`, `assets/main.js` e `assets/entry.js` gestiscono stile e interazioni.
- `assets/products/` contiene le copertine ufficiali ottimizzate. `assets/media/` contiene le fotografie autorizzate e le anteprime social del sito.

Con Node.js 22+:

```sh
node tools/build.mjs
python3 -m http.server 3000
```

Per aggiornare il sito, modifica le sorgenti, esegui la build e includi gli HTML rigenerati nel commit. Esegui una seconda build e verifica che non produca ulteriori cambiamenti. JavaScript, immagini e foglio di stile sono serviti localmente. Il sito usa l’analytics Cloudflare già configurato.

## Catalogo e URL storico

`/plugins/` è una pagina statica che risponde con HTTP 200. JavaScript inoltra a `/it/plugins/` oppure `/en/plugins/` secondo la preferenza salvata, conservando query string e frammento. In assenza di frammento apre `#ableton-templates`. I link Italiano/English in pagina arrivano direttamente al catalogo anche senza JavaScript.

I prezzi regolari dei template sono nell’HTML. Il browser aggiunge l’offerta Essential esclusivamente nella finestra dichiarata, che termina il 3 gennaio 2027 alle 00:00 in Italia. Gumroad gestisce il checkout. Le modifiche al sito non cambiano mai il prezzo su Gumroad. Quando aggiorni Space Panner, controlla anche copertina, formati, guide e anteprima `assets/media/og-space-panner.jpg`.

## Contatti e portfolio

La richiesta di preventivo prepara una bozza nel client email locale. Sono disponibili anche i collegamenti diretti a email e SoundBetter. Il sito non riceve i dati del modulo. I crediti pubblici sono verificabili dal profilo SoundBetter. Aggiungere confronti locali a `comparisons` solo con audio autorizzato, sincronizzato e compensato in loudness.

## Pubblicazione e rollback

Apri una pull request con sorgenti e file rigenerati. Verifica build, link, localizzazioni e navigazione su mobile prima del merge. Dopo il merge, attendi GitHub Pages e verifica il sito pubblico. Per ripristinare la versione precedente, applica `git revert` al commit di pubblicazione e pubblica il revert attraverso lo stesso flusso. Il riferimento prima dell’aggiornamento 2027 è `35e426e1d64dd8a36147490e03eca5252b9838a1`.
