# Priemyselný park Hnúšťa – nový web (investhnusta.sk)


**Živý náhľad:** https://repmer.github.io/investhnusta-web/
Návrh novej stránky pre investorov, ktorú prevádzkuje Mestská investičná spoločnosť Hnúšťa s.r.o.
Statický web bez databázy a bez PHP: nahrá sa na akýkoľvek hosting (Webglobe, Websupport).

## Štruktúra

| Cesta | Obsah |
|---|---|
| `index.html` | celá stránka (jedna stránka so sekciami) |
| `assets/style.css` | dizajn |
| `assets/app.js` | funkcie: jazyky, filter objektov, detail, video, formulár |
| `assets/data.js` | **údaje objektov** – tu sa pridávajú a upravujú budovy |
| `assets/i18n.js` | texty v 5 jazykoch (SK, EN, DE, PL, HU) |
| `img/` | fotky (staré fotky budov 400 px + zábery z dronu) |
| `video/` | video areálu zmenšené na 720p (28 MB) |
| `nastroje/` | skript na stiahnutie fotiek zo starej stránky |

## Lokálny náhľad

Otvorte `index.html` v prehliadači – funguje aj bez servera.

## Pridanie alebo úprava objektu

V `assets/data.js` skopírujte jeden blok `{ id: ... }` a upravte:
`id`, `type` (`hall` hala, `multi` viacpodlažná budova, `land` pozemok), `photo`,
`name` a `desc` (5 jazykov v poradí sk, en, de, pl, hu) a `specs`.

## Video na YouTube

Do `assets/data.js` → `video.youtube` vpíšte ID videa (časť adresy za `watch?v=`).

## Otvorené úlohy

- [ ] nové fotky budov (min. 1920 px, exteriér aj interiér)
- [ ] firemný e-mail pre konateľa (napr. invest@hnusta.sk)
- [ ] kontrola prekladov DE / PL / HU
- [ ] napojiť kontaktný formulár na e-mail
- [ ] automatické nasadenie na hosting cez FTP (GitHub Actions + Secrets)
- [ ] video na YouTube
