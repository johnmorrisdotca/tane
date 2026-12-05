import type { TaneStrings } from "./strings.ts";

/** Tane's words in French: the same names as the English table in `strings.ts`. */
export const FR: TaneStrings = {
  cliUsage: `Utilisation : tane [options]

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
`,
  cliUnknown: "option inconnue {part}",
  cliNeeds: "{part} exige une valeur",
  cliTryHelp: "Essayez `tane --help`.",
  cliCountBad: "--count attend un nombre entier de 1 à {most}",
  cliSkipBad: "--skip attend un nombre entier supérieur ou égal à 0",
  cliIntBad: "--int attend deux nombres entiers, le plus petit d'abord : 1..6",
  cliLangBad: "--lang attend en, ja ou fr",
  cliZoneBad: "« {part} » n'est pas un fuseau horaire connu de ce système",
  cliBoth: "--json et --csv ne peuvent pas être utilisés ensemble",
  cliOneJob: "{a} et {b} ne peuvent pas être utilisés ensemble",
  cliNothing: "il n'y a aucun élément à tirer",
  cliSampleBad: "--sample attend un nombre entier supérieur ou égal à 1",
  cliFresh: "graine {seed} (ajoutez --seed {seed} pour refaire ce tirage)",
  cliToday: "{seed}  {day} ({zone})",
  cliNext: "prochain changement à {time}",
  cliPositionBad: "« {part} » n'est pas une position. Une position ressemble à tane:1:42:7",
  pagePitch:
    "Une graine, les mêmes nombres partout. Saisissez une graine et tout ce qui suit en découle : sur cet appareil, sur n'importe quel autre et sur un serveur.",
  pageName: "Tane veut dire « graine » en japonais, celle qu'on sème.",
  pageNameLink: "À propos du nom (en anglais)",
  pageSeed: "Graine",
  pageSeedHint: "Un nombre entier, ou des mots",
  pageSeedNumber: "Graine {seed}",
  pageSeedText: "« {text} » donne la graine {seed}",
  pageUseToday: "Graine du jour",
  pageNewSeed: "Nouvelle graine",
  pageCopyLink: "Copier le lien",
  pageCopied: "Copié",
  pageCopyFailed: "Copiez le lien depuis la barre d'adresse",
  pageNumbers: "Ses premiers nombres",
  pageNumbersNote:
    "La suite brute de cette graine, chaque nombre de 0 (inclus) à 1 (exclu). La même dans tous les navigateurs et sur tous les serveurs.",
  pageMore: "Dix de plus",
  pageDraw: "Tirage",
  pageValue: "Nombre",
  pageState: "État après",
  pageShuffle: "Un mélange selon la graine",
  pageShuffleNote:
    "La même graine met la même liste dans le même ordre. Partagez le lien : quiconque l'ouvre voit cet ordre.",
  pageItems: "Éléments",
  pageItemsHint: "Séparés par des espaces ou des virgules",
  pagePicked: "Élément tiré : {item}",
  pageToday: "La graine du jour, partout",
  pageTodayNote: "La date UTC écrite sous forme de nombre. Aujourd'hui, tout le monde a la même graine.",
  pageTodayHere: "La graine du jour, chez vous",
  pageTodayHereNote: "Selon minuit dans le fuseau {zone}, pour un casse-tête qui change au rythme de votre propre journée.",
  pageChangesIn: "Changement dans",
  pageParts: "Des suites séparées, une seule graine",
  pagePartsNote:
    "Une suite nommée « dice » est indépendante des autres : lancer plus de dés ne change jamais le mélange ci-dessus.",
  pageKeep: "Gardez-la, et relisez-la",
  pageKeepNote:
    "Où en est cette suite, en trois formats. La ligne de texte est celle à coller dans un message.",
  pageAsText: "Texte",
  pageAsJson: "JSON",
  pageAsCsv: "CSV",
  pageCopy: "Copier",
  pagePaste: "Relire une position",
  pagePasteHint: "Collez une ligne de texte ou du JSON",
  pageRead: "Lire",
  pageReadBad: "Ce n'est pas une position écrite par Tane.",
  pageFoot:
    "mulberry32, en arithmétique entière : les nombres ne dépendent jamais de la machine. À ne pas utiliser pour des secrets.",
  pageSeedIs: "La graine utilisée",
  pagePosition: "Tirages : {draws}",
  pageDice: "Huit dés",
  pageHere: "votre fuseau horaire",
  pageShuffled: "Dans l'ordre de cette graine",
};
