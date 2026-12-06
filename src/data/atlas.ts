export type StorageClass = "high" | "limited" | "special" | "minimal" | "unknown";

export type Nutrient = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  storageClass: StorageClass;
  storageNote: string;
  regularIntake: string;
  dataQuality?: "demo" | "missing";
  storageLocations?: string[];
};

export type Food = {
  slug: string;
  name: string;
  group: string;
  summary: string;
  europeNote: string;
  austriaNote: string;
  austriaEmphasis: boolean;
  preparation?: string;
  nutrientSlugs: string[];
};

export type BodyFunction = {
  id: string;
  name: string;
  text: string;
  nutrientSlugs: string[];
};

export type BodyRegion = {
  id: string;
  name: string;
  short: string;
  image: string;
  text: string;
  hotspot: { top: string; left: string };
  functions: BodyFunction[];
};

export type Interaction = {
  id: string;
  title: string;
  nutrientSlugs: string[];
  mechanism: string;
  evidence: string;
};

export const storageLabel: Record<StorageClass, string> = {
  high: "Größere Speicher",
  limited: "Begrenzt",
  special: "Spezielle Form",
  minimal: "Kaum Speicher",
  unknown: "Nicht dokumentiert",
};

export const nutrients: Nutrient[] = [
  {
    slug: "vitamin-a",
    name: "Vitamin A",
    category: "Vitamine",
    summary:
      "Wird mit dem Sehvorgang sowie mit Haut und Schleimhäuten in Verbindung gebracht. Hier nur als Demo-Orientierung, ohne Dosis.",
    storageClass: "high",
    storageNote: "In Lehrbüchern wird die Leber als Speicherort genannt, oft in Form von Retinylestern. Quelle in dieser App nicht hinterlegt.",
    regularIntake: "Weil Speicher existieren können, ist die tägliche Aufnahme nicht bei jedem Menschen gleich dringlich. Die App berechnet daraus keine Körperreserven.",
  },
  {
    slug: "vitamin-c",
    name: "Vitamin C",
    category: "Vitamine",
    summary: "Wasserlösliches Vitamin. Wird unter anderem mit Bindegewebe und der Eisenaufnahme aus pflanzlichen Quellen in Verbindung gebracht.",
    storageClass: "limited",
    storageNote: "Größere, lang tragende Körperspeicher sind nicht das typische Bild. Konkrete Speicherdauer ist hier nicht hinterlegt.",
    regularIntake: "Bei begrenzter Speicherlage wird eine regelmäßige Zufuhr oft als sinnvoll beschrieben. Ohne geprüften Referenzwert.",
  },
  {
    slug: "vitamin-d",
    name: "Vitamin D",
    category: "Vitamine",
    summary: "Fettlösliches Vitamin mit Bezug zu Knochenstoffwechsel. Sonnenlicht ist ein eigener Bildungsweg und hier nicht als Dosis modelliert.",
    storageClass: "special",
    storageNote: "Speicherung wird mit Fettgewebe und Leber in Verbindung gebracht. Form und Menge sind nicht hinterlegt.",
    regularIntake: "Zufuhr und körpereigene Bildung lassen sich aus einem Tagebuch nicht ablesen.",
  },
  {
    slug: "vitamin-b12",
    name: "Vitamin B12",
    category: "Vitamine",
    summary: "Wird mit Blutbildung und Nervensystem in Verbindung gebracht. Kommt vor allem in tierischen Lebensmitteln vor.",
    storageClass: "high",
    storageNote: "Die Leber gilt als wesentlicher Speicherort. Quelle in dieser App nicht hinterlegt.",
    regularIntake: "Große Speicher können eine Unterbrechung der Zufuhr eine Zeit lang abfedern. Das Tagebuch misst diese Speicher nicht.",
  },
  {
    slug: "vitamin-k",
    name: "Vitamin K",
    category: "Vitamine",
    summary: "Wird mit Blutgerinnung und Knochenstoffwechsel in Verbindung gebracht.",
    storageClass: "limited",
    storageNote: "Speicher werden als begrenzt beschrieben. Quelle nicht hinterlegt.",
    regularIntake: "Eine regelmäßige Zufuhr wird oft betont. Ohne Zahlenwert in dieser Version.",
  },
  {
    slug: "folat",
    name: "Folat",
    category: "Vitamine",
    summary: "B-Vitamin mit Bezug zur Blutbildung. Blattgemüse ist eine bekannte Lebensmittelgruppe, ohne Mengenangabe.",
    storageClass: "limited",
    storageNote: "Speicher gelten als begrenzt. Quelle nicht hinterlegt.",
    regularIntake: "Regelmäßige Zufuhr wird üblicherweise betont. Kein Referenzwert hinterlegt.",
  },
  {
    slug: "calcium",
    name: "Calcium",
    category: "Mengenelemente",
    summary: "Mengenmineral mit zentraler Rolle für Knochen und Zähne sowie für weitere Funktionen wie Muskel und Signalübertragung.",
    storageClass: "high",
    storageNote: "Der größte Teil des Körpercalciums liegt im Knochen. Das ist kein Messwert aus dem Tagebuch.",
    regularIntake: "Knochen sind ein Speicher, aber keine Begründung, die Aufnahme aus dem Protokoll zu errechnen.",
  },
  {
    slug: "eisen",
    name: "Eisen",
    category: "Spurenelemente",
    summary: "Spurenelement der Blutbildung. Häm-Eisen und Nicht-Häm-Eisen werden unterschiedlich aufgenommen. Diese App trennt das nicht in Zahlen.",
    storageClass: "special",
    storageNote: "Speicherform wird oft als Ferritin beschrieben, unter anderem in Leber und Knochenmark. Quelle nicht hinterlegt.",
    regularIntake: "Speicher können schwanken. Die App zeigt sie nicht als Füllstand.",
  },
  {
    slug: "zink",
    name: "Zink",
    category: "Spurenelemente",
    summary: "Spurenelement mit Bezügen zu Haut, Immunfunktion und vielen Enzymen. Keine Heilaussage.",
    storageClass: "limited",
    storageNote: "Es gibt austauschbare Zinkpools, aber keine große, träge Reserve wie bei manchen fettlöslichen Vitaminen. Quelle nicht hinterlegt.",
    regularIntake: "Regelmäßige Zufuhr wird üblicherweise betont.",
  },
  {
    slug: "protein",
    name: "Protein",
    category: "Proteine",
    summary: "Baustoff und Funktionsstoff. Aminosäureprofile unterscheiden sich je nach Lebensmittel. Ein gemeinsames Profil ist hier nicht hinterlegt.",
    storageClass: "special",
    storageNote: "Der Körper nutzt Proteine in Geweben. Es gibt keinen eigenen, frei verfügbaren Proteinspeicher, der sich aus dem Tagebuch ablesen ließe.",
    regularIntake: "Gewebe wird fortlaufend erneuert. Ohne Bedarfszahl in dieser Version.",
  },
  {
    slug: "omega-3",
    name: "Omega-3-Fettsäuren",
    category: "Fette",
    summary: "Mehrfach ungesättigte Fettsäuren. Fisch und manche Pflanzen liefern unterschiedliche Formen. Die Formen sind hier nicht getrennt quantifiziert.",
    storageClass: "special",
    storageNote: "Fettsäuren können in Membranen und Fettgewebe eingebaut werden. Das ist keine Depotanzeige.",
    regularIntake: "Ein Tagebuch zeigt geschätzte Aufnahme nur, wenn Messwerte vorliegen. Die liegen hier nicht vor.",
  },
  {
    slug: "ballaststoffe",
    name: "Ballaststoffe",
    category: "Ballaststoffe",
    summary: "Unverdauliche Nahrungsbestandteile mit Bezug zur Verdauung. Kein Brennwert und keine Grammzahl hinterlegt.",
    storageClass: "minimal",
    storageNote: "Ballaststoffe werden nicht als Körperspeicher geführt.",
    regularIntake: "Sie wirken vor allem im Darm und werden nicht als Reserve angelegt.",
  },
  {
    slug: "wasser",
    name: "Wasser",
    category: "Wasser",
    summary: "Lebensnotwendig. Getränke sind in dieser Version noch kein eigener Datensatz.",
    storageClass: "limited",
    storageNote: "Der Körper hält Wasser in Geweben und Blut, aber ohne großes, langfristiges Depot. Quelle nicht hinterlegt.",
    regularIntake: "Regelmäßige Aufnahme ist wesentlich. Eine Bilanz wird hier nicht berechnet.",
  },
];

export const foods: Food[] = [
  {
    slug: "karotte",
    name: "Karotte",
    group: "Gemüse",
    summary: "Wurzelgemüse. Bekannt als pflanzliche Quelle von Provitamin A. Menge pro 100 g ist nicht hinterlegt.",
    europeNote: "Heute in Europa etabliert. Ursprüngliche Herkunft ist hier nicht als geprüfte Angabe hinterlegt.",
    austriaNote: "In Österreich anbaubar. Produktionsmengen und Sorten sind nicht hinterlegt.",
    austriaEmphasis: true,
    nutrientSlugs: ["vitamin-a"],
  },
  {
    slug: "spinat",
    name: "Spinat",
    group: "Gemüse",
    summary: "Blattgemüse mit Bezügen zu Folat, Vitamin K und Nicht-Häm-Eisen. Ohne Messwerte.",
    europeNote: "In Europa etabliert und angebaut. Herkunftsgeschichte nicht quellengeprüft hinterlegt.",
    austriaNote: "In Österreich anbaubar. Saison nicht hinterlegt.",
    austriaEmphasis: true,
    nutrientSlugs: ["vitamin-a", "folat", "vitamin-k", "eisen"],
  },
  {
    slug: "brokkoli",
    name: "Brokkoli",
    group: "Gemüse",
    summary: "Kohlgemüse. Qualitative Bezüge zu Vitamin C, Folat, Vitamin K und Calcium.",
    europeNote: "In Europa etabliert.",
    austriaNote: "In Österreich anbaubar. Keine Sortenliste hinterlegt.",
    austriaEmphasis: true,
    nutrientSlugs: ["vitamin-c", "folat", "vitamin-k", "calcium"],
  },
  {
    slug: "apfel",
    name: "Apfel",
    group: "Obst",
    summary: "Kernobst. Qualitative Bezüge zu Vitamin C und Ballaststoffen, abhängig von Sorte und Zustand.",
    europeNote: "In Europa seit langer Zeit etabliert. Konkrete Ursprungsregion ist nicht als geprüfter Datensatz hinterlegt.",
    austriaNote: "In Österreich weit verbreitet angebaut. Sorten und Saisonfenster fehlen.",
    austriaEmphasis: true,
    nutrientSlugs: ["vitamin-c", "ballaststoffe"],
  },
  {
    slug: "walnuss",
    name: "Walnuss",
    group: "Nüsse und Samen",
    summary: "Nussfrucht mit qualitativem Bezug zu Omega-3-Fettsäuren pflanzlicher Form und zu Protein.",
    europeNote: "In Europa etabliert.",
    austriaNote: "In Österreich kultivierbar. Keine Ertragsdaten.",
    austriaEmphasis: true,
    nutrientSlugs: ["omega-3", "protein"],
  },
  {
    slug: "vollkorn",
    name: "Vollkornbrot",
    group: "Getreide",
    summary: "Beispiel für ein Getreideerzeugnis aus dem vollen Korn. Nicht eine bestimmte Sorte oder Rezeptur.",
    europeNote: "Getreide ist in Europa Grundnahrung. Das Beispiel steht nicht für ein einzelnes Produkt.",
    austriaNote: "Roggen und Weizen werden in Österreich angebaut. Dieses Beispiel ist keiner Mühle zugeordnet.",
    austriaEmphasis: true,
    nutrientSlugs: ["ballaststoffe", "eisen", "protein"],
  },
  {
    slug: "lachs",
    name: "Lachs",
    group: "Fisch",
    summary: "Fetter Meeresfisch. Qualitative Bezüge zu Omega-3, Vitamin D, Vitamin B12 und Protein. Art, Wild oder Zucht und Herkunft sind nicht festgelegt.",
    europeNote: "In Europa gehandelt und teils produziert. Keine Länderliste hinterlegt.",
    austriaNote: "Keine österreichische Produktionsangabe hinterlegt. Der Eintrag bleibt im Europa-Bestand sichtbar.",
    austriaEmphasis: false,
    nutrientSlugs: ["omega-3", "vitamin-d", "vitamin-b12", "protein"],
  },
  {
    slug: "ei",
    name: "Hühnerei",
    group: "Eier",
    summary: "Ganzes Ei, ohne Trennung von Eigelb und Eiklar und ohne Haltungsform.",
    europeNote: "In Europa übliches Lebensmittel.",
    austriaNote: "In Österreich erzeugt. Haltung und Betrieb sind nicht hinterlegt.",
    austriaEmphasis: true,
    nutrientSlugs: ["protein", "vitamin-b12", "vitamin-d", "vitamin-a"],
  },
  {
    slug: "milch",
    name: "Milch",
    group: "Milch",
    summary: "Kuhmilch als allgemeines Beispiel, nicht eine Rasse und nicht ein Käse oder Joghurt.",
    europeNote: "In Europa etabliert.",
    austriaNote: "In Österreich erzeugt. Rassen wie Fleckvieh sind nicht mit eigenen Messwerten verknüpft.",
    austriaEmphasis: true,
    nutrientSlugs: ["calcium", "protein", "vitamin-b12"],
  },
  {
    slug: "rind",
    name: "Rindfleisch",
    group: "Rind",
    summary: "Allgemeines Beispiel ohne Fleischstück, ohne Rasse und ohne Haltungsform. Das Profil darf nicht auf Pinzgauer, Fleckvieh oder ein bestimmtes Teilstück übertragen werden.",
    europeNote: "In Europa erzeugt und gehandelt.",
    austriaNote: "In Österreich erzeugt. Keine rassenspezifischen Nährstoffwerte hinterlegt.",
    austriaEmphasis: true,
    nutrientSlugs: ["protein", "eisen", "zink", "vitamin-b12"],
  },
];

export const bodyRegions: BodyRegion[] = [
  {
    id: "eyes",
    name: "Augen",
    short: "Sehvorgang",
    image: "/illustrations/eyes.jpg",
    text: "Die Augen stehen hier für den Sehvorgang. Ein Lebensmittel heilt oder behandelt das Auge nicht. Die Tafel zeigt nur beteiligte Nährstoffe als Demo.",
    hotspot: { top: "13.2%", left: "46%" },
    functions: [
      {
        id: "sehen",
        name: "Sehvorgang",
        text: "Vitamin A ist am Sehzyklus beteiligt. Zink wird mit dem Stoffwechsel von Vitamin A in Verbindung gebracht. Ohne Dosis und ohne Befund.",
        nutrientSlugs: ["vitamin-a", "zink"],
      },
    ],
  },
  {
    id: "brain",
    name: "Gehirn",
    short: "Nervensystem",
    image: "/illustrations/brain.jpg",
    text: "Gehirn und Nerven brauchen eine laufende Versorgung. Die Tafel ist eine Orientierung, keine Aussage über Konzentration oder Krankheit.",
    hotspot: { top: "7.6%", left: "58%" },
    functions: [
      {
        id: "nerven",
        name: "Nervensystem",
        text: "Vitamin B12 wird mit der Nervenfunktion in Verbindung gebracht. Omega-3-Fettsäuren sind Bestandteile von Membranen. Wasser ist Grundvoraussetzung, hier ohne Bilanz.",
        nutrientSlugs: ["vitamin-b12", "omega-3", "wasser"],
      },
    ],
  },
  {
    id: "heart",
    name: "Herz",
    short: "Kreislauf",
    image: "/illustrations/heart.jpg",
    text: "Herz und Kreislauf hängen von vielen Faktoren ab, nicht von einem einzelnen Lebensmittel. Die Verknüpfung bleibt sachlich und ohne Versprechen.",
    hotspot: { top: "29.2%", left: "56%" },
    functions: [
      {
        id: "kreislauf",
        name: "Herz und Kreislauf",
        text: "Omega-3-Fettsäuren werden in der Ernährung mit Herz und Gefäßen diskutiert. Das ist kein Schutzversprechen und keine Therapie.",
        nutrientSlugs: ["omega-3"],
      },
    ],
  },
  {
    id: "blood",
    name: "Blut",
    short: "Blutbildung",
    image: "/illustrations/blood.jpg",
    text: "Blutbildung und Gerinnung sind verschiedene Vorgänge. Sie teilen sich diese Tafel, bleiben aber getrennte Funktionen.",
    hotspot: { top: "33%", left: "40%" },
    functions: [
      {
        id: "blutbild",
        name: "Blutbildung",
        text: "Eisen, Folat und Vitamin B12 werden für die Bildung roter Blutkörperchen gebraucht. Ein Mangel lässt sich aus dieser App nicht feststellen.",
        nutrientSlugs: ["eisen", "folat", "vitamin-b12"],
      },
      {
        id: "gerinnung",
        name: "Gerinnung",
        text: "Vitamin K ist an der Blutgerinnung beteiligt. Das ist keine Aussage über Medikamente oder Blutwerte.",
        nutrientSlugs: ["vitamin-k"],
      },
    ],
  },
  {
    id: "bone",
    name: "Knochen",
    short: "Knochen und Zähne",
    image: "/illustrations/bone.jpg",
    text: "Knochen und Zähne sind zugleich Struktur und, beim Calcium, ein großer Speicher. Die App misst die Knochendichte nicht.",
    hotspot: { top: "70%", left: "42%" },
    functions: [
      {
        id: "skelett",
        name: "Knochen und Zähne",
        text: "Calcium ist der mengenmäßige Hauptbaustein. Vitamin D steht mit der Calciumaufnahme in Verbindung, Vitamin K mit dem Knochenstoffwechsel.",
        nutrientSlugs: ["calcium", "vitamin-d", "vitamin-k"],
      },
    ],
  },
  {
    id: "muscle",
    name: "Muskeln",
    short: "Muskelgewebe",
    image: "/illustrations/muscle.jpg",
    text: "Muskeln sind Gewebe aus Protein und hängen an Wasser und vielen weiteren Stoffen. Kein Trainings- und kein Abnehmmodul.",
    hotspot: { top: "63%", left: "59%" },
    functions: [
      {
        id: "muskel",
        name: "Muskelgewebe",
        text: "Protein liefert Aminosäuren für den Aufbau und den Umbau von Gewebe. Wasser gehört zur Funktion jeder Zelle. Ohne Grammziel.",
        nutrientSlugs: ["protein", "wasser"],
      },
    ],
  },
  {
    id: "skin",
    name: "Haut und Haare",
    short: "Haut",
    image: "/illustrations/skin.jpg",
    text: "Haut und Haare erneuern sich fortlaufend. Die Tafel nennt beteiligte Nährstoffe und verspricht keine Wirkung auf das Aussehen.",
    hotspot: { top: "51%", left: "74%" },
    functions: [
      {
        id: "haut",
        name: "Erneuerung von Haut und Haar",
        text: "Vitamin A, Zink und Protein werden mit Haut und Hautanhangsgebilden in Verbindung gebracht. Das ist keine Pflegeempfehlung.",
        nutrientSlugs: ["vitamin-a", "zink", "protein"],
      },
    ],
  },
  {
    id: "immune",
    name: "Immunsystem",
    short: "Abwehr",
    image: "/illustrations/immune.jpg",
    text: "Abwehr ist kein einzelnes Organ und kein Schalter, den ein Lebensmittel umlegt. Die Markierung sitzt orientierend am Hals, weil kein eigenes Organ gezeichnet ist.",
    hotspot: { top: "19%", left: "40%" },
    functions: [
      {
        id: "abwehr",
        name: "Immunfunktion",
        text: "Vitamin C, Vitamin D und Zink werden in der Fachliteratur mit Immunfunktionen diskutiert. Die App behauptet nicht, dass ein Lebensmittel die Abwehr stärkt oder Krankheit verhindert.",
        nutrientSlugs: ["vitamin-c", "vitamin-d", "zink"],
      },
    ],
  },
  {
    id: "digestion",
    name: "Verdauung",
    short: "Aufnahme",
    image: "/illustrations/digestion.jpg",
    text: "Magen und Darm entscheiden mit darüber, was aus der Nahrung ankommt. Die Tafel beschreibt Zusammenhänge, nicht eine persönliche Verdauung.",
    hotspot: { top: "46.5%", left: "50%" },
    functions: [
      {
        id: "darm",
        name: "Verdauung und Aufnahme",
        text: "Ballaststoffe betreffen die Passage im Darm. Vitamin C steht mit der Aufnahme von Nicht-Häm-Eisen in Verbindung. Wasser gehört zur Verdauung. Folat ist ein Beispiel für einen Nährstoff, der über den Darm aufgenommen wird.",
        nutrientSlugs: ["ballaststoffe", "vitamin-c", "wasser", "folat"],
      },
    ],
  },
];

export const interactions: Interaction[] = [
  {
    id: "eisen-vitamin-c",
    title: "Vitamin C und Nicht-Häm-Eisen",
    nutrientSlugs: ["vitamin-c", "eisen"],
    mechanism:
      "Vitamin C kann die Aufnahme von Eisen aus pflanzlichen Lebensmitteln verbessern. Das betrifft nicht automatisch Eisen aus Fleisch. Eine Menge ist hier nicht hinterlegt.",
    evidence: "Zusammenhang ist fachlich bekannt. In dieser App ohne Quellenbeleg und deshalb als Demo gekennzeichnet.",
  },
  {
    id: "fett-loeslich",
    title: "Fett und fettlösliche Vitamine",
    nutrientSlugs: ["vitamin-a", "vitamin-d", "vitamin-k", "omega-3"],
    mechanism:
      "Nahrungsfett unterstützt die Aufnahme der fettlöslichen Vitamine A, D, E und K. Vitamin E ist in dieser Version noch kein eigener Datensatz. Omega-3 steht hier nur als Beispiel für Fett in der Mahlzeit, nicht als der wirksame Faktor selbst.",
    evidence: "Zusammenhang ist fachlich bekannt. Quelle und Mengen fehlen und sind als fehlend markiert.",
  },
];

export const knowledgeTopics = [
  {
    id: "zucker",
    title: "Zucker und freie Zucker",
    blocks: [
      { h: "Was ist das?", p: "Zucker sind Kohlenhydrate. Freie Zucker sind zugesetzte Zucker und Zucker in Honig, Sirup und Säften. Sie sind nicht dasselbe wie der Zucker, der von Natur aus in einer ganzen Frucht steckt." },
      { h: "Warum begrenzen?", p: "Eine hohe Aufnahme freier Zucker wird mit Karies und mit einer Ernährung in Verbindung gebracht, die andere Nährstoffe verdrängen kann. Eine konkrete Höchstmenge ist in dieser Version nicht hinterlegt." },
      { h: "Wo kann es vorkommen?", p: "Mögliche Quellen sind gesüßte Getränke, Süßwaren, manche Milchprodukte und verarbeitete Saucen. Ein Lebensmittel aus dem Atlas ist damit nicht automatisch stark gezuckert. Entscheidend ist die konkrete Zutat, nicht die Gruppe." },
      { h: "Zutatenliste", p: "Bezeichnungen wie Glucose, Fructose, Saccharose oder Sirup weisen auf Zucker hin. Die Nährwerttabelle eines Produkts nennt oft den Gesamtzucker, nicht nur die freien Zucker." },
    ],
  },
  {
    id: "gesaettigt",
    title: "Gesättigte Fettsäuren",
    blocks: [
      { h: "Was ist das?", p: "Gesättigte Fettsäuren sind eine Form von Nahrungsfett. Sie kommen in unterschiedlichen Lebensmitteln in unterschiedlichen Mengen vor." },
      { h: "Warum begrenzen?", p: "Ein hoher Anteil an gesättigten Fettsäuren zu Lasten ungesättigter wird ernährungsphysiologisch oft als ungünstig für Blutfette beschrieben. Eine Grenze in Gramm ist hier nicht hinterlegt." },
      { h: "Wo kann es vorkommen?", p: "Mögliche Quellen sind manche Milchfette, fettes Fleisch und manche pflanzlichen Fette wie Kokos. Milch und Rind in diesem Atlas sind Beispiele, keine Analyse eines Produkts." },
      { h: "Lesen", p: "Die Nährwerttabelle trennt häufig gesättigte Fettsäuren vom Gesamtfett. Ein hoher Gesamtfettwert allein sagt das nicht." },
    ],
  },
  {
    id: "trans",
    title: "Transfettsäuren",
    blocks: [
      { h: "Was ist das?", p: "Transfettsäuren können bei der industriellen Härtung von Fett entstehen. Kleine Mengen kommen auch von Natur aus in Wiederkäuerfett vor. Beides ist nicht dasselbe." },
      { h: "Warum begrenzen?", p: "Industrielle Transfette werden mit einem ungünstigen Einfluss auf Blutfette in Verbindung gebracht. Eine Höchstmenge ist hier nicht hinterlegt." },
      { h: "Wo kann es vorkommen?", p: "Mögliche Quellen waren früher teilgehärtete Fette in manchen Backwaren und Frittiertem. Ob ein heutiges Produkt sie enthält, steht nur in dessen Zutaten und nicht in dieser allgemeinen Tafel." },
      { h: "Lesen", p: "Hinweise können Bezeichnungen wie teilweise gehärtet sein. Natürliches Wiederkäuerfett trägt diese Bezeichnung nicht." },
    ],
  },
  {
    id: "salz",
    title: "Natrium und Salz",
    blocks: [
      { h: "Was ist das?", p: "Speisesalz besteht im Wesentlichen aus Natriumchlorid. Natrium ist der Bestandteil, auf den sich die Begrenzung bezieht. Salz und Natrium sind nicht dieselbe Zahl." },
      { h: "Warum begrenzen?", p: "Eine hohe Natriumaufnahme wird mit Blutdruck in Verbindung gebracht. Eine konkrete Empfehlung oder Höchstmenge ist in dieser Version nicht hinterlegt." },
      { h: "Wo kann es vorkommen?", p: "Mögliche Quellen sind Brot, Käse, Wurst, Brühen und Fertiggerichte, dazu das Salz in der Küche. Das Vollkornbrot im Atlas ist kein analysiertes Produkt und hat keinen Salzwert." },
      { h: "Lesen", p: "Tafeln nennen oft Salz oder Natrium. Ohne Umrechnungsschlüssel, der hier bewusst nicht erfunden wird, dürfen die beiden Zahlen nicht vermischt werden." },
    ],
  },
];

export const glossary = [
  { term: "Referenzwert", text: "Populationsbezogener Orientierungswert für die Zufuhr. Kein persönlicher Laborwert und kein Beweis, dass der Körper die Menge aufgenommen hat." },
  { term: "Empfohlene Zufuhr", text: "Ein Referenztyp, der einen Bedarf der meisten Menschen einer Gruppe abdecken soll. In dieser Version ist kein solcher Zahlenwert hinterlegt." },
  { term: "Schätzwert", text: "Wird genutzt, wenn sich kein genauer Bedarf ableiten lässt. Ebenfalls nicht mit einer Obergrenze zu verwechseln." },
  { term: "Angemessene Zufuhr", text: "Orientierung, wenn die Datenlage für eine klassische Empfehlung nicht reicht." },
  { term: "Richtwert", text: "Oft ein Bereich oder eine Ober- bzw. Untergrenze der Zufuhr, nicht zwingend ein 100-Prozent-Ziel." },
  { term: "UL", text: "Tolerierbare obere Gesamtzufuhrmenge. Getrennt vom Referenzwert. Eine Überschreitung des Referenzwerts ist nicht automatisch eine Überschreitung der UL." },
  { term: "Demo", text: "Inhalt für die Oberfläche und für nachvollziehbare Zusammenhänge. Nicht als geprüfte wissenschaftliche Quelle dieser App zu lesen." },
  { term: "Complete", text: "Wäre ein rechnerischer Vergleich mit einem Referenzwert. Ohne hinterlegten Referenzwert zeigt die App dieses Zeichen nicht." },
];

export function nutrientBySlug(slug: string) {
  return nutrients.find((item) => item.slug === slug);
}

export function foodBySlug(slug: string) {
  return foods.find((item) => item.slug === slug);
}

export function regionById(id: string) {
  return bodyRegions.find((item) => item.id === id);
}

export function regionsForNutrient(slug: string) {
  return bodyRegions.filter((region) =>
    region.functions.some((fn) => fn.nutrientSlugs.includes(slug)),
  );
}

export function foodsForNutrient(slug: string) {
  return foods.filter((food) => food.nutrientSlugs.includes(slug));
}

export const categories = [...new Set(nutrients.map((item) => item.category))];
export const foodGroups = [...new Set(foods.map((item) => item.group))];
