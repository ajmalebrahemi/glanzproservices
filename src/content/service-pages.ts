import type { Service } from "@/content/services";

export type ServicePageCopy = {
  metaTitle: string;
  metaDescription: string;
  lead: string;
  explanation: readonly string[];
  benefits: readonly { title: string; text: string }[];
  local: string;
  related: readonly Service["slug"][];
};

export const servicePages: Record<Service["slug"], ServicePageCopy> = {
  "glas-und-fensterreinigung": {
    metaTitle: "Glas- und Fensterreinigung in Hagen",
    metaDescription:
      "Fenster und Glasflächen an Wohn- und Geschäftsgebäuden in Hagen und Umgebung. Zugang und Umfang klären Sie im kostenlosen Angebot.",
    lead: "Wir reinigen Fenster und andere Glasflächen an Wohnhäusern und Geschäftsgebäuden.",
    explanation: [
      "Dazu gehören Fenster, Glasfassaden und weitere Glasflächen, deren Zugang sich vor dem Termin klären lässt. Ob vom Boden, mit einer Leiter oder mit einem anderen abgestimmten Zugang gearbeitet wird, hängt von Höhe und Lage ab.",
      "Für das Angebot brauchen wir die Art des Gebäudes, die ungefähre Zahl der Flächen und die Etage. Einen Festpreis veröffentlichen wir nicht, weil der Aufwand von Objekt zu Objekt verschieden ist.",
    ],
    benefits: [
      {
        title: "Glas und Fenster in einem Auftrag",
        text: "Beides gehört zu dieser Leistung, wenn Sie es so beauftragen. Was nicht dazugehört, bleibt draußen.",
      },
      {
        title: "Zugang vorab geklärt",
        text: "Sie erfahren vor dem Termin, wie die Flächen erreicht werden sollen.",
      },
      {
        title: "Angebot ohne Verpflichtung",
        text: "Telefon, WhatsApp oder das Formular reichen für die erste Anfrage.",
      },
    ],
    local:
      "Der Betrieb sitzt in Hagen. Glas- und Fensterreinigung stimmen wir auch für Dortmund, Iserlohn, Schwerte und die nähere Umgebung ab. Orte bis 70 km nur, wenn wir den Auftrag ausdrücklich annehmen.",
    related: ["gebaeudereinigung", "treppenhausreinigung"],
  },
  grundreinigung: {
    metaTitle: "Grundreinigung in Hagen",
    metaDescription:
      "Grundreinigung für Wohnungen und Gewerberäume in Hagen, wenn die laufende Pflege nicht mehr ausreicht. Umfang im kostenlosen Angebot.",
    lead: "Eine Grundreinigung ist die gründliche Reinigung, wenn der normale Unterhalt nicht mehr genügt.",
    explanation: [
      "Typisch ist das nach längerem Gebrauch, vor einem Mieterwechsel oder wenn ein Raum einmal vollständig aufgearbeitet werden soll. Welche Böden, Sanitärbereiche oder Einbauten dazukommen, legen wir in der Anfrage fest.",
      "Die Grundreinigung ist kein Ersatz für einen festen Turnus. Wenn Sie danach regelmäßig gepflegte Räume wollen, ist die Unterhaltsreinigung die passende Folgeleistung.",
    ],
    benefits: [
      {
        title: "Einmaliger, klarer Umfang",
        text: "Sie beschreiben den Zustand und die Räume. Wir bestätigen, was an diesem Termin gemacht wird.",
      },
      {
        title: "Für Wohnung und Gewerbe",
        text: "Die Leistung gibt es für Privathaushalte und für gewerbliche Räume.",
      },
      {
        title: "Anschluss möglich",
        text: "Danach kann ein separater Unterhalt vereinbart werden. Er ist nicht automatisch enthalten.",
      },
    ],
    local:
      "Anfragen aus Hagen nehmen wir am Sitz in der Hochstraße entgegen. Grundreinigung in Dortmund, Iserlohn, Schwerte und der Umgebung läuft über dasselbe Angebot, abgestimmt von Hagen aus.",
    related: ["unterhaltsreinigung", "bueroreinigung"],
  },
  bueroreinigung: {
    metaTitle: "Büroreinigung in Hagen",
    metaDescription:
      "Büroreinigung in Hagen und Umgebung für Arbeitsplätze, Böden und Sanitärbereiche, soweit sie zum Auftrag gehören. Termin im kostenlosen Angebot.",
    lead: "Wir reinigen Büroräume für Betriebe, die ihre Arbeitsplätze nicht selbst pflegen wollen.",
    explanation: [
      "Zum üblichen Rahmen gehören Böden, freie Flächen und Sanitärräume, wenn Sie sie in die Anfrage aufnehmen. Akten, Bildschirme und persönliche Gegenstände bleiben liegen, sofern nichts anderes verabredet ist.",
      "Termine liegen in den veröffentlichten Zeiten, Montag bis Samstag von 08:00 bis 18:00 Uhr. Ein anderer Zeitpunkt gilt nur, wenn er im Angebot ausdrücklich steht.",
    ],
    benefits: [
      {
        title: "Arbeitsplätze bleiben nutzbar",
        text: "Wir reinigen die vereinbarten Flächen und räumen keine Schreibtische um.",
      },
      {
        title: "Einmalig oder wiederkehrend",
        text: "Ein einzelner Termin und ein fester Rhythmus sind zwei verschiedene Aufträge.",
      },
      {
        title: "Gewerbe ohne Zusatzversprechen",
        text: "Es gibt keine veröffentlichte Zertifizierung. Die Absprache im Angebot ist die Grundlage.",
      },
    ],
    local:
      "Büros in Hagen, Dortmund, Iserlohn und Schwerte fragen Sie mit Adresse und ungefährer Fläche an. Einen zweiten Firmenstandort gibt es in diesen Städten nicht.",
    related: ["unterhaltsreinigung", "gebaeudereinigung"],
  },
  unterhaltsreinigung: {
    metaTitle: "Unterhaltsreinigung in Hagen",
    metaDescription:
      "Regelmäßige Unterhaltsreinigung für Räume in Hagen und Umgebung. Der Rhythmus wird im Angebot festgelegt, nicht pauschal auf der Website.",
    lead: "Unterhaltsreinigung hält Räume in dem Zustand, den Sie für den Alltag brauchen.",
    explanation: [
      "Der Rhythmus ist Teil der Absprache: wöchentlich, alle zwei Wochen oder in einem anderen Abstand. Auf der Website steht kein Standardintervall, weil Gebäude und Nutzung verschieden sind.",
      "Wenn ein Raum einmal gründlich zurückgesetzt werden soll, ist das eine Grundreinigung und kein normaler Unterhaltstermin.",
    ],
    benefits: [
      {
        title: "Fester, vereinbarter Turnus",
        text: "Sie wissen vorab, wie oft jemand kommt. Änderungen laufen über eine neue Absprache.",
      },
      {
        title: "Haushalt und Betrieb",
        text: "Die Leistung passt zu Wohnräumen und zu gewerblich genutzten Räumen.",
      },
      {
        title: "Überschaubarer Umfang",
        text: "Jede Runde umfasst die Flächen, die im Angebot genannt sind.",
      },
    ],
    local:
      "Regelmäßige Termine starten wir von Hagen aus. Unterhalt in Dortmund, Iserlohn, Schwerte und der Umgebung ist möglich, wenn der Weg zum Objekt zum Auftrag passt.",
    related: ["grundreinigung", "bueroreinigung"],
  },
  treppenhausreinigung: {
    metaTitle: "Treppenhausreinigung in Hagen",
    metaDescription:
      "Treppenhausreinigung für Stufen, Podeste und Geländer in Hagen und Umgebung. Stockwerke und Turnus stehen im kostenlosen Angebot.",
    lead: "Wir reinigen Treppenhäuser in Wohnhäusern und anderen Gebäuden mit gemeinsamer Erschließung.",
    explanation: [
      "Stufen, Podeste und Geländer gehören dazu, wenn sie im Auftrag genannt sind. Eingangstür, Klingelanlage oder Kellerflur nur, wenn Sie das dazuschreiben.",
      "Für das Angebot zählen die Stockwerke, der Bodenbelag und ob die Reinigung einmalig oder im Turnus stattfinden soll.",
    ],
    benefits: [
      {
        title: "Gemeinsame Flächen",
        text: "Die Leistung zielt auf das Treppenhaus, nicht auf die Wohnungen dahinter.",
      },
      {
        title: "Für Hausverwaltungen und Eigentümer",
        text: "Anfragen dürfen von Privatpersonen und von gewerblichen Auftraggebern kommen.",
      },
      {
        title: "Zugang muss klar sein",
        text: "Wie wir ins Haus kommen, klären wir vor dem ersten Termin.",
      },
    ],
    local:
      "Treppenhäuser in Hagen sind der naheliegende Ausgangspunkt, weil der Sitz hier ist. Dieselbe Leistung fragen Sie für Dortmund, Iserlohn, Schwerte und die Umgebung mit der Objektadresse an.",
    related: ["gebaeudereinigung", "unterhaltsreinigung"],
  },
  gebaeudereinigung: {
    metaTitle: "Gebäudereinigung in Hagen",
    metaDescription:
      "Gebäudereinigung für private und gewerbliche Gebäude in Hagen. Dortmund, Iserlohn und Schwerte gehören zum Einsatzgebiet, abgestimmt vom Sitz in Hagen.",
    lead: "Gebäudereinigung fasst die Arbeiten an einem Gebäude zusammen, wenn mehrere Bereiche zusammen beauftragt werden.",
    explanation: [
      "Das kann Fenster, Böden, Sanitär und Treppenhaus in einem Auftrag sein. Es ist nicht automatisch jede Einzelleistung enthalten. Die Liste im Angebot entscheidet.",
      "Privathaushalte, Büros, Geschäfte und andere Gewerbekunden können anfragen. Einen veröffentlichten Branchenschlüssel oder eine Zertifizierung gibt es auf dieser Website nicht.",
    ],
    benefits: [
      {
        title: "Ein Ansprechpartner für das Gebäude",
        text: "Sie müssen nicht für jede Fläche eine eigene Firma suchen, wenn der Umfang zusammenpasst.",
      },
      {
        title: "Privat und gewerblich",
        text: "Beide Auftraggeberarten sind willkommen. Der Kundentyp steht im Formular.",
      },
      {
        title: "Einzelne Leistungen bleiben wählbar",
        text: "Fenster, Büro, Treppe oder Unterhalt können Sie auch getrennt buchen.",
      },
    ],
    local:
      "Gebäudereinigung in Hagen läuft über den Sitz in der Hochstraße 12. Für Dortmund, Iserlohn und Schwerte gibt es keinen zweiten Standort. Der Auftrag wird von Hagen aus abgestimmt.",
    related: ["glas-und-fensterreinigung", "treppenhausreinigung"],
  },
  winterdienst: {
    metaTitle: "Winterdienst im Einsatzgebiet",
    metaDescription:
      "Winterdienst im vereinbarten Einsatzgebiet rund um Hagen. Wege und Zeiten stehen im Angebot. Kein veröffentlichtes 24-Stunden-Versprechen.",
    lead: "Winterdienst räumt und streut die Flächen, die wir vor der Saison oder vor dem Einsatz festgelegt haben.",
    explanation: [
      "Welche Wege, Eingänge oder Hofflächen dazugehören, steht im Angebot. Ein Foto auf dieser Website zeigt ein Beispiel für Schneeräumung und ist kein dokumentierter Auftrag von GlanzProServices.",
      "Es gibt keine veröffentlichte Bereitschaft rund um die Uhr. Einsätze liegen im vereinbarten Rahmen und innerhalb der Möglichkeiten bei Schnee und Eis.",
    ],
    benefits: [
      {
        title: "Flächen vorab benannt",
        text: "Geräumt wird, was beauftragt ist, nicht das ganze Grundstück auf Verdacht.",
      },
      {
        title: "Gebiet statt Pauschale",
        text: "Ob ein Ort zum Winterdienst passt, klären wir mit der Adresse.",
      },
      {
        title: "Kein automatischer Ganzjahresvertrag",
        text: "Winterdienst und die Reinigung im übrigen Jahr sind getrennte Absprachen.",
      },
    ],
    local:
      "Ausgangspunkt ist Hagen. Winterdienst in Dortmund, Iserlohn, Schwerte und der Umgebung bieten wir an, wenn der Ort und die Flächen zum Auftrag passen. Bis 70 km nur auf Anfrage.",
    related: ["dachrinnenreinigung", "gebaeudereinigung"],
  },
  dachrinnenreinigung: {
    metaTitle: "Dachrinnenreinigung in Hagen",
    metaDescription:
      "Dachrinnenreinigung in Hagen und Umgebung. Höhe, Zugang und Umfang werden vor dem Termin besprochen. Kostenloses Angebot bei GlanzProServices.",
    lead: "Wir reinigen Dachrinnen, deren Lage und Höhe sich vor dem Einsatz sicher erreichen lassen.",
    explanation: [
      "Laub und anderer Eintrag werden entfernt, soweit die Rinne zugänglich ist. Fallrohre gehören nur dazu, wenn das im Angebot steht.",
      "Das Beispielbild zeigt Regen an einer Rinne und keinen ausgeführten Auftrag. Wie der Zugang beim konkreten Haus aussieht, klären wir vorher. Eine Höhenzertifizierung veröffentlichen wir nicht.",
    ],
    benefits: [
      {
        title: "Zugang ist Bedingung",
        text: "Ohne geklärten sicheren Zugang findet der Termin nicht statt.",
      },
      {
        title: "Wohnhaus und Gewerbe",
        text: "Beide können anfragen. Die Bauart entscheidet über den Aufwand.",
      },
      {
        title: "Getrennt von der Fassadenreinigung",
        text: "Die Rinne ist eine eigene Leistung. Glasflächen buchen Sie dazu, wenn Sie sie brauchen.",
      },
    ],
    local:
      "Dachrinnen in Hagen, Dortmund, Iserlohn und Schwerte fragen Sie mit Adresse und ungefährer Höhe an. Der Sitz bleibt Hagen.",
    related: ["glas-und-fensterreinigung", "winterdienst"],
  },
  solarreinigung: {
    metaTitle: "Solarreinigung in Hagen",
    metaDescription:
      "Reinigung von Solarmodulen in Hagen und Umgebung. Zugang und Umfang im kostenlosen Angebot. Keine Ertragsversprechen auf der Website.",
    lead: "Wir reinigen Solarmodule, die sich mit einem vorher abgestimmten Zugang erreichen lassen.",
    explanation: [
      "Ob die Anlage auf einem Dach oder an einer anderen Fläche sitzt, und wie viele Module es sind, gehört in die Anfrage. Wir veröffentlichen keine Prozentzahl zum Mehrertrag nach der Reinigung.",
      "Montage oder Reparatur der Anlage ist nicht Teil der Solarreinigung. Dafür gibt es bei kleinen Arbeiten eine eigene Leistung, die getrennt beauftragt wird.",
    ],
    benefits: [
      {
        title: "Nur die Reinigung",
        text: "Die Module werden gereinigt. An der Elektrik wird dabei nichts verändert.",
      },
      {
        title: "Umfang nach Modulzahl",
        text: "Das Angebot richtet sich nach Lage und Größe, nicht nach einem Listenpreis.",
      },
      {
        title: "Beispielbild bleibt Beispiel",
        text: "Das Foto der Module ist ein lizenziertes Beispiel und kein Kundenprojekt.",
      },
    ],
    local:
      "Solarreinigung fragen Sie für Hagen und das übrige Einsatzgebiet an. Dortmund, Iserlohn und Schwerte sind eingeschlossen, wenn der Zugang zum Objekt passt.",
    related: ["dachrinnenreinigung", "glas-und-fensterreinigung"],
  },
  "reparaturen-und-montage": {
    metaTitle: "Kleine Reparaturen und Montage",
    metaDescription:
      "Kleine Reparatur- und Montagearbeiten in Hagen und Umgebung. Nur Arbeiten, die vorab als kleiner Auftrag bestätigt werden.",
    lead: "Diese Leistung ist für kleinere Reparaturen und Montagen gedacht, nicht für einen kompletten Umbau.",
    explanation: [
      "Ob eine Arbeit noch „klein“ ist, entscheiden wir anhand Ihrer Beschreibung, bevor jemand ausrückt. Passt sie nicht, sagen wir das im Angebot und führen sie nicht nebenbei aus.",
      "Es handelt sich nicht um einen ausgewiesenen Meisterbetrieb und nicht um eine veröffentlichte Handwerkseintragung. Beauftragt wird nur, was beide Seiten vorher benennen.",
    ],
    benefits: [
      {
        title: "Beschreibung vor dem Termin",
        text: "Sie schreiben, was montiert oder repariert werden soll. Daraus wird der Auftrag.",
      },
      {
        title: "Getrennt von der Reinigung",
        text: "Die Montage kann für sich stehen oder zu einem anderen Termin dazukommen.",
      },
      {
        title: "Kein stiller Großauftrag",
        text: "Was über den kleinen Rahmen hinausgeht, wird nicht einfach mit erledigt.",
      },
    ],
    local:
      "Kleine Arbeiten nehmen wir von Hagen aus an, auch in Dortmund, Iserlohn, Schwerte und der Umgebung, wenn der Aufwand zum Weg passt.",
    related: ["kleine-umzuege", "gebaeudereinigung"],
  },
  "kleine-umzuege": {
    metaTitle: "Kleine Umzüge in Hagen",
    metaDescription:
      "Unterstützung bei kleinen Umzügen in Hagen und Umgebung. Kein Fuhrpark-Versprechen. Umfang und Adressen stehen im kostenlosen Angebot.",
    lead: "Wir unterstützen bei kleinen Umzügen, wenn Tragen, Sichern und der kurze Weg den Rahmen bilden.",
    explanation: [
      "Zwei Adressen, die Menge und ob Kartons schon gepackt sind, gehören in die Anfrage. Einen eigenen Fuhrpark oder eine bestimmte Fahrzeuggröße veröffentlichen wir nicht.",
      "Die Reinigung der alten Wohnung ist nicht enthalten. Dafür können Sie getrennt eine Grundreinigung anfragen.",
    ],
    benefits: [
      {
        title: "Kleiner Rahmen",
        text: "Die Leistung heißt bewusst „kleine Umzüge“. Große Haushaltsauflösungen sind ein anderer Auftrag.",
      },
      {
        title: "Adressen vorab",
        text: "Start und Ziel müssen klar sein, auch wenn eines außerhalb Hagens liegt.",
      },
      {
        title: "Reinigung extra",
        text: "Wer die leere Wohnung gereinigt haben will, bucht das zusätzlich.",
      },
    ],
    local:
      "Kleine Umzüge mit Bezug zu Hagen, Dortmund, Iserlohn, Schwerte und der Umgebung fragen Sie mit beiden Adressen an. Liegt ein Ort weiter weg, gilt die Grenze von 70 km nur auf Anfrage.",
    related: ["grundreinigung", "reparaturen-und-montage"],
  },
};
