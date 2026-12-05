# Tane's words, in English and French

Made from `src/strings.ts` by `pnpm docs:make`; a test fails if the two differ, so this list is never out of date.

**The French has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{seed}` and the other braces are filled in when shown.
Names that begin `cli` are the command line's; names that begin `page` are the seed explorer's on the demo page.

| Name | English | French |
| --- | --- | --- |
| `cliUnknown` | unknown option {part} | option inconnue {part} |
| `cliNeeds` | {part} needs a value | {part} exige une valeur |
| `cliTryHelp` | Try `tane --help`. | Essayez `tane --help`. |
| `cliCountBad` | --count takes a whole number from 1 to {most} | --count attend un nombre entier de 1 à {most} |
| `cliSkipBad` | --skip takes a whole number from 0 | --skip attend un nombre entier supérieur ou égal à 0 |
| `cliIntBad` | --int takes two whole numbers, the lower first: 1..6 | --int attend deux nombres entiers, le plus petit d'abord : 1..6 |
| `cliLangBad` | --lang takes en, ja or fr | --lang attend en, ja ou fr |
| `cliZoneBad` | “{part}” is not a time zone this system knows | « {part} » n'est pas un fuseau horaire connu de ce système |
| `cliBoth` | --json and --csv are one or the other | --json et --csv ne peuvent pas être utilisés ensemble |
| `cliOneJob` | {a} and {b} are one or the other | {a} et {b} ne peuvent pas être utilisés ensemble |
| `cliNothing` | there are no items to draw from | il n'y a aucun élément à tirer |
| `cliSampleBad` | --sample takes a whole number from 1 | --sample attend un nombre entier supérieur ou égal à 1 |
| `cliFresh` | seed {seed} (pass --seed {seed} to repeat this) | graine {seed} (ajoutez --seed {seed} pour refaire ce tirage) |
| `cliToday` | {seed}  {day} ({zone}) | {seed}  {day} ({zone}) |
| `cliNext` | next at {time} | prochain changement à {time} |
| `cliPositionBad` | “{part}” is not a position. One looks like tane:1:42:7 | « {part} » n'est pas une position. Une position ressemble à tane:1:42:7 |
| `pagePitch` | One seed, the same numbers everywhere. Type a seed and everything below follows it: on this device, on any other, and on a server. | Une graine, les mêmes nombres partout. Saisissez une graine et tout ce qui suit en découle : sur cet appareil, sur n'importe quel autre et sur un serveur. |
| `pageName` | Tane is Japanese for a seed, the kind you plant. | Tane veut dire « graine » en japonais, celle qu'on sème. |
| `pageNameLink` | About the name | À propos du nom (en anglais) |
| `pageSeed` | Seed | Graine |
| `pageSeedHint` | A whole number, or any words | Un nombre entier, ou des mots |
| `pageSeedNumber` | Seed {seed} | Graine {seed} |
| `pageSeedText` | “{text}” is seed {seed} | « {text} » donne la graine {seed} |
| `pageUseToday` | Today's | Graine du jour |
| `pageNewSeed` | New seed | Nouvelle graine |
| `pageCopyLink` | Copy link | Copier le lien |
| `pageCopied` | Copied | Copié |
| `pageCopyFailed` | Copy the address bar | Copiez le lien depuis la barre d'adresse |
| `pageNumbers` | Its first numbers | Ses premiers nombres |
| `pageNumbersNote` | The raw stream for this seed, each number from 0 up to but not including 1. The same in every browser and on every server. | La suite brute de cette graine, chaque nombre de 0 (inclus) à 1 (exclu). La même dans tous les navigateurs et sur tous les serveurs. |
| `pageMore` | Ten more | Dix de plus |
| `pageDraw` | Draw | Tirage |
| `pageValue` | Number | Nombre |
| `pageState` | State after | État après |
| `pageShuffle` | A seeded shuffle | Un mélange selon la graine |
| `pageShuffleNote` | The same seed puts the same list in the same order. Share the link and whoever opens it sees this order. | La même graine met la même liste dans le même ordre. Partagez le lien : quiconque l'ouvre voit cet ordre. |
| `pageItems` | Items | Éléments |
| `pageItemsHint` | Separated by spaces or commas | Séparés par des espaces ou des virgules |
| `pagePicked` | One picked: {item} | Élément tiré : {item} |
| `pageToday` | Today's seed, worldwide | La graine du jour, partout |
| `pageTodayNote` | The date in UTC as a number. Everyone gets this one today. | La date UTC écrite sous forme de nombre. Aujourd'hui, tout le monde a la même graine. |
| `pageTodayHere` | Today's seed, where you are | La graine du jour, chez vous |
| `pageTodayHereNote` | By midnight in {zone}, for a puzzle that turns over with your own day. | Selon minuit dans le fuseau {zone}, pour un casse-tête qui change au rythme de votre propre journée. |
| `pageChangesIn` | Changes in | Changement dans |
| `pageParts` | Separate parts, one seed | Des suites séparées, une seule graine |
| `pagePartsNote` | A part named “dice” has a stream of its own: rolling more dice never changes the shuffle above. | Une suite nommée « dice » est indépendante des autres : lancer plus de dés ne change jamais le mélange ci-dessus. |
| `pageKeep` | Keep it, and read it back | Gardez-la, et relisez-la |
| `pageKeepNote` | Where this stream has got to, written three ways. The line of text is the one to paste into a message. | Où en est cette suite, en trois formats. La ligne de texte est celle à coller dans un message. |
| `pageAsText` | Text | Texte |
| `pageAsJson` | JSON | JSON |
| `pageAsCsv` | CSV | CSV |
| `pageCopy` | Copy | Copier |
| `pagePaste` | Read one back | Relire une position |
| `pagePasteHint` | Paste a line of text or JSON | Collez une ligne de texte ou du JSON |
| `pageRead` | Read | Lire |
| `pageReadBad` | That is not a position Tane wrote. | Ce n'est pas une position écrite par Tane. |
| `pageFoot` | mulberry32, in whole-number arithmetic: the numbers never depend on the machine. Not for secrets. | mulberry32, en arithmétique entière : les nombres ne dépendent jamais de la machine. À ne pas utiliser pour des secrets. |
| `pageSeedIs` | The seed in use | La graine utilisée |
| `pagePosition` | {draws} drawn | Tirages : {draws} |
| `pageDice` | Eight dice | Huit dés |
| `pageHere` | your time zone | votre fuseau horaire |
| `pageShuffled` | In this seed's order | Dans l'ordre de cette graine |

## The command line's help

`cliUsage`, in English:

```
Usage: tane [options]

Seeded random numbers: one seed, the same numbers on every machine.

  tane --seed table --count 10       the first ten numbers of a seed
  tane --seed 42 --int 1..6 -n 5     five whole numbers from 1 to 6
  tane --seed 42 --shuffle a b c     the same order for the same seed
  tane --seed 42 --pick a b c        one of them
  tane --seed 42 --sample 2 a b c    two of them, none twice
  tane --seed 42 --derive deck       the seed of a part named "deck"
  tane --today                       today's seed, the same worldwide
  tane --today --zone Asia/Tokyo     today's seed by one place's midnight
  tane --today --shuffle a b c       today's order, the same for everybody

Options:
  -s, --seed <seed>     a whole number, or any text (hashed to a number)
  -n, --count <n>       how many numbers (1 to 10000; 5 unless said)
      --skip <n>        start after n draws
      --int <min..max>  whole numbers from min to max, both included
      --shuffle         the items in a seeded order
      --pick            one of the items (with --count, that many picks)
      --sample <n>      n of the items, none twice
      --derive <label>  the seed of a labelled part (may be given twice)
      --today           today's seed and the day; with a job, the seed it uses
      --zone <zone>     an IANA time zone for --today (UTC unless said)
      --at <position>   carry on from a position: tane:1:42:7
      --stdin           read items from standard input, one to a line
  -j, --json            print JSON (format 1)
      --csv             print CSV
      --lang <en|ja|fr> English, Japanese or French (default: your system's)
      --no-color        no colour (NO_COLOR is honoured too)
  -h, --help            this help
  -v, --version         the version

Items are the other arguments, separated by spaces or commas. With no seed,
one is drawn and named on standard error, so that the run can be repeated.
With nothing asked for, prints today's seed. Not for secrets: the numbers can
be predicted. Exit codes: 0 done, 1 what was asked for could not be done,
2 the command was wrong.
```

and in French:

```
Utilisation : tane [options]

Des nombres aléatoires issus d'une graine : la même graine donne les mêmes
nombres sur toutes les machines.

  tane --seed table --count 10       les dix premiers nombres d'une graine
  tane --seed 42 --int 1..6 -n 5     cinq nombres entiers de 1 à 6
  tane --seed 42 --shuffle a b c     le même ordre pour la même graine
  tane --seed 42 --pick a b c        l'un d'eux
  tane --seed 42 --sample 2 a b c    deux d'entre eux, sans répétition
  tane --seed 42 --derive deck       la graine d'une suite nommée « deck »
  tane --today                       la graine du jour, la même partout
  tane --today --zone Asia/Tokyo     la graine du jour au minuit d'un lieu
  tane --today --shuffle a b c       l'ordre d'aujourd'hui, le même pour tous

Options :
  -s, --seed <graine>   un nombre entier, ou tout texte (haché en nombre)
  -n, --count <n>       combien de nombres (de 1 à 10 000; 5 par défaut)
      --skip <n>        commencer après n tirages
      --int <min..max>  des nombres entiers de min à max, bornes incluses
      --shuffle         les éléments dans un ordre déterminé par la graine
      --pick            un des éléments (avec --count, autant de tirages)
      --sample <n>      n des éléments, sans répétition
      --derive <nom>    la graine d'une suite nommée (peut être répété)
      --today           la graine du jour et la date; avec une tâche, sa graine
      --zone <zone>     un fuseau horaire IANA pour --today (UTC par défaut)
      --at <position>   reprendre à une position : tane:1:42:7
      --stdin           lire les éléments sur l'entrée standard, un par ligne
  -j, --json            écrire en JSON (format 1)
      --csv             écrire en CSV
      --lang <en|ja|fr> anglais, japonais ou français (par défaut : le système)
      --no-color        sans couleur (NO_COLOR est aussi respecté)
  -h, --help            cette aide
  -v, --version         la version

Les éléments sont les autres arguments, séparés par des espaces ou des
virgules. Sans graine, une graine est tirée et écrite sur la sortie d'erreur,
pour pouvoir refaire le même tirage. Si rien n'est demandé, la graine du jour
est écrite. À ne pas utiliser pour des secrets : les nombres sont prévisibles.
Codes de sortie : 0 réussite, 1 demande impossible à exécuter, 2 commande
incorrecte.
```
