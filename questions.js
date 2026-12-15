const QUESTIONS = [
  {
    "domain": "strategie_ziele",
    "question": "Welche Formulierung ist ein vollständig SMARTes Ziel für einen Onlineshop?",
    "options": {
      "A": "Wir wollen im kommenden Jahr deutlich wachsen und dabei alle Kundengruppen besser erreichen.",
      "B": "Der Umsatz soll möglichst bald und so stark wie machbar steigen, damit wir führend werden.",
      "C": "Der Onlineumsatz steigt im Geschäftsjahr 2027 gegenüber 2026 um 12 Prozent auf 4,2 Mio. Euro.",
      "D": "Die Kundenzufriedenheit soll in den nächsten Jahren spürbar verbessert und gepflegt werden."
    },
    "answer": "C",
    "explanation": "Die Formulierung nennt Messgröße, Zielwert, Bezugsjahr und Ausmaß und ist damit spezifisch, messbar und terminiert. Die anderen Sätze bleiben vage und enthalten weder Zahlen noch einen festen Zeitpunkt.",
    "id": 1
  },
  {
    "domain": "strategie_ziele",
    "question": "Ein Shop will den Marktanteil durch aggressive Preissenkungen steigern und gleichzeitig die Umsatzrendite erhöhen. Welche Zielbeziehung liegt vor?",
    "options": {
      "A": "Indifferente Ziele, weil Marktanteil und Rendite voneinander unabhängig sind.",
      "B": "Komplementäre Ziele, weil beide Ziele durch dieselbe Maßnahme zugleich steigen.",
      "C": "Identische Ziele, weil Marktanteil und Umsatzrendite dieselbe Kennzahl beschreiben.",
      "D": "Konkurrierende Ziele, weil niedrigere Preise die Marge je Verkauf schmälern."
    },
    "answer": "D",
    "explanation": "Niedrigere Preise können den Absatz erhöhen, drücken aber den Gewinn je Stück. Damit behindert die Erfüllung des einen Ziels das andere, es entsteht ein Zielkonflikt.",
    "id": 2
  },
  {
    "domain": "strategie_ziele",
    "question": "Welches Beispiel beschreibt komplementäre Zielbeziehungen?",
    "options": {
      "A": "Niedrigere Verkaufspreise steigern den Absatz, senken aber die Gewinnspanne je verkauftem Artikel.",
      "B": "Eine neue Kampagne verändert weder Personalkosten noch Lagerbestände und bleibt ohne Folgen.",
      "C": "Hohe Lagerbestände sichern die Lieferfähigkeit, binden aber zusätzlich erhebliches Kapital im Lager.",
      "D": "Höhere Kundenzufriedenheit führt zu mehr Wiederkäufen und steigert dadurch zugleich den Umsatz."
    },
    "answer": "D",
    "explanation": "Komplementär heißt, dass die Erfüllung des einen Ziels die Erfüllung des anderen fördert. Die anderen Beispiele zeigen Zielkonflikte oder Indifferenz.",
    "id": 3
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Aussage ist ein operatives Ziel?",
    "options": {
      "A": "Das Unternehmen will langfristig der bevorzugte Anbieter nachhaltiger Mode in Europa werden.",
      "B": "Die Retourenquote im Segment Schuhe sinkt im dritten Quartal auf unter 18 Prozent.",
      "C": "Wir verstehen uns als faire Partnerin für Kundschaft, Lieferanten und Beschäftigte gleichermaßen.",
      "D": "Bis 2032 soll der Auslandsanteil am Umsatz auf ein Drittel des Gesamtumsatzes steigen."
    },
    "answer": "B",
    "explanation": "Operative Ziele sind kurzfristig, konkret und einer Abteilung zugeordnet. Der Wunsch, bevorzugter Anbieter zu werden, ist eine Vision, die faire Partnerschaft ein Leitbild und der Auslandsanteil bis 2032 ein strategisches Ziel.",
    "id": 4
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Aussage beschreibt eine interne Stärke im Sinne der SWOT-Analyse?",
    "options": {
      "A": "Ein finanzstarker Wettbewerber drängt mit hohem Werbebudget in den Markt der Kategorie.",
      "B": "Die Nachfrage nach aufbereiteten Elektrogeräten wächst seit Jahren zweistellig pro Jahr.",
      "C": "Ein eigenes Logistikzentrum ermöglicht die Lieferung am selben Tag in drei Großstädten.",
      "D": "Neue gesetzliche Vorgaben zur Produktkennzeichnung erhöhen künftig den Verwaltungsaufwand im Shop."
    },
    "answer": "C",
    "explanation": "Stärken und Schwächen betreffen das Unternehmen selbst. Wettbewerber, Marktwachstum und neue Gesetze gehören als Risiken oder Chancen zur Umweltanalyse.",
    "id": 5
  },
  {
    "domain": "strategie_ziele",
    "question": "Ein Shop mit hoher Markenbekanntheit erkennt wachsende Nachfrage im Ausland. Welche SWOT-Normstrategie passt?",
    "options": {
      "A": "Die ST-Strategie: Stärken einsetzen, um bestehende Risiken im Markt abzuwehren.",
      "B": "Die SO-Strategie: eigene Stärken einsetzen, um die erkannte Chance zu nutzen.",
      "C": "Die WO-Strategie: eigene Schwächen abbauen, um Chancen künftig überhaupt nutzen zu können.",
      "D": "Die WT-Strategie: Schwächen minimieren und Risiken konsequent aus dem Weg gehen."
    },
    "answer": "B",
    "explanation": "Hier treffen eine Stärke und eine Chance zusammen. Das ist der Ausgangspunkt der SO-Strategie, bei der man offensiv wächst. Die anderen Kombinationen setzen auf Schwächen oder Risiken.",
    "id": 6
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Kennzahl gehört zur Prozessperspektive der Balanced Scorecard?",
    "options": {
      "A": "Anzahl der Weiterbildungstage je Beschäftigtem und Jahr in allen Abteilungen des Hauses.",
      "B": "Net Promoter Score aus der Befragung aller Kundinnen und Kunden des vergangenen Quartals.",
      "C": "Durchschnittliche Zeit vom Bestelleingang bis zur Übergabe an den Versanddienstleister.",
      "D": "Eigenkapitalrentabilität des Unternehmens im abgelaufenen Geschäftsjahr nach Steuern und Abgaben."
    },
    "answer": "C",
    "explanation": "Die Prozessperspektive misst interne Abläufe, etwa Durchlaufzeiten. Der NPS gehört zur Kundenperspektive, die Rentabilität zur Finanzperspektive und die Weiterbildung zur Lern- und Entwicklungsperspektive.",
    "id": 7
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Aussage zur Balanced Scorecard ist falsch?",
    "options": {
      "A": "Sie übersetzt die Strategie in Ziele, Kennzahlen, Vorgaben und konkrete Maßnahmen.",
      "B": "Sie verknüpft finanzielle mit nicht finanziellen Perspektiven der Unternehmensführung.",
      "C": "Sie betrachtet unter anderem die Kunden- und die Prozessperspektive des Unternehmens.",
      "D": "Sie beschränkt sich vollständig auf finanzielle Kennzahlen aus dem Rechnungswesen."
    },
    "answer": "D",
    "explanation": "Die Balanced Scorecard ergänzt Finanzkennzahlen gerade um Kunden, Prozesse sowie Lernen und Entwicklung. Die Behauptung, sie sei rein finanziell, ist daher falsch.",
    "id": 8
  },
  {
    "domain": "strategie_ziele",
    "question": "Ein Laufschuh-Shop führt eine eigene Textilkollektion für seine Bestandskundschaft ein. Welche Ansoff-Strategie liegt vor?",
    "options": {
      "A": "Diversifikation, weil sowohl Produkt als auch Zielmarkt für das Unternehmen neu sind.",
      "B": "Marktdurchdringung, weil mit unveränderten Produkten mehr Umsatz im Markt erzielt wird.",
      "C": "Marktentwicklung, weil die vorhandenen Produkte in einem neuen Markt angeboten werden.",
      "D": "Produktentwicklung, weil neue Produkte in einem bestehenden Markt angeboten werden."
    },
    "answer": "D",
    "explanation": "Neue Produkte für bestehende Kunden und den bekannten Markt sind per Definition Produktentwicklung. Neue Märkte kommen hier nicht hinzu.",
    "id": 9
  },
  {
    "domain": "strategie_ziele",
    "question": "Ein deutscher Onlinehändler beliefert mit unverändertem Sortiment künftig auch Österreich und die Schweiz. Welche Ansoff-Strategie ist das?",
    "options": {
      "A": "Produktentwicklung, denn bestehende Märkte werden mit neuen Produkten beliefert.",
      "B": "Diversifikation, denn Produkte und Märkte gelten dabei gleichermaßen als neu.",
      "C": "Marktentwicklung, denn bestehende Produkte werden in neuen Märkten angeboten.",
      "D": "Marktdurchdringung, denn der Absatz wird im bisherigen Markt schlicht erhöht."
    },
    "answer": "C",
    "explanation": "Das Sortiment bleibt gleich, nur die Zielmärkte kommen neu hinzu. Das kennzeichnet die Marktentwicklung.",
    "id": 10
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Strategie der Ansoff-Matrix gilt als die riskanteste?",
    "options": {
      "A": "Produktentwicklung, weil sie auf der vorhandenen Stammkundschaft des Unternehmens aufbaut.",
      "B": "Diversifikation, weil Produkt und Markt für das Unternehmen gleichzeitig neu sind.",
      "C": "Marktentwicklung, weil dabei Produkte und Know-how aus dem Bestand genutzt werden.",
      "D": "Marktdurchdringung, weil mit bekannten Produkten im vertrauten Markt gearbeitet wird."
    },
    "answer": "B",
    "explanation": "Bei der Diversifikation fehlt Erfahrung sowohl mit dem Produkt als auch mit dem Markt. Die übrigen Strategien nutzen jeweils etwas Bekanntes.",
    "id": 11
  },
  {
    "domain": "strategie_ziele",
    "question": "Eine Produktlinie wächst in einem Markt mit 18 Prozent Wachstum, ihr relativer Marktanteil liegt bei 0,3. Welche Kategorie der BCG-Matrix ist das?",
    "options": {
      "A": "Cash Cow, denn niedriges Marktwachstum trifft auf einen hohen relativen Marktanteil.",
      "B": "Question Mark, denn hohes Marktwachstum trifft auf einen niedrigen relativen Marktanteil.",
      "C": "Star, denn hohes Marktwachstum trifft auf einen hohen relativen Marktanteil im Markt.",
      "D": "Poor Dog, denn niedriges Marktwachstum trifft auf einen niedrigen relativen Marktanteil."
    },
    "answer": "B",
    "explanation": "Ein relativer Marktanteil unter 1 bedeutet, dass ein Wettbewerber größer ist. Zusammen mit dem hohen Marktwachstum ergibt das ein Fragezeichen.",
    "id": 12
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Empfehlung gibt das BCG-Portfolio für Cash Cows?",
    "options": {
      "A": "Das Programm streichen, weil Cash Cows kaum noch Gewinn erzeugen.",
      "B": "Mit hohem Kapital den Marktanteil weiter ausbauen und absichern.",
      "C": "Rasch aus dem Markt ausscheiden, weil das Wachstum zu gering ist.",
      "D": "Gewinne abschöpfen und in Question Marks und Stars investieren."
    },
    "answer": "D",
    "explanation": "Cash Cows haben viel Marktanteil bei geringem Wachstum und erzeugen Überschüsse. Diese finanzieren Geschäftsfelder mit Wachstumspotenzial. Ein Ausstieg wäre eher bei Poor Dogs zu prüfen.",
    "id": 13
  },
  {
    "domain": "strategie_ziele",
    "question": "Der eigene Umsatz im Segment beträgt 6 Mio. Euro, der größte Wettbewerber erzielt 8 Mio. Euro. Wie hoch ist der relative Marktanteil?",
    "options": {
      "A": "1,33",
      "B": "0,60",
      "C": "0,75",
      "D": "0,43"
    },
    "answer": "C",
    "explanation": "Der relative Marktanteil ist der eigene Umsatz geteilt durch den des stärksten Wettbewerbers: 6 geteilt durch 8 ergibt 0,75. Der Kehrwert 1,33 oder der Anteil an der Summe von 0,43 sind keine relativen Marktanteile.",
    "id": 14
  },
  {
    "domain": "strategie_ziele",
    "question": "Ein Händler setzt auf niedrigste Einstandspreise, schlanke Prozesse und Mengenrabatte, um der günstigste Anbieter zu sein. Welche Wettbewerbsstrategie nach Porter ist das?",
    "options": {
      "A": "Konzentration auf eine eng umrissene Nische.",
      "B": "Differenzierung über besondere Qualität und Marke.",
      "C": "Qualitätsführerschaft mit Premiumpreisen im Markt.",
      "D": "Kostenführerschaft im gesamten Markt."
    },
    "answer": "D",
    "explanation": "Wer über niedrigste Kosten den niedrigsten Preis im Gesamtmarkt anbietet, verfolgt Kostenführerschaft. Differenzierung und Nischenstrategie setzen auf andere Vorteile.",
    "id": 15
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Kraft gehört nicht zu den fünf Wettbewerbskräften nach Porter?",
    "options": {
      "A": "Bedrohung durch Ersatzprodukte für das eigene Angebot",
      "B": "Bedrohung durch neue Konkurrenten im Markt",
      "C": "Verhandlungsmacht der Lieferanten gegenüber dem Händler",
      "D": "Fördermaßnahmen der staatlichen Wirtschaftspolitik"
    },
    "answer": "D",
    "explanation": "Porters Modell umfasst Rivalität, neue Anbieter, Ersatzprodukte sowie die Verhandlungsmacht von Lieferanten und Kunden. Staatliche Förderung zählt zu Umweltfaktoren wie in der PESTEL-Analyse.",
    "id": 16
  },
  {
    "domain": "strategie_ziele",
    "question": "Preissuchmaschinen zeigen Kunden in Sekunden alle Preise, ein Wechsel kostet nichts. Welche Kraft nach Porter wird dadurch gestärkt?",
    "options": {
      "A": "Die Verhandlungsmacht der Lieferanten.",
      "B": "Die Verhandlungsmacht der Kunden.",
      "C": "Die Eintrittsbarrieren für neue Anbieter.",
      "D": "Die Bedrohung durch Substitutionsprodukte."
    },
    "answer": "B",
    "explanation": "Hohe Preistransparenz und fehlende Wechselkosten geben Kundinnen und Kunden Macht über den Preis. Lieferanten, Substitute und Eintrittsbarrieren sind davon nicht unmittelbar betroffen.",
    "id": 17
  },
  {
    "domain": "strategie_ziele",
    "question": "In der PESTEL-Analyse wird die Entwicklung von Inflationsrate und Kaufkraft welchem Faktor zugeordnet?",
    "options": {
      "A": "Dem soziokulturellen Faktor.",
      "B": "Dem ökonomischen Faktor.",
      "C": "Dem politischen Faktor.",
      "D": "Dem ökologischen Faktor."
    },
    "answer": "B",
    "explanation": "Inflation und Kaufkraft sind gesamtwirtschaftliche Größen. Sie gehören zur ökonomischen Dimension des Umfelds.",
    "id": 18
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Aktivität zählt in Porters Wertkette zu den unterstützenden Aktivitäten?",
    "options": {
      "A": "Ausgangslogistik",
      "B": "Marketing und Vertrieb",
      "C": "Leistungserstellung",
      "D": "Personalwirtschaft"
    },
    "answer": "D",
    "explanation": "Zu den unterstützenden Aktivitäten zählen Infrastruktur, Personalwirtschaft, Technologieentwicklung und Beschaffung. Logistik und Kundendienst sind primäre Aktivitäten.",
    "id": 19
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Aussage zu OKR trifft zu?",
    "options": {
      "A": "Objectives bestehen aus Zahlenwerten und werden nicht qualitativ beschrieben.",
      "B": "OKR werden jährlich von der Geschäftsführung festgelegt und danach nicht mehr angepasst.",
      "C": "Key Results sind eine Aufgabenliste, die ohne messbare Zielwerte auskommt.",
      "D": "Ein Objective ist qualitativ und ehrgeizig, die Key Results machen es messbar."
    },
    "answer": "D",
    "explanation": "OKR verbinden ein inspirierendes Ziel mit meist drei bis fünf messbaren Ergebnissen. Dadurch bleibt die Zielerreichung überprüfbar.",
    "id": 20
  },
  {
    "domain": "strategie_ziele",
    "question": "Ziel: 4.800 Neukunden. Erreicht wurden 3.936. Wie hoch ist der Zielerreichungsgrad?",
    "options": {
      "A": "82 Prozent",
      "B": "18 Prozent",
      "C": "118 Prozent",
      "D": "78 Prozent"
    },
    "answer": "A",
    "explanation": "Zielerreichungsgrad = Istwert geteilt durch Sollwert: 3.936 geteilt durch 4.800 ergibt 0,82. Die Abweichung von 18 Prozent ist nur die Lücke, nicht der Grad.",
    "id": 21
  },
  {
    "domain": "strategie_ziele",
    "question": "Ein Händler erzielt 2,5 Mio. Euro Umsatz und 175.000 Euro Gewinn. Wie hoch ist die Umsatzrendite?",
    "options": {
      "A": "14,3 Prozent",
      "B": "7,0 Prozent",
      "C": "17,5 Prozent",
      "D": "0,7 Prozent"
    },
    "answer": "B",
    "explanation": "Umsatzrendite = Gewinn geteilt durch Umsatz mal 100: 175.000 geteilt durch 2.500.000 ergibt 7 Prozent. Der Wert 14,3 entsteht durch umgekehrtes Teilen.",
    "id": 22
  },
  {
    "domain": "strategie_ziele",
    "question": "Der Umsatz stieg von 3,2 Mio. Euro (2025) auf 3,84 Mio. Euro (2026). Wie hoch ist die Wachstumsrate?",
    "options": {
      "A": "20,0 Prozent",
      "B": "16,7 Prozent",
      "C": "25,0 Prozent",
      "D": "12,0 Prozent"
    },
    "answer": "A",
    "explanation": "Wachstum = Zuwachs geteilt durch Basisjahr: 0,64 geteilt durch 3,2 ergibt 20 Prozent. Wer durch den neuen Wert teilt, erhält fälschlich 16,7 Prozent.",
    "id": 23
  },
  {
    "domain": "strategie_ziele",
    "question": "Welcher Schritt folgt im strategischen Planungsprozess unmittelbar auf die Strategiewahl?",
    "options": {
      "A": "Die Situationsanalyse von Markt, Wettbewerb und Unternehmen.",
      "B": "Die Umsetzung durch Maßnahmen-, Budget- und Terminplanung.",
      "C": "Die Ergebniskontrolle, noch bevor erste Maßnahmen begonnen haben.",
      "D": "Die erstmalige Festlegung der Vision und der Werte des Hauses."
    },
    "answer": "B",
    "explanation": "Nach Analyse, Zielsetzung und Strategiewahl wird die Strategie in Maßnahmen und Budgets übersetzt. Die Kontrolle folgt erst, wenn umgesetzt wurde.",
    "id": 24
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche der folgenden Entscheidungen ist strategisch?",
    "options": {
      "A": "Wie hoch der Aktionspreis für drei einzelne Artikel in der nächsten Woche ausfällt.",
      "B": "Welche Mitarbeiterin am Dienstag die eingehenden Retouren im Lager bearbeitet.",
      "C": "Ob das Unternehmen künftig ein eigenes Marktplatzgeschäft für Drittanbieter aufbaut.",
      "D": "Welcher Paketdienst die heutige Sendung an einen Kunden in Köln übernimmt."
    },
    "answer": "C",
    "explanation": "Strategische Entscheidungen sind langfristig und grundsätzlich und prägen das Geschäftsmodell. Die anderen Fälle sind alltägliche operative Entscheidungen.",
    "id": 25
  },
  {
    "domain": "strategie_ziele",
    "question": "Welches Merkmal kennzeichnet eine Kernkompetenz?",
    "options": {
      "A": "Sie wird bei externen Dienstleistern zugekauft und im Haus nicht entwickelt.",
      "B": "Sie stiftet Kundennutzen und ist für Wettbewerber nur schwer nachzuahmen.",
      "C": "Sie ist bei den Anbietern der Branche gleichermaßen ausgeprägt.",
      "D": "Sie lässt sich in einem einzigen Produkt des Sortiments einsetzen."
    },
    "answer": "B",
    "explanation": "Kernkompetenzen sind wertvoll für Kunden, selten, schwer kopierbar und vielseitig einsetzbar. Was alle Anbieter können, verschafft keinen Wettbewerbsvorteil.",
    "id": 26
  },
  {
    "domain": "strategie_ziele",
    "question": "Eigenfertigung kostet 24.000 Euro Fixkosten pro Jahr plus 3 Euro je Stück, der Fremdbezug 5 Euro je Stück. Ab welcher Menge lohnt sich die Eigenfertigung?",
    "options": {
      "A": "Ab mehr als 12.000 Stück pro Jahr",
      "B": "Ab mehr als 4.800 Stück pro Jahr",
      "C": "Ab mehr als 8.000 Stück pro Jahr",
      "D": "Ab mehr als 3.000 Stück pro Jahr"
    },
    "answer": "A",
    "explanation": "Die kritische Menge ergibt sich aus Fixkosten geteilt durch die Differenz der variablen Kosten: 24.000 geteilt durch 2 ergibt 12.000 Stück. Darüber ist die Eigenfertigung günstiger.",
    "id": 27
  },
  {
    "domain": "strategie_ziele",
    "question": "Was besagt der Erfahrungskurveneffekt?",
    "options": {
      "A": "Die Fixkosten je Stück sinken mit steigender Ausbringungsmenge, die variablen Kosten je Stück bleiben unverändert.",
      "B": "Die Stückkosten steigen mit wachsender Menge wegen zunehmender Komplexität, sodass große Anbieter schlechter dastehen.",
      "C": "Mit jeder Verdopplung der kumulierten Menge sinken die Stückkosten um einen gleichbleibenden Prozentsatz.",
      "D": "Die Stückkosten sinken bis zur Kapazitätsgrenze der Anlage und steigen danach sprunghaft an."
    },
    "answer": "C",
    "explanation": "Die Erfahrungskurve beschreibt Kostensenkungen durch Lernen und Skaleneffekte, typischerweise 20 bis 30 Prozent je Verdopplung der kumulierten Menge. Das stützt Strategien des Mengenwachstums.",
    "id": 28
  },
  {
    "domain": "strategie_ziele",
    "question": "In welcher Phase des Produktlebenszyklus steigen die Umsätze stark, erste Gewinne entstehen und Wettbewerber treten in den Markt ein?",
    "options": {
      "A": "In der Einführungsphase.",
      "B": "In der Degenerationsphase.",
      "C": "In der Wachstumsphase.",
      "D": "In der Sättigungsphase."
    },
    "answer": "C",
    "explanation": "Starke Umsatzzuwächse, erste Gewinne und neue Mitbewerber sind typisch für die Wachstumsphase. In der Einführung sind Umsätze noch niedrig, danach stagniert der Markt.",
    "id": 29
  },
  {
    "domain": "strategie_ziele",
    "question": "Was kennzeichnet eine Blue-Ocean-Strategie?",
    "options": {
      "A": "Sie kopiert gezielt die Produkte des Marktführers und unterbietet dessen Preise.",
      "B": "Sie schafft einen neuen, noch unbesetzten Markt, statt im bestehenden Wettbewerb zu kämpfen.",
      "C": "Sie konzentriert sich darauf, im überfüllten Markt die niedrigsten Preise anzubieten.",
      "D": "Sie verteidigt die bestehende Marktposition durch Preissenkungen gegen neue Wettbewerber im Kernmarkt."
    },
    "answer": "B",
    "explanation": "Blue Ocean heißt, durch Innovation Nachfrage zu schaffen, in der es kaum Wettbewerb gibt. Der Preiskampf im überfüllten Markt wird als Red Ocean bezeichnet.",
    "id": 30
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche drei Dimensionen umfasst die Triple Bottom Line?",
    "options": {
      "A": "Preis, Produkt und Platzierung im Absatzmarkt des Unternehmens.",
      "B": "Kosten, Zeit und Qualität bei der Durchführung eines Projekts.",
      "C": "Strategie, Struktur und Kultur der gesamten Organisation.",
      "D": "Menschen, Umwelt und Wirtschaftlichkeit (People, Planet, Profit)."
    },
    "answer": "D",
    "explanation": "Die Triple Bottom Line misst den Erfolg nicht nur finanziell, sondern auch sozial und ökologisch. Die anderen Aufzählungen gehören zu Marketing-Mix, Projektdreieck und 7-S-Modell.",
    "id": 31
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Bereiche fasst die Abkürzung ESG zusammen?",
    "options": {
      "A": "Umwelt, Soziales und Unternehmensführung (Environmental, Social, Governance).",
      "B": "Ethik, Strategie und Gewinn als Leitgrößen der Unternehmensführung im Handel.",
      "C": "Entwicklung, Service und Garantie als Teile des Kundendienstes im Handel.",
      "D": "Effizienz, Skalierung und Gewinn als Ziele von Wachstumsunternehmen."
    },
    "answer": "A",
    "explanation": "ESG steht für Environmental, Social und Governance und ordnet Nachhaltigkeitsthemen in drei Bereiche. Es ist die Grundlage vieler Nachhaltigkeitsberichte.",
    "id": 32
  },
  {
    "domain": "strategie_ziele",
    "question": "Welches Ziel ist ein ökologisches Nachhaltigkeitsziel?",
    "options": {
      "A": "Den Frauenanteil in Führungspositionen innerhalb von drei Jahren auf 40 Prozent erhöhen.",
      "B": "Die Mitarbeiterzufriedenheit in der jährlichen Befragung auf mindestens 80 Prozent steigern.",
      "C": "Den CO2-Ausstoß je versendetem Paket bis 2028 gegenüber 2024 um 25 Prozent senken.",
      "D": "Alle Lieferanten bis Jahresende per Selbstauskunft auf Compliance-Standards verpflichten."
    },
    "answer": "C",
    "explanation": "Die Senkung von Emissionen betrifft die Umwelt. Frauenanteil und Zufriedenheit sind soziale Ziele, die Lieferantenverpflichtung gehört zur Unternehmensführung.",
    "id": 33
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Frage beantwortet die Mission eines Unternehmens, im Unterschied zur Vision?",
    "options": {
      "A": "Wofür das Unternehmen heute existiert und welchen Nutzen es welchen Kunden bietet.",
      "B": "Wie viele Mitarbeitende in der Logistik im nächsten Jahr eingestellt werden müssen.",
      "C": "Welche Kennzahlen der Vertrieb im kommenden Quartal im Einzelnen erreichen soll.",
      "D": "Wo das Unternehmen in zwanzig Jahren stehen möchte und wie die Welt dann aussieht."
    },
    "answer": "A",
    "explanation": "Die Mission beschreibt Zweck und Leistung im Jetzt, die Vision das langfristige Zukunftsbild. Kennzahlen und Personalplanung sind Sache operativer Pläne.",
    "id": 34
  },
  {
    "domain": "strategie_ziele",
    "question": "Welches Kriterium dient zur Abgrenzung strategischer Geschäftsfelder?",
    "options": {
      "A": "Eine eigenständige Marktaufgabe mit klar abgrenzbaren Kunden und Wettbewerbern.",
      "B": "Die Zugehörigkeit der Produkte zur selben Preisklasse im Sortiment des Unternehmens.",
      "C": "Die Zugehörigkeit zu derselben Abteilung im Organigramm des Unternehmens.",
      "D": "Die Gliederung der Kostenstellen im internen Rechnungswesen des Unternehmens."
    },
    "answer": "A",
    "explanation": "Strategische Geschäftsfelder werden nach Marktaufgabe, Kundengruppen und Wettbewerbern abgegrenzt, nicht nach interner Organisation. Nur so lassen sich eigenständige Strategien planen.",
    "id": 35
  },
  {
    "domain": "strategie_ziele",
    "question": "Fixkosten: 90.000 Euro. Verkaufspreis 45 Euro, variable Stückkosten 27 Euro. Bei welcher Absatzmenge liegt der Break-even?",
    "options": {
      "A": "3.333 Stück",
      "B": "7.500 Stück",
      "C": "5.000 Stück",
      "D": "2.000 Stück"
    },
    "answer": "C",
    "explanation": "Der Stückdeckungsbeitrag beträgt 45 minus 27 gleich 18 Euro. Break-even-Menge = 90.000 geteilt durch 18 gleich 5.000 Stück. Wer durch den Preis oder die variablen Kosten teilt, erhält falsche Werte.",
    "id": 36
  },
  {
    "domain": "strategie_ziele",
    "question": "Wie funktioniert Management by Objectives?",
    "options": {
      "A": "Mitarbeitende entscheiden selbst, woran sie arbeiten, ohne Abstimmung mit der Leitung der Abteilung.",
      "B": "Vorgesetzte und Mitarbeitende vereinbaren gemeinsam messbare Ziele, deren Erreichung später kontrolliert wird.",
      "C": "Die Geschäftsleitung gibt Aufgaben im Detail vor und verzichtet auf eine spätere Zielüberprüfung.",
      "D": "Ziele werden von externen Beratern festgelegt und im Jahresverlauf nicht mehr angepasst."
    },
    "answer": "B",
    "explanation": "Beim Führen durch Zielvereinbarung werden Unternehmensziele in abgestimmte Ziele je Stelle übersetzt. Das Ergebnis wird mit dem Ziel verglichen.",
    "id": 37
  },
  {
    "domain": "strategie_ziele",
    "question": "Mehrere kleine Händler bündeln Einkauf und Logistik, bleiben aber rechtlich und wirtschaftlich selbstständig. Was liegt vor?",
    "options": {
      "A": "Eine Konzernbildung unter einheitlicher Leitung der Muttergesellschaft.",
      "B": "Eine strategische Allianz in Form einer Kooperation.",
      "C": "Eine Übernahme durch Erwerb der Mehrheit der Anteile.",
      "D": "Eine Fusion mit Verlust der rechtlichen Selbstständigkeit."
    },
    "answer": "B",
    "explanation": "Bei Kooperationen arbeiten Unternehmen auf bestimmten Feldern zusammen und behalten ihre Selbstständigkeit. Fusion, Übernahme und Konzern gehen mit Kontrollwechsel einher.",
    "id": 38
  },
  {
    "domain": "strategie_ziele",
    "question": "Welches Ziel ist ein Sachziel?",
    "options": {
      "A": "Das Sortiment um eine Eigenmarke für Heimtierbedarf erweitern.",
      "B": "Die Umsatzrentabilität im Folgejahr auf 6 Prozent steigern.",
      "C": "Die Liquidität dritten Grades auf über 120 Prozent halten.",
      "D": "Die Eigenkapitalrentabilität im Folgejahr auf 9 Prozent erhöhen."
    },
    "answer": "A",
    "explanation": "Sachziele beschreiben, welche Leistungen erstellt werden, hier das Leistungsprogramm. Rentabilität und Liquidität sind Formalziele, die den Erfolg in Geldgrößen messen.",
    "id": 39
  },
  {
    "domain": "strategie_ziele",
    "question": "Ein Händler will mit einem festen Werbebudget von 20.000 Euro möglichst viele Bestellungen gewinnen. Welches Prinzip wendet er an?",
    "options": {
      "A": "Das Subsidiaritätsprinzip, denn Entscheidungen werden auf der untersten Ebene getroffen.",
      "B": "Das Gleichgewichtsprinzip, denn Ein- und Auszahlungen sollen sich in einem Quartal decken.",
      "C": "Das Maximalprinzip, denn bei gegebenem Einsatz wird der größtmögliche Ertrag angestrebt.",
      "D": "Das Minimalprinzip, denn ein vorgegebenes Ziel soll mit geringstem Einsatz erreicht werden."
    },
    "answer": "C",
    "explanation": "Der Einsatz ist fest vorgegeben, der Ertrag soll maximal werden. Genau das beschreibt das Maximalprinzip. Beim Minimalprinzip ist umgekehrt das Ziel fix.",
    "id": 40
  },
  {
    "domain": "strategie_ziele",
    "question": "Das Marktvolumen beträgt 80 Mio. Euro, der Umsatz des Unternehmens 6,4 Mio. Euro. Wie hoch ist der Marktanteil?",
    "options": {
      "A": "0,8 Prozent",
      "B": "12,5 Prozent",
      "C": "6,4 Prozent",
      "D": "8,0 Prozent"
    },
    "answer": "D",
    "explanation": "Marktanteil = eigener Umsatz geteilt durch Marktvolumen: 6,4 geteilt durch 80 ergibt 8 Prozent. Die 12,5 Prozent entstehen, wenn man den Bruch umdreht.",
    "id": 41
  },
  {
    "domain": "strategie_ziele",
    "question": "Was ist das Ziel eines Benchmarkings?",
    "options": {
      "A": "Die eigenen Prozesse in einem Handbuch dokumentieren, um sie für Audits zu standardisieren.",
      "B": "Die Preise der Wettbewerber zu beobachten und ohne eigene Analyse zu übernehmen.",
      "C": "Eigene Kennzahlen und Prozesse mit denen der Branchenbesten vergleichen, um Lücken zu erkennen.",
      "D": "Den Marktanteil der Wettbewerber schätzen, um die eigene Preisuntergrenze festzulegen."
    },
    "answer": "C",
    "explanation": "Benchmarking nutzt Bestleistungen anderer als Maßstab und deckt eigene Schwächen auf. Es ist weder bloße Preisübernahme noch eine Dokumentation eigener Abläufe.",
    "id": 42
  },
  {
    "domain": "strategie_ziele",
    "question": "Der Zielumsatz für 2029 liegt bei 10 Mio. Euro, die Trendfortschreibung ergibt nur 7,4 Mio. Euro. Wie groß ist die strategische Lücke?",
    "options": {
      "A": "0,26 Mio. Euro",
      "B": "2,6 Mio. Euro",
      "C": "7,4 Mio. Euro",
      "D": "17,4 Mio. Euro"
    },
    "answer": "B",
    "explanation": "Die Gap-Analyse bildet die Differenz zwischen Zielwert und fortgeschriebenem Trend: 10 minus 7,4 gleich 2,6 Mio. Euro. Diese Lücke ist durch neue Strategien zu schließen.",
    "id": 43
  },
  {
    "domain": "strategie_ziele",
    "question": "Welches Merkmal hat die Szenariotechnik?",
    "options": {
      "A": "Sie entwirft mehrere alternative Zukunftsbilder, etwa Best Case, Trend und Worst Case.",
      "B": "Sie ersetzt die Marktforschung durch eine einzelne Expertenmeinung zur Marktlage.",
      "C": "Sie rechnet den wahrscheinlichsten Fall und lässt alternative Entwicklungen außen vor.",
      "D": "Sie schreibt aktuelle Umsätze mit gleichbleibender Wachstumsrate in die Zukunft fort."
    },
    "answer": "A",
    "explanation": "Mit Szenarien werden mögliche Entwicklungen durchgespielt, damit Strategien auch bei Abweichungen robust bleiben. Ein einzelner Erwartungswert reicht dafür nicht.",
    "id": 44
  },
  {
    "domain": "strategie_ziele",
    "question": "Die Plan-Nord-Variante gewichtet Kosten 50 Prozent (Wert 8), Reichweite 30 Prozent (Wert 6) und Risiko 20 Prozent (Wert 5). Plan Süd erzielt 6, 9 und 8. Welche Variante gewinnt die Nutzwertanalyse?",
    "options": {
      "A": "Plan Nord mit einem Nutzwert von 6,8",
      "B": "Beide Pläne mit einem Nutzwert von 7,0",
      "C": "Plan Süd mit einem Nutzwert von 7,3",
      "D": "Plan Süd mit einem Nutzwert von 23,0"
    },
    "answer": "C",
    "explanation": "Plan Nord: 0,5 mal 8 plus 0,3 mal 6 plus 0,2 mal 5 ergibt 6,8. Plan Süd: 0,5 mal 6 plus 0,3 mal 9 plus 0,2 mal 8 ergibt 7,3. Der höhere Nutzwert entscheidet.",
    "id": 45
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Aussage zum USP (Unique Selling Proposition) trifft zu?",
    "options": {
      "A": "Es bezeichnet ein Merkmal, das im Markt auch die übrigen Wettbewerber ebenso bieten.",
      "B": "Es ist ein Alleinstellungsmerkmal, das Kunden einen klaren Grund zur Wahl dieses Anbieters gibt.",
      "C": "Es bezeichnet die Zielgruppe, für die ein Produkt nach Alter und Einkommen entwickelt wurde.",
      "D": "Es beschreibt ein Merkmal, das Kunden zwar wahrnehmen, das aber für ihre Kaufentscheidung keine Rolle spielt."
    },
    "answer": "B",
    "explanation": "Ein USP hebt das Angebot einzigartig und für Kunden relevant von der Konkurrenz ab. Merkmale, die alle bieten, differenzieren nicht.",
    "id": 46
  },
  {
    "domain": "strategie_ziele",
    "question": "Ein Onlinehändler übernimmt den Paketdienstleister, der seine Sendungen zustellt. Welche Strategie liegt vor?",
    "options": {
      "A": "Vertikale Integration in die nachgelagerte Stufe der Wertschöpfung.",
      "B": "Marktdurchdringung durch Preissenkungen im bisherigen Kernmarkt.",
      "C": "Laterale Diversifikation in eine branchenfremde Produktgruppe.",
      "D": "Horizontale Integration mit einem gleichartigen Wettbewerber."
    },
    "answer": "A",
    "explanation": "Der Händler erwirbt ein Unternehmen einer vor- oder nachgelagerten Stufe seiner Wertschöpfungskette. Das ist vertikale Integration und keine Branchenfremdheit.",
    "id": 47
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Aussage zur lateralen Diversifikation trifft zu?",
    "options": {
      "A": "Das Unternehmen kauft Lieferanten auf der vorgelagerten Stufe der Wertschöpfung auf.",
      "B": "Das Unternehmen erschließt Produkte und Märkte ohne Bezug zum bisherigen Geschäft.",
      "C": "Das Unternehmen erweitert das Sortiment um ähnliche Produkte derselben Branche.",
      "D": "Das Unternehmen verteidigt den Marktanteil im vorhandenen Kerngeschäft gegen Angreifer."
    },
    "answer": "B",
    "explanation": "Bei lateraler Diversifikation verlässt ein Unternehmen seine Branche und seinen Markt vollständig. Das ist besonders riskant, bietet aber Risikostreuung.",
    "id": 48
  },
  {
    "domain": "strategie_ziele",
    "question": "Was prüft die Prämissenkontrolle in der strategischen Kontrolle?",
    "options": {
      "A": "Ob die geplanten Maßnahmen im vorgesehenen Zeitrahmen und Budget umgesetzt wurden.",
      "B": "Ob die strategischen Ziele am Ende der Planperiode zahlenmäßig erreicht wurden.",
      "C": "Ob die der Strategie zugrunde liegenden Annahmen über Markt und Umfeld weiterhin gelten.",
      "D": "Ob die Kennzahlen der Balanced Scorecard rechnerisch korrekt aus dem Rechnungswesen übernommen wurden."
    },
    "answer": "C",
    "explanation": "Strategien beruhen auf Annahmen, etwa zum Marktwachstum. Die Prämissenkontrolle prüft, ob diese noch stimmen, und erlaubt frühes Gegensteuern.",
    "id": 49
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Größe ist ein typischer Frühindikator für ein Umsatzproblem?",
    "options": {
      "A": "Ein über drei Monate sinkender Besuchsanteil auf den Produktseiten des Shops.",
      "B": "Der im Jahresabschluss ausgewiesene Umsatz des vergangenen Geschäftsjahres.",
      "C": "Die Höhe der bereits gezahlten Steuern auf den Gewinn des Vorjahres.",
      "D": "Der Umsatz des abgelaufenen Quartals, der im Controlling-Bericht ausgewiesen wird."
    },
    "answer": "A",
    "explanation": "Frühindikatoren zeigen Entwicklungen an, bevor sie im Umsatz sichtbar werden. Jahresumsatz und gezahlte Steuern sind nachlaufende Größen.",
    "id": 50
  },
  {
    "domain": "strategie_ziele",
    "question": "Die Umsatzrendite beträgt 5 Prozent, der Kapitalumschlag 2,4. Wie hoch ist der ROI nach dem DuPont-Schema?",
    "options": {
      "A": "7,4 Prozent",
      "B": "48 Prozent",
      "C": "2,1 Prozent",
      "D": "12 Prozent"
    },
    "answer": "D",
    "explanation": "ROI = Umsatzrendite mal Kapitalumschlag: 5 Prozent mal 2,4 ergibt 12 Prozent. Addition oder Division führen zu falschen Werten.",
    "id": 51
  },
  {
    "domain": "strategie_ziele",
    "question": "Ein Shop für handgefertigte Lederwaren verlangt bewusst hohe Preise bei hoher Qualität. Welche Preis-Leistungs-Strategie ist das?",
    "options": {
      "A": "Discountstrategie",
      "B": "Mischkalkulation",
      "C": "Penetrationsstrategie",
      "D": "Premiumstrategie"
    },
    "answer": "D",
    "explanation": "Hohe Qualität zu hohem Preis kennzeichnet die Premiumstrategie. Bei der Discountstrategie ist der Preis niedrig, die Penetrationsstrategie startet mit niedrigem Preis zum Markteintritt.",
    "id": 52
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Aussage beschreibt eine Markteintrittsbarriere im Onlinehandel?",
    "options": {
      "A": "Standardisierte Shop-Baukästen, die bereits für geringe Monatskosten verfügbar sind.",
      "B": "Geringe Markenloyalität der Kundschaft, wodurch neue Anbieter leicht Aufmerksamkeit erhalten.",
      "C": "Geringe Kundenbindung der etablierten Anbieter, die einen schnellen Wechsel der Kundschaft erleichtert.",
      "D": "Skaleneffekte etablierter Plattformen, die Neulingen zunächst deutlich höhere Stückkosten verursachen."
    },
    "answer": "D",
    "explanation": "Barrieren erschweren neuen Anbietern den Zutritt, zum Beispiel durch Kostenvorteile großer Plattformen. Die anderen Beispiele senken die Hürden.",
    "id": 53
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Aussage kennzeichnet den Stakeholder-Ansatz?",
    "options": {
      "A": "Er berücksichtigt die Interessen aller Anspruchsgruppen, etwa Kundschaft, Beschäftigte, Lieferanten und Gesellschaft.",
      "B": "Er richtet das Handeln an den Renditewünschen der Eigentümer aus und stellt Kundschaft und Beschäftigte zurück.",
      "C": "Er betrifft börsennotierte Konzerne mit mehr als 10.000 Beschäftigten und gilt für kleine Händler nicht.",
      "D": "Er verlangt, dass Beschäftigte ihre Interessen dem Gewinnziel des Unternehmens im Wettbewerb unterordnen."
    },
    "answer": "A",
    "explanation": "Stakeholder sind alle, die von unternehmerischen Entscheidungen betroffen sind oder sie beeinflussen. Der Shareholder-Ansatz fokussiert dagegen auf die Anteilseigner.",
    "id": 54
  },
  {
    "domain": "strategie_ziele",
    "question": "Ein Händler will gleichzeitig Kostenführer und Qualitätsführer sein. Welches Risiko beschreibt Porter dafür?",
    "options": {
      "A": "Stuck in the middle: Es entsteht weder ein Kostenvorteil noch ein klares Profil.",
      "B": "Das Unternehmen erreicht Kostenführerschaft, verliert aber durch Variantenvielfalt Ertragskraft.",
      "C": "Stuck in the niche: Das Unternehmen bleibt in einem zu kleinen Segment gefangen und wächst kaum.",
      "D": "Overengineering: Die Qualität steigt stärker als die Zahlungsbereitschaft, sodass Gewinne entfallen."
    },
    "answer": "A",
    "explanation": "Wer versucht, alle Strategien zugleich zu verfolgen, bleibt laut Porter zwischen den Stühlen. Das Unternehmen verliert an Profil und Wettbewerbskraft.",
    "id": 55
  },
  {
    "domain": "strategie_ziele",
    "question": "Ein Shop verkauft ausschließlich Zubehör für Rennräder. Welche Strategie nach Porter verfolgt er?",
    "options": {
      "A": "Konzentration auf eine Nische (Fokusstrategie).",
      "B": "Laterale Diversifikation in branchenfremde Märkte.",
      "C": "Breite Differenzierung über alle Fahrradtypen hinweg.",
      "D": "Kostenführerschaft im gesamten Massenmarkt."
    },
    "answer": "A",
    "explanation": "Die Beschränkung auf ein enges Marktsegment kennzeichnet die Fokusstrategie. Breite Strategien zielen auf den gesamten Markt.",
    "id": 56
  },
  {
    "domain": "strategie_ziele",
    "question": "Welche Beschreibung passt zu indifferenten Zielen?",
    "options": {
      "A": "Beide Ziele sind inhaltlich gleich und werden lediglich unter anderem Namen geführt.",
      "B": "Die Erfüllung des einen Ziels fördert zugleich die Erfüllung des anderen Ziels.",
      "C": "Die Erfüllung des einen Ziels erschwert die Erfüllung des anderen Ziels spürbar.",
      "D": "Die Erfüllung des einen Ziels hat keinen Einfluss auf die Erfüllung des anderen Ziels."
    },
    "answer": "D",
    "explanation": "Indifferenz bedeutet Unabhängigkeit der Ziele. Behinderung wäre ein Zielkonflikt, Förderung eine Komplementarität.",
    "id": 57
  },
  {
    "domain": "strategie_ziele",
    "question": "Welcher Planungshorizont gilt üblicherweise für die operative Planung?",
    "options": {
      "A": "Zwischen ein und fünf Jahren, etwa Investitionsprogramme.",
      "B": "Mehr als fünf Jahre, etwa Strategien für neue Märkte.",
      "C": "Bis zu einem Jahr, etwa Monats- und Quartalspläne.",
      "D": "Mehr als zehn Jahre, etwa Leitbild und Vision."
    },
    "answer": "C",
    "explanation": "Strategisch plant man langfristig, taktisch mittelfristig und operativ kurzfristig bis etwa ein Jahr. Dort liegen Budgets und Maßnahmen im Tagesgeschäft.",
    "id": 58
  },
  {
    "domain": "strategie_ziele",
    "question": "Ertrag: 540.000 Euro, Aufwand: 480.000 Euro. Wie hoch ist die Wirtschaftlichkeit?",
    "options": {
      "A": "1,125",
      "B": "0,889",
      "C": "1,25",
      "D": "12,5"
    },
    "answer": "A",
    "explanation": "Wirtschaftlichkeit = Ertrag geteilt durch Aufwand: 540.000 geteilt durch 480.000 ergibt 1,125. Ein Wert über 1 zeigt, dass der Ertrag den Aufwand übersteigt.",
    "id": 59
  },
  {
    "domain": "strategie_ziele",
    "question": "Der Gewinn beträgt 84.000 Euro, das Eigenkapital 700.000 Euro. Wie hoch ist die Eigenkapitalrentabilität?",
    "options": {
      "A": "12,0 Prozent",
      "B": "16,0 Prozent",
      "C": "1,2 Prozent",
      "D": "8,3 Prozent"
    },
    "answer": "A",
    "explanation": "Eigenkapitalrentabilität = Gewinn geteilt durch Eigenkapital mal 100: 84.000 geteilt durch 700.000 ergibt 12 Prozent.",
    "id": 60
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Onlineshop für Outdoor-Zubehör schätzt das Marktvolumen seines Segments auf 2,6 Mio. Euro. Der eigene Jahresumsatz beträgt 390.000 Euro. Wie hoch ist der Marktanteil?",
    "options": {
      "A": "150 Prozent, weil das Marktvolumen durch den Umsatz geteilt wird",
      "B": "6,7 Prozent, weil der Umsatz durch den Gewinn geteilt wird",
      "C": "10 Prozent, weil der Umsatz auf das Marktpotenzial bezogen wird",
      "D": "15 Prozent, weil Umsatz durch Marktvolumen geteilt wird"
    },
    "answer": "D",
    "explanation": "Der Marktanteil ist der eigene Umsatz geteilt durch das Marktvolumen: 390.000 / 2.600.000 = 15 Prozent. Die Division in umgekehrter Richtung oder mit einer anderen Bezugsgröße liefert keinen Marktanteil.",
    "id": 61
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welche Aussage zum Unterschied zwischen Marktpotenzial und Marktvolumen trifft zu?",
    "options": {
      "A": "Beide Begriffe meinen denselben Wert, einmal in Euro, einmal in Stück",
      "B": "Das Potenzial ist die theoretische Grenze, das Volumen der reale Absatz",
      "C": "Das Marktpotenzial beschreibt die Umsätze des größten Wettbewerbers",
      "D": "Das Marktvolumen ist die theoretische Obergrenze, das Marktpotenzial der aktuelle Umsatz"
    },
    "answer": "B",
    "explanation": "Das Marktpotenzial gibt an, was alle Anbieter unter günstigen Bedingungen maximal absetzen könnten. Das Marktvolumen ist das, was tatsächlich verkauft wird. Die Differenz zeigt, wie viel Wachstumsraum noch besteht.",
    "id": 62
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Marktpotenzial 4,0 Mio. Euro, Marktvolumen 2,6 Mio. Euro. Wie hoch ist der Sättigungsgrad des Marktes?",
    "options": {
      "A": "65 Prozent, Marktvolumen im Verhältnis zum Potenzial",
      "B": "1,4 Mio. Euro, die ungenutzte Differenz beider Werte",
      "C": "154 Prozent, das Potenzial geteilt durch das Volumen",
      "D": "35 Prozent, das Potenzial im Verhältnis zum Volumen"
    },
    "answer": "A",
    "explanation": "Der Sättigungsgrad ist Marktvolumen geteilt durch Marktpotenzial: 2,6 / 4,0 = 0,65, also 65 Prozent. Die verbleibenden 35 Prozent sind noch nicht ausgeschöpftes Potenzial.",
    "id": 63
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Shop hat 12 Prozent Marktanteil, der größte Wettbewerber 24 Prozent. Wie groß ist der relative Marktanteil des Shops?",
    "options": {
      "A": "36 Prozent, weil die Marktanteile von Shop und Wettbewerber addiert werden",
      "B": "12 Prozent, weil er dem absoluten Anteil des Shops entspricht",
      "C": "0,5, weil der eigene Anteil durch den des Marktführers geteilt wird",
      "D": "2,0, weil der Anteil des Wettbewerbers durch den eigenen geteilt wird"
    },
    "answer": "C",
    "explanation": "Der relative Marktanteil ist der eigene Marktanteil geteilt durch den des stärksten Konkurrenten: 12 / 24 = 0,5. Werte unter 1 zeigen, dass der Shop nicht Marktführer ist.",
    "id": 64
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Im BCG-Portfolio liegt ein Produkt im Quadranten mit niedrigem relativen Marktanteil und hohem Marktwachstum. Wie heißt dieser Quadrant?",
    "options": {
      "A": "Cash Cow, das Produkt finanziert andere Bereiche mit Überschüssen",
      "B": "Question Mark, das Produkt braucht Kapital und Entscheidung",
      "C": "Poor Dog, das Produkt wächst schnell bei geringem Kapitalbedarf",
      "D": "Star, das Produkt führt den Markt bereits an und wächst"
    },
    "answer": "B",
    "explanation": "Hohes Marktwachstum bei kleinem relativen Marktanteil kennzeichnet Question Marks. Sie binden Kapital, und es muss entschieden werden, ob man sie zu Stars ausbaut oder aufgibt. Cash Cows haben dagegen hohen Anteil bei geringem Wachstum.",
    "id": 65
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welches Kriterium gehört NICHT zu den üblichen Anforderungen an eine brauchbare Marktsegmentierung?",
    "options": {
      "A": "Die Segmente müssen groß genug sein, damit sich die Bearbeitung lohnt",
      "B": "Die Segmente müssen messbar und beschreibbar sein",
      "C": "Die Segmente müssen sich ausschließlich durch den Preis unterscheiden",
      "D": "Die Segmente müssen über geeignete Kanäle erreichbar sein"
    },
    "answer": "C",
    "explanation": "Gängige Anforderungen sind Messbarkeit, Erreichbarkeit, ausreichende Größe, Handlungsrelevanz und zeitliche Stabilität. Eine Beschränkung auf den Preis als einziges Unterscheidungsmerkmal gehört nicht dazu.",
    "id": 66
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Shop teilt seine Kunden nach Alter, Geschlecht, Einkommen und Wohnort ein. Welche Segmentierungsart liegt vor?",
    "options": {
      "A": "Psychografische Segmentierung anhand von Werten und Lebensstilen",
      "B": "Verhaltensorientierte Segmentierung anhand von Kauf und Nutzung",
      "C": "Segmentierung nach Kaufmotiven und Einstellungen der Person",
      "D": "Demografische und geografische Segmentierung, objektiv messbar"
    },
    "answer": "D",
    "explanation": "Alter, Geschlecht, Einkommen und Wohnort sind leicht messbare demografische und geografische Merkmale. Werte, Lebensstile und Motive wären psychografisch, Kaufhäufigkeit oder Warenkorb verhaltensorientiert.",
    "id": 67
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Shop gruppiert Kunden nach Kaufhäufigkeit, Warenkorbwert und bevorzugtem Rabatt. Welche Segmentierung ist das?",
    "options": {
      "A": "Verhaltensorientierte Segmentierung nach dem Kaufverhalten",
      "B": "Psychografische Segmentierung auf Basis des Persönlichkeitstyps",
      "C": "Geografische Segmentierung auf Basis der Lieferadresse",
      "D": "Demografische Segmentierung auf Basis von Alter und Beruf"
    },
    "answer": "A",
    "explanation": "Kaufhäufigkeit, Warenkorbwert und Rabattnutzung beschreiben beobachtetes Verhalten. Deshalb handelt es sich um eine verhaltensorientierte Segmentierung, die aus Shopdaten direkt ableitbar ist.",
    "id": 68
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Wofür werden Personas im E-Commerce hauptsächlich eingesetzt?",
    "options": {
      "A": "Sie stellen die Käufer mit dem höchsten Umsatz als Stammkunden-Ranking zusammen",
      "B": "Sie machen Zielgruppen als datenbasierte, fiktive Typen greifbar",
      "C": "Sie fassen die Kunden nach Umsatzhöhe in Klassen A, B und C zusammen",
      "D": "Sie dienen dazu, den Umsatz je Kundengruppe nach Kaufkraft hochzurechnen"
    },
    "answer": "B",
    "explanation": "Personas sind erfundene Repräsentanten einer Zielgruppe, die aus Daten und Interviews entstehen. Teams nutzen sie, um Entscheidungen zu Sortiment, Ansprache und Gestaltung zu treffen. Echte Personendaten sind sie nicht.",
    "id": 69
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Shop befragt 2.000 Kunden per E-Mail, 240 senden den Fragebogen ausgefüllt zurück. Wie hoch ist die Rücklaufquote?",
    "options": {
      "A": "12 Prozent, weil 240 von 2.000 beantwortet haben",
      "B": "24 Prozent, bezogen auf 1.000 geöffnete Mails",
      "C": "8,3 Prozent, weil 2.000 durch 240 geteilt wird",
      "D": "88 Prozent, weil 1.760 nicht geantwortet haben"
    },
    "answer": "A",
    "explanation": "Rücklaufquote = Antworten / Versendete: 240 / 2.000 = 0,12, also 12 Prozent. Die 88 Prozent wären die Quote der Nichtantwortenden.",
    "id": 70
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Eine Umfrage ergibt 50 Prozent Promotoren, 30 Prozent Passive und 20 Prozent Detraktoren. Wie hoch ist der Net Promoter Score?",
    "options": {
      "A": "80, nämlich Promotoren plus Passive",
      "B": "50, nämlich der Anteil der Promotoren",
      "C": "10, nämlich Passive minus Detraktoren",
      "D": "30, nämlich Promotoren minus Detraktoren"
    },
    "answer": "D",
    "explanation": "Der NPS ergibt sich aus dem Anteil der Promotoren minus dem Anteil der Detraktoren: 50 - 20 = 30. Passive (Bewertung 7 und 8) fließen nicht in die Rechnung ein.",
    "id": 71
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welche Bewertungen auf der 0-bis-10-Skala der NPS-Frage zählen als Detraktoren?",
    "options": {
      "A": "Werte von 0 bis 3",
      "B": "Werte von 5 bis 7",
      "C": "Werte von 0 bis 6",
      "D": "Werte von 0 bis 8"
    },
    "answer": "C",
    "explanation": "Bei der NPS-Frage gelten 9 und 10 als Promotoren, 7 und 8 als Passive und 0 bis 6 als Detraktoren.",
    "id": 72
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welche Beschreibung passt zur Primärforschung (Field Research)?",
    "options": {
      "A": "Es werden vorhandene Statistiken des Statistischen Bundesamts ausgewertet",
      "B": "Es werden interne Umsatzberichte der Vorjahre neu sortiert",
      "C": "Es werden Branchenstudien Dritter ausgewertet, ohne eigene Erhebung",
      "D": "Daten werden eigens für die Fragestellung neu erhoben, etwa per Umfrage"
    },
    "answer": "D",
    "explanation": "Primärforschung erhebt Daten neu und gezielt, etwa durch Befragung, Beobachtung oder Test. Die Auswertung bereits vorhandener Quellen ist Sekundärforschung (Desk Research).",
    "id": 73
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Händler nutzt eine HDE-Studie und Daten des Statistischen Bundesamts, um den Markt für Heimtextilien einzuschätzen. Welche Methode ist das?",
    "options": {
      "A": "Panelforschung, weil mehrere Quellen genutzt werden",
      "B": "Primärforschung, weil Studien neu erhoben werden müssen",
      "C": "Sekundärforschung, weil vorhandene Daten ausgewertet werden",
      "D": "Feldexperiment, weil der Markt vor Ort beobachtet wird"
    },
    "answer": "C",
    "explanation": "Bereits veröffentlichte Daten auszuwerten ist Sekundärforschung. Sie ist meist schneller und günstiger, passt aber unter Umständen nicht exakt zur eigenen Fragestellung.",
    "id": 74
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Was kennzeichnet ein Panel in der Marktforschung?",
    "options": {
      "A": "Dieselben Personen werden über längere Zeit wiederholt befragt",
      "B": "Eine Gruppendiskussion mit Moderator an einem einzigen Termin",
      "C": "Eine einmalige Befragung einer zufälligen Gruppe von Personen",
      "D": "Eine reine Auswertung von Presseartikeln und Branchenberichten"
    },
    "answer": "A",
    "explanation": "Ein Panel erfasst Veränderungen im Zeitverlauf, weil dieselben Teilnehmer mehrfach befragt werden. Eine Einmalbefragung wäre eine Querschnittserhebung.",
    "id": 75
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welche Stichprobenart erlaubt statistisch belastbare Schlüsse auf die Grundgesamtheit am ehesten?",
    "options": {
      "A": "Auswahl von Bekannten und Freunden der Projektleitung",
      "B": "Zufallsauswahl, bei der jedes Element gleiche Chance hat",
      "C": "Auswahl der Kunden mit dem höchsten Umsatz im Vorjahr",
      "D": "Auswahl der Kunden, die am schnellsten auf die Umfrage antworten"
    },
    "answer": "B",
    "explanation": "Nur bei einer Zufallsauswahl lässt sich der Stichprobenfehler berechnen. Bequemlichkeits- oder Selektionsauswahlen verzerren das Ergebnis systematisch.",
    "id": 76
  },
  {
    "domain": "markt_zielgruppe",
    "question": "In einer Befragung bewerten Kunden Aussagen auf einer Skala von 1 (trifft gar nicht zu) bis 5 (trifft voll zu). Wie heißt dieses Verfahren?",
    "options": {
      "A": "Pareto-Skala, eine Rangfolge der Artikel nach Umsatz",
      "B": "Rangskala, bei der Befragte Aussagen nach ihrer Wichtigkeit ordnen",
      "C": "Likert-Skala, eine Skala mit abgestuften Zustimmungsgraden",
      "D": "Semantisches Differenzial, eine Skala mit gegensätzlichen Adjektivpaaren"
    },
    "answer": "C",
    "explanation": "Die Likert-Skala misst Zustimmung oder Ablehnung in Stufen. Rangskala und semantisches Differenzial sind andere Skalentypen, Pareto ist eine Analysetechnik.",
    "id": 77
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welcher Teil einer SWOT-Analyse betrifft die Umwelt des Unternehmens?",
    "options": {
      "A": "Chancen und Risiken aus dem Markt und Umfeld",
      "B": "Die Kostenstruktur des eigenen Shops im Vergleich",
      "C": "Die Schwächen im eigenen Sortiment des Shops",
      "D": "Stärken und Schwächen, die im Unternehmen liegen"
    },
    "answer": "A",
    "explanation": "Chancen und Risiken sind externe Faktoren, Stärken und Schwächen interne. Die SWOT-Analyse stellt beide gegenüber, um Strategien abzuleiten.",
    "id": 78
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Was bedeutet das P in PESTEL?",
    "options": {
      "A": "Personalfaktoren wie Qualifikation und Fluktuation",
      "B": "Politische Faktoren wie Gesetzgebung und Stabilität",
      "C": "Preisfaktoren wie Rabatte und Skonti",
      "D": "Produktfaktoren wie Qualität und Verpackung"
    },
    "answer": "B",
    "explanation": "PESTEL steht für politisch, ökonomisch, sozial, technologisch, ökologisch und rechtlich (legal). Es dient der Analyse der Makroumwelt.",
    "id": 79
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein neues Gesetz zur Verpackungspflicht verändert die Kosten aller Anbieter einer Branche. Welcher PESTEL-Faktor ist vorrangig betroffen?",
    "options": {
      "A": "Sozialer Faktor, weil Kunden darüber sprechen werden",
      "B": "Ökonomischer Faktor, weil sich Kosten und Preise ändern",
      "C": "Technologischer Faktor, weil Verpackungen digital sind",
      "D": "Rechtlicher Faktor, weil eine Regelung den Rahmen ändert"
    },
    "answer": "D",
    "explanation": "Eine neue gesetzliche Pflicht gehört zum rechtlichen Umfeld. Sie kann zusätzlich ökologische oder ökonomische Folgen haben, die Ursache ist aber rechtlich.",
    "id": 80
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welche Kräfte gehören zu Porters Five Forces?",
    "options": {
      "A": "Produkt, Preis, Platzierung und Promotion als Marketing-Mix",
      "B": "Stärken, Schwächen, Chancen und Risiken des Unternehmens im Umfeld",
      "C": "Verhandlungsmacht der Lieferanten, der Kunden und die Rivalität",
      "D": "Politik, Wirtschaft, Gesellschaft, Technologie, Umwelt und Recht der Makroumwelt"
    },
    "answer": "C",
    "explanation": "Porter nennt fünf Kräfte: Rivalität, Bedrohung durch neue Anbieter, Bedrohung durch Substitute sowie die Verhandlungsmacht von Lieferanten und Abnehmern. Die anderen Aufzählungen gehören zu PESTEL, Marketing-Mix und SWOT.",
    "id": 81
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Plattformbetreiber senkt die Eintrittshürden, sodass viele neue Shops den Markt betreten. Welche Kraft nach Porter wächst dadurch?",
    "options": {
      "A": "Die Bedrohung durch Substitutionsprodukte",
      "B": "Die Verhandlungsmacht der Lieferanten",
      "C": "Die Verhandlungsmacht der Kunden",
      "D": "Die Bedrohung durch neue Anbieter"
    },
    "answer": "D",
    "explanation": "Niedrige Eintrittsbarrieren erleichtern neuen Wettbewerbern den Markteintritt. Das erhöht die Bedrohung durch neue Anbieter und damit den Wettbewerbsdruck.",
    "id": 82
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Shop will mit bestehenden Produkten in bestehenden Märkten mehr Umsatz erzielen, etwa durch Aktionen und Treueprogramme. Welche Ansoff-Strategie ist das?",
    "options": {
      "A": "Marktdurchdringung",
      "B": "Marktentwicklung",
      "C": "Produktentwicklung",
      "D": "Diversifikation"
    },
    "answer": "A",
    "explanation": "Bestehende Produkte im bestehenden Markt zu stärken heißt Marktdurchdringung. Neue Märkte mit alten Produkten wären Marktentwicklung, neue Produkte im alten Markt Produktentwicklung.",
    "id": 83
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Händler für Haushaltsgeräte erschließt mit seinem bestehenden Sortiment erstmals den österreichischen Markt. Welche Ansoff-Strategie liegt vor?",
    "options": {
      "A": "Diversifikation, weil ein Zollgebiet gewechselt wird",
      "B": "Marktentwicklung, weil neue Märkte mit alten Produkten",
      "C": "Produktentwicklung, weil ein neues Land hinzukommt",
      "D": "Marktdurchdringung, weil dasselbe Unternehmen verkauft"
    },
    "answer": "B",
    "explanation": "Der Eintritt in neue Märkte mit unverändertem Sortiment ist Marktentwicklung. Diversifikation würde zugleich neue Produkte und neue Märkte bedeuten.",
    "id": 84
  },
  {
    "domain": "markt_zielgruppe",
    "question": "In welcher Phase des Produktlebenszyklus steigen die Umsätze am stärksten und die Gewinnschwelle wird typischerweise erreicht?",
    "options": {
      "A": "In der Degenerationsphase mit sinkender Nachfrage",
      "B": "In der Wachstumsphase mit schnell steigender Nachfrage",
      "C": "In der Sättigungsphase kurz vor dem Marktaustritt",
      "D": "In der Einführungsphase mit hohen Anlaufkosten und kleinem Absatz"
    },
    "answer": "B",
    "explanation": "In der Wachstumsphase steigen Absatz und Deckungsbeiträge rasch, die Gewinnschwelle wird meist überschritten. Die Einführungsphase ist von Verlusten geprägt, Sättigung und Degeneration von stagnierenden oder sinkenden Umsätzen.",
    "id": 85
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welche Beschreibung passt zu einem Begeisterungsmerkmal im Kano-Modell?",
    "options": {
      "A": "Ein Merkmal, das für die Kundschaft ohne Bedeutung ist",
      "B": "Ein Merkmal, dessen Erfüllungsgrad linear mit der Zufriedenheit wächst",
      "C": "Eine Selbstverständlichkeit, deren Fehlen starke Unzufriedenheit auslöst",
      "D": "Ein unerwartetes Extra, das niemand vermisst, aber begeistert"
    },
    "answer": "D",
    "explanation": "Begeisterungsmerkmale werden nicht erwartet und fallen daher beim Fehlen nicht auf. Wer sie bietet, überrascht positiv. Basismerkmale sind selbstverständlich, Leistungsmerkmale wirken proportional.",
    "id": 86
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Pünktliche Lieferung wird von Kunden als selbstverständlich angesehen. Wie ordnet das Kano-Modell dieses Merkmal ein?",
    "options": {
      "A": "Als Begeisterungsmerkmal, weil jede Lieferung ein Highlight ist",
      "B": "Als Leistungsmerkmal, weil Pünktlichkeit nicht messbar ist",
      "C": "Als Basismerkmal: Fehlen verärgert, Erfüllung begeistert kaum",
      "D": "Als unerhebliches Merkmal ohne Wirkung auf die Zufriedenheit"
    },
    "answer": "C",
    "explanation": "Selbstverständliche Anforderungen sind Basismerkmale. Werden sie nicht erfüllt, sinkt die Zufriedenheit deutlich, werden sie erfüllt, steigt sie kaum.",
    "id": 87
  },
  {
    "domain": "markt_zielgruppe",
    "question": "In einer ABC-Analyse der Kunden macht eine kleine Gruppe den Großteil des Umsatzes aus. Welche Aussage ist typisch?",
    "options": {
      "A": "A-Kunden: etwa 20 Prozent der Kunden, rund 80 Prozent Umsatz",
      "B": "A-Kunden: etwa 50 Prozent der Kunden, rund 50 Prozent Umsatz",
      "C": "Die A-Kunden stellen 80 Prozent der Kunden und 20 Prozent des Umsatzes",
      "D": "Die C-Kunden bringen den größten Teil des Umsatzes"
    },
    "answer": "A",
    "explanation": "Die ABC-Analyse folgt meist dem Pareto-Prinzip: Eine kleine Gruppe von A-Kunden erwirtschaftet den größten Umsatzanteil. Daraus folgt, dass man diese Gruppe besonders pflegt.",
    "id": 88
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Was bedeutet das R in der RFM-Analyse?",
    "options": {
      "A": "Rabatt, also wie hoch die gewährte Preisermäßigung ist",
      "B": "Reichweite, also wie viele Personen eine Anzeige sehen",
      "C": "Retoure, also wie viele Artikel zurückgesendet werden",
      "D": "Recency, also wie lange der letzte Kauf zurückliegt"
    },
    "answer": "D",
    "explanation": "RFM steht für Recency (letzter Kauf), Frequency (Kaufhäufigkeit) und Monetary (Umsatzhöhe). Die Analyse hilft, Kunden nach ihrer Aktivität und ihrem Wert zu gruppieren.",
    "id": 89
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Kunde hat vor 14 Tagen zuletzt gekauft, bestellt monatlich und gibt im Schnitt viel aus. Wie fällt seine RFM-Bewertung aus?",
    "options": {
      "A": "Hoch in allen drei Dimensionen, ein sehr wertvoller Kunde",
      "B": "Niedrig in allen drei Dimensionen",
      "C": "Niedrig bei Recency, aber hoch bei Frequency",
      "D": "Hoch bei Recency, aber niedrig bei Monetary und Frequency"
    },
    "answer": "A",
    "explanation": "Ein kürzlicher Kauf (Recency), monatliche Bestellungen (Frequency) und hohe Ausgaben (Monetary) ergeben eine starke Bewertung in allen drei Dimensionen.",
    "id": 90
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Shop bemerkt, dass viele Besucher sich im Laden beraten lassen und dann online beim billigsten Anbieter kaufen. Wie heißt dieses Verhalten?",
    "options": {
      "A": "ROPO",
      "B": "Webrooming",
      "C": "Showrooming",
      "D": "Cross-Selling"
    },
    "answer": "C",
    "explanation": "Showrooming heißt, im stationären Handel zu informieren und online zu kaufen. ROPO beschreibt die umgekehrte Richtung: online recherchieren, stationär kaufen.",
    "id": 91
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Kunde recherchiert im Internet Preise und Bewertungen und kauft das Produkt anschließend im Ladengeschäft. Wie heißt dieses Verhalten?",
    "options": {
      "A": "Showrooming, also im Laden beraten lassen und online kaufen",
      "B": "ROPO, also online recherchieren und im Laden kaufen",
      "C": "Retargeting, also erneute Anzeige für frühere Besucher",
      "D": "Dropshipping, also Versand direkt durch den Lieferanten"
    },
    "answer": "B",
    "explanation": "ROPO steht für Research Online, Purchase Offline. Es zeigt, dass Online-Kanäle auch den stationären Verkauf beeinflussen und die Customer Journey kanalübergreifend verläuft.",
    "id": 92
  },
  {
    "domain": "markt_zielgruppe",
    "question": "In welcher Reihenfolge verläuft der typische Kaufentscheidungsprozess?",
    "options": {
      "A": "Informationssuche, Kauf, Problemerkennung, Bewertung, Nachkaufphase",
      "B": "Problemerkennung, Informationssuche, Bewertung, Kauf, Nachkaufphase",
      "C": "Bewertung, Kauf, Informationssuche, Problemerkennung, Nachkaufphase",
      "D": "Kauf, Problemerkennung, Bewertung, Nachkaufphase, Informationssuche"
    },
    "answer": "B",
    "explanation": "Das klassische Phasenmodell beginnt mit der Problemerkennung, führt über Informationssuche und Bewertung zum Kauf und endet in der Nachkaufphase, in der etwa kognitive Dissonanz auftreten kann.",
    "id": 93
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Kunde zweifelt nach dem Kauf eines teuren Geräts, ob es die richtige Wahl war. Wie nennt man dieses Phänomen?",
    "options": {
      "A": "Impulskauf in der Entscheidungsphase",
      "B": "Kaufabbruch in der Informationsphase",
      "C": "Kognitive Dissonanz nach Kaufabschluss",
      "D": "Markentreue in der Wiederkaufphase"
    },
    "answer": "C",
    "explanation": "Zweifel nach dem Kauf sind kognitive Dissonanz. Händler begegnen ihr mit Bestätigungsmails, guten Anleitungen, Garantien und gutem Service.",
    "id": 94
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welche Aussage zum Buying Center im B2B-Geschäft trifft zu?",
    "options": {
      "A": "Mehrere Personen mit eigenen Rollen entscheiden gemeinsam mit",
      "B": "Der Einkäufer trifft die Kaufentscheidung selbst und ohne Rücksprache",
      "C": "Es ist die Abteilung, die Rechnungen prüft und zur Zahlung freigibt",
      "D": "Es besteht aus Führungskräften, die Verträge unterzeichnen"
    },
    "answer": "A",
    "explanation": "Im Firmenkundengeschäft entscheiden oft mehrere Personen gemeinsam. Typische Rollen sind Initiator, Nutzer, Beeinflusser, Entscheider, Einkäufer und Gatekeeper.",
    "id": 95
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Shop verkauft Bürobedarf an Unternehmen und Privatleute. Welcher Unterschied zwischen B2B und B2C wirkt typischerweise auf die Ansprache?",
    "options": {
      "A": "B2C-Käufe benötigen ein Buying Center mit mehreren Rollen",
      "B": "B2B-Kunden verzichten meist auf den Rechnungskauf",
      "C": "B2B-Käufe sind Impulskäufe einzelner Personen",
      "D": "B2B-Käufe sind oft rational, regelmäßig und im Team"
    },
    "answer": "D",
    "explanation": "Geschäftskunden kaufen häufig regelmäßig, nach festen Kriterien und mit mehreren Beteiligten. Privatkunden entscheiden öfter emotional und allein.",
    "id": 96
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Was beschreibt der Begriff Long Tail im Onlinehandel?",
    "options": {
      "A": "Die Aufteilung des Umsatzes nach Kundengruppen in A-, B- und C-Kunden",
      "B": "Viele Nischenartikel ergeben zusammen bedeutenden Umsatz",
      "C": "Die Dauer bis zum ersten Wiederkauf eines Neukunden im Shop",
      "D": "Ein schmales Sortiment mit wenigen Bestsellern"
    },
    "answer": "B",
    "explanation": "Der Long Tail beschreibt die Summe vieler selten gekaufter Nischenprodukte. Digitale Kanäle ermöglichen ein breites Sortiment ohne hohe Ladenfläche.",
    "id": 97
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Shop erstellt aus seinen besten Kunden eine Lookalike Audience bei einem Werbenetzwerk. Was ist das Ziel?",
    "options": {
      "A": "Frühere Besucher ohne Kauf erneut mit Anzeigen erreichen",
      "B": "Die besten Kunden per E-Mail zu Bewertungen des Shops einladen",
      "C": "Nutzer ausschließen, die bereits im Shop gekauft haben",
      "D": "Neue Nutzer ansprechen, die den besten Kunden ähneln"
    },
    "answer": "D",
    "explanation": "Lookalike Audiences nutzen Merkmale der Bestandskunden, um ähnliche Zielgruppen zu finden. Datenschutzrechtliche Voraussetzungen wie Einwilligung bleiben zu beachten.",
    "id": 98
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Die Zahl der Bestellungen auf einem Marktplatz steigt von 1,25 Mio. auf 1,5 Mio. im Jahr. Wie hoch ist das Wachstum?",
    "options": {
      "A": "1,2 Prozent, weil 1,5 durch 1,25 geteilt wird",
      "B": "25 Prozent, weil Zunahme durch 1 Mio. geteilt wird",
      "C": "20 Prozent, weil die Zunahme auf die Ausgangsbasis zählt",
      "D": "16,7 Prozent, weil die Zunahme auf den neuen Wert bezogen wird"
    },
    "answer": "C",
    "explanation": "Wachstumsrate = (neuer Wert - alter Wert) / alter Wert = 250.000 / 1.250.000 = 0,20. Der Bezug auf den neuen Wert ergäbe 16,7 Prozent und ist falsch.",
    "id": 99
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Händler setzt 18.000 Stück ab, der Markt umfasst 240.000 Stück. Wie hoch ist der mengenmäßige Marktanteil?",
    "options": {
      "A": "7,5 Prozent",
      "B": "0,75 Prozent",
      "C": "75 Prozent",
      "D": "13,3 Prozent"
    },
    "answer": "A",
    "explanation": "18.000 / 240.000 = 0,075, also 7,5 Prozent. Die anderen Werte entstehen durch falsche Division oder verrutschte Dezimalstellen.",
    "id": 100
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Was bedeutet Social Listening?",
    "options": {
      "A": "Beantworten von Kundenanfragen über soziale Medien",
      "B": "Schalten bezahlter Anzeigen an Nutzer mit passenden Interessen",
      "C": "Befragen von Kunden zu Werbeanzeigen per Online-Umfrage",
      "D": "Auswerten von Markenerwähnungen in sozialen Medien"
    },
    "answer": "D",
    "explanation": "Social Listening wertet öffentliche Beiträge zu Marke, Produkten und Wettbewerbern aus, um Stimmungen und Trends zu erkennen. Es ersetzt keine Befragung, ergänzt sie aber.",
    "id": 101
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welches Instrument eignet sich, um die Suchnachfrage nach einem Produktbegriff im Zeitverlauf zu vergleichen?",
    "options": {
      "A": "Google Trends mit relativem Suchinteresse im Zeitverlauf",
      "B": "Die Verkaufszahlen des Shops aus dem Warenwirtschaftssystem im Vorjahr",
      "C": "Eine Wettbewerberanalyse nach Porters fünf Kräften zur Marktrivalität",
      "D": "Der Net Promoter Score aus der Kundenbefragung des Shops"
    },
    "answer": "A",
    "explanation": "Google Trends zeigt relatives Suchinteresse im Zeitverlauf und nach Region. Es liefert Hinweise auf Saisonalität und Trends, aber keine absoluten Absatzzahlen.",
    "id": 102
  },
  {
    "domain": "markt_zielgruppe",
    "question": "In einer Konkurrenzanalyse vergleicht ein Shop eigene Preise, Lieferzeiten und Bewertungen systematisch mit denen von drei Wettbewerbern. Wie heißt das Vorgehen?",
    "options": {
      "A": "Cross-Selling anhand eines Kundenprofils",
      "B": "Benchmarking anhand eines Wettbewerbsprofils",
      "C": "Dropshipping anhand eines Sortimentsprofils",
      "D": "Outsourcing anhand eines Lieferantenprofils"
    },
    "answer": "B",
    "explanation": "Der systematische Vergleich mit Wettbewerbern anhand festgelegter Kriterien ist Benchmarking. Das Ergebnis zeigt Stärken, Schwächen und Handlungsbedarf.",
    "id": 103
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welche Daten sind für die Zielgruppenanalyse eines Onlineshops besonders nah am tatsächlichen Verhalten?",
    "options": {
      "A": "Persönliche Eindrücke einzelner Mitarbeiter",
      "B": "Schätzungen der Geschäftsführung über Kundenwünsche",
      "C": "Klickpfade, Käufe und Warenkörbe aus dem Shop-Tracking",
      "D": "Allgemeine Zeitungsberichte über Konsumtrends"
    },
    "answer": "C",
    "explanation": "Verhaltensdaten aus dem Shop zeigen, was Kunden tatsächlich tun. Schätzungen und Eindrücke sind subjektiv, Zeitungsberichte zu allgemein. Das Tracking setzt eine rechtmäßige Einwilligung voraus.",
    "id": 104
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welche Phase der Customer Journey beschreibt den Moment, in dem ein Interessent erstmals von einem Shop erfährt?",
    "options": {
      "A": "Retention, die Phase der Kundenbindung",
      "B": "Advocacy, die Phase der Weiterempfehlung",
      "C": "Checkout, die Phase der Zahlung",
      "D": "Awareness, die Phase der Aufmerksamkeit"
    },
    "answer": "D",
    "explanation": "In der Awareness-Phase wird der Interessent auf Marke oder Angebot aufmerksam. Danach folgen Consideration, Kauf, Bindung und Empfehlung.",
    "id": 105
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Was sind Touchpoints in der Customer Journey?",
    "options": {
      "A": "Die Standorte der Lagerhallen und Logistikpartner des Shops",
      "B": "Alle Kontaktpunkte zwischen Kunde und Marke, etwa Anzeige und Paket",
      "C": "Anrufe und E-Mails im Callcenter und im Kundenservice des Shops",
      "D": "Die angebotenen Zahlungsmethoden im Checkout und im Kundenkonto"
    },
    "answer": "B",
    "explanation": "Touchpoints umfassen jeden Kontakt, den ein Kunde mit der Marke hat, online wie offline. Ihre Analyse zeigt, wo die Journey gelingt oder abbricht.",
    "id": 106
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Onlineshop testet zwei Varianten einer Produktseite und verteilt den Verkehr zufällig. Wie heißt dieser Test?",
    "options": {
      "A": "Soll-Ist-Vergleich, bei dem Plan und Ergebnis verglichen werden",
      "B": "Penetrationstest, bei dem die Sicherheit geprüft wird",
      "C": "A/B-Test, bei dem zwei Varianten parallel geprüft werden",
      "D": "Stresstest, bei dem die Serverlast erhöht wird"
    },
    "answer": "C",
    "explanation": "Beim A/B-Test sehen verschiedene Besuchergruppen jeweils eine Variante. Aus dem Vergleich der Kennzahlen, etwa der Conversion Rate, ergibt sich, welche Variante besser wirkt.",
    "id": 107
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Warum ist die Altersgruppe allein oft eine schwache Grundlage für Zielgruppenbildung?",
    "options": {
      "A": "Menschen gleichen Alters haben sehr unterschiedliche Motive",
      "B": "Altersgruppen sind zu klein für eine Auswertung im Shop",
      "C": "Das Alter ist ein psychografisches Merkmal und schwer zu erfassen",
      "D": "Altersgruppen lassen sich nicht von Geschlechtergruppen trennen"
    },
    "answer": "A",
    "explanation": "Reine Demografie erklärt Verhalten nur begrenzt. Psychografische und verhaltensorientierte Merkmale beschreiben Motive und Lebensstile genauer und werden deshalb ergänzt.",
    "id": 108
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Die Sinus-Milieus ordnen Menschen nach ihrer sozialen Lage und welcher weiteren Dimension?",
    "options": {
      "A": "Berufsgruppe und Bildungsabschluss der Haushalte",
      "B": "Kaufkraft als reines Einkommensmerkmal",
      "C": "Wohnort, also Postleitzahl und Region der Haushalte",
      "D": "Grundorientierung, also Werte und Lebensstil"
    },
    "answer": "D",
    "explanation": "Die Sinus-Milieus kombinieren soziale Lage und Grundorientierung. Sie sind ein Beispiel für eine psychografische Segmentierung, die über Demografie hinausgeht.",
    "id": 109
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Wie unterscheiden sich Mikro- und Makroumwelt eines Unternehmens?",
    "options": {
      "A": "Mikroumwelt: eigene Beschäftigte und Abteilungen, Makroumwelt: Kunden und Lieferanten",
      "B": "Mikroumwelt: gesetzliche Vorgaben, Makroumwelt: Lieferanten und Wettbewerber des Shops",
      "C": "Mikroumwelt: Kunden und Lieferanten, Makroumwelt: allgemeine Rahmenbedingungen",
      "D": "Mikroumwelt: lokale Konkurrenz, Makroumwelt: internationale Konkurrenz im Onlinehandel"
    },
    "answer": "C",
    "explanation": "Kunden, Lieferanten, Wettbewerber und Partner bilden die Mikroumwelt. Wirtschaft, Politik, Technik, Gesellschaft, Natur und Recht gehören zur Makroumwelt, die man mit PESTEL analysiert.",
    "id": 110
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Händler stellt fest, dass 70 Prozent seiner Seitenaufrufe von Smartphones kommen, aber nur 35 Prozent der Bestellungen dort abgeschlossen werden. Welche Schlussfolgerung ist naheliegend?",
    "options": {
      "A": "Der mobile Checkout sollte auf Hürden geprüft werden",
      "B": "Mobile Besucher sollten mit Rabatten angesprochen werden",
      "C": "Das mobile Werbebudget sollte gekürzt werden",
      "D": "Der Shop sollte eine eigene App für Mobilnutzer entwickeln"
    },
    "answer": "A",
    "explanation": "Ein großer Besucheranteil mit unterdurchschnittlichem Bestellanteil weist auf mobile Usability-Probleme hin. Eine Analyse von Ladezeit, Formularen und Zahlungsarten ist sinnvoll.",
    "id": 111
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welche Information ist für eine Zielgruppenansprache laut Datenschutzrecht besonders sensibel und nur eingeschränkt verwendbar?",
    "options": {
      "A": "Die Lieferzeit der letzten Bestellung eines Kunden",
      "B": "Gesundheitsdaten, eine besondere Datenkategorie nach DSGVO",
      "C": "Der Kauf eines Standardartikels ohne Personenbezug im Detail",
      "D": "Die Anzahl der gekauften Artikel pro Kunde und Jahr"
    },
    "answer": "B",
    "explanation": "Gesundheitsdaten gehören nach der DSGVO zu den besonderen Kategorien und dürfen nur unter strengen Voraussetzungen verarbeitet werden. Gewöhnliche Bestelldaten sind weniger kritisch.",
    "id": 112
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Shop für Babyausstattung wirbt gezielt bei werdenden Eltern. Welcher Grundsatz der Zielgruppenwahl wird hier genutzt?",
    "options": {
      "A": "Preisdifferenzierung, weil die Gruppe höhere Preise akzeptiert",
      "B": "Handlungsrelevanz, weil die Gruppe ein klares Bedürfnis hat",
      "C": "Kostenführerschaft, weil bei der Gruppe geringere Werbekosten anfallen",
      "D": "Sortimentsbreite, weil die Gruppe möglichst viele Produktarten braucht"
    },
    "answer": "B",
    "explanation": "Eine Zielgruppe mit einem klar erkennbaren Bedarf ist handlungsrelevant: Ansprache, Sortiment und Timing lassen sich daran ausrichten.",
    "id": 113
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Händler befragt nur Kunden, die bereits mehrfach gekauft haben, und schließt daraus auf alle Interessenten. Welcher Fehler liegt vor?",
    "options": {
      "A": "Suggestivfragen, weil Stammkunden den Fragebogen positiv beantworten",
      "B": "Fehlende Rücklaufquote, weil Stammkunden selten antworten",
      "C": "Mangelnde Reliabilität, weil die Frageformulierung nicht geprüft wurde",
      "D": "Verzerrte Stichprobe, weil Nichtkäufer nicht vertreten sind"
    },
    "answer": "D",
    "explanation": "Die Auswahl ist nicht repräsentativ und erzeugt einen Selektionsfehler (Survivorship Bias). Aussagen über alle Interessenten sind damit nicht belastbar.",
    "id": 114
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Shop will wissen, warum Kunden den Warenkorb verlassen. Welche Methode liefert direkte Begründungen?",
    "options": {
      "A": "Eine kurze Exit-Befragung, ergänzt um Verhaltensdaten",
      "B": "Die Zahl der Newsletter-Abmeldungen im Monat",
      "C": "Der Vergleich der Bounce-Rate zwischen Desktop und Mobilgeräten",
      "D": "Die Auswertung der durchschnittlichen Sitzungsdauer im Shop"
    },
    "answer": "A",
    "explanation": "Direkte Aussagen der Abbrecher liefern Begründungen, die Verhaltensdaten allein nicht zeigen. Die Kombination beider Quellen ist am aussagekräftigsten.",
    "id": 115
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Ein Hersteller von Kaffeemaschinen sieht in Daten, dass die Nachfrage nach Siebträgermaschinen im Segment jährlich um 12 Prozent steigt, während Kapselmaschinen schrumpfen. Welche Konsequenz ist strategisch sinnvoll?",
    "options": {
      "A": "Die Mittel in die schrumpfenden Kapselmaschinen lenken",
      "B": "Die Preise der Kapselmaschinen vorsorglich anheben",
      "C": "Das Wachstumssegment stärker bearbeiten, Mittel umlenken",
      "D": "Beide Segmente gleich behandeln, weil sich Trends ausgleichen"
    },
    "answer": "C",
    "explanation": "Wachstumssegmente bieten bessere Chancen, schrumpfende Segmente binden Mittel mit sinkender Rendite. Die Marktanalyse dient genau dieser Priorisierung.",
    "id": 116
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welche Aussage über Marktpotenzial und Absatzpotenzial ist richtig?",
    "options": {
      "A": "Das Absatzpotenzial liegt über dem Marktpotenzial der Branche",
      "B": "Der Teil des Marktpotenzials, den ein Unternehmen erreichen kann",
      "C": "Beide Begriffe bezeichnen den Gesamtumsatz der Branche",
      "D": "Das Absatzpotenzial ist der Umsatz des Branchenführers"
    },
    "answer": "B",
    "explanation": "Das Absatzpotenzial bezieht sich auf das einzelne Unternehmen und liegt unterhalb oder höchstens auf der Höhe des Marktpotenzials aller Anbieter.",
    "id": 117
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welche Gefahr besteht, wenn ein Shop seine Zielgruppe zu breit definiert?",
    "options": {
      "A": "Die Ansprache wird präziser, aber die Reichweite sinkt",
      "B": "Die Kundenbindung steigt, weil mehr Gruppen erreicht werden",
      "C": "Das Sortiment muss kleiner werden, damit alle Gruppen passen",
      "D": "Die Ansprache wird beliebig, Streuverluste steigen"
    },
    "answer": "D",
    "explanation": "Eine unscharfe Zielgruppe führt zu allgemeinen Botschaften, geringer Relevanz und hohen Streuverlusten. Eine klare Segmentierung erlaubt gezieltere und günstigere Ansprache.",
    "id": 118
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Eine Kundenumfrage zeigt, dass Käufer die Lieferzeit weit wichtiger finden als den Preis. Wie sollte der Shop auf diese Erkenntnis reagieren?",
    "options": {
      "A": "Die Preise weiter senken, um die Kunden zu halten",
      "B": "Die Lieferzeit im Shop unverändert lassen und mehr Werbung schalten",
      "C": "Die Lieferzeit als Argument betonen und Logistik verbessern",
      "D": "Zunächst eine weitere Umfrage abwarten, bevor etwas geschieht"
    },
    "answer": "C",
    "explanation": "Ein für Kunden wichtiges Kriterium gehört in Angebot und Kommunikation. Daraus folgt, Lieferversprechen zu verbessern und sichtbar zu machen.",
    "id": 119
  },
  {
    "domain": "markt_zielgruppe",
    "question": "Welche Datenquelle eignet sich am besten, um die Kaufkraft einer Region für die Marktbearbeitung zu vergleichen?",
    "options": {
      "A": "Amtliche Statistiken zu Einkommen und Kaufkraft",
      "B": "Die Zahl der Bestellungen aus der Region im vorigen Jahr",
      "C": "Die Reichweite der Anzeigen des Shops in der Region",
      "D": "Die Anzahl der Wettbewerber im Onlinehandel der Region"
    },
    "answer": "A",
    "explanation": "Kaufkraftdaten stammen aus amtlichen Statistiken oder spezialisierten Instituten und eignen sich für regionale Vergleiche. Eigene Bestellzahlen, Anzeigenreichweite und Wettbewerberzahl sagen nichts über die Kaufkraft der Region.",
    "id": 120
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Shop für Gartengeräte verkauft bisher nur in Deutschland und beginnt nun, dieselben Produkte in Österreich anzubieten. Welcher Wachstumsstrategie der Ansoff-Matrix entspricht das?",
    "options": {
      "A": "Marktdurchdringung: bestehende Produkte in bestehenden Märkten.",
      "B": "Marktentwicklung: bestehende Produkte in neuen Märkten.",
      "C": "Produktentwicklung: neue Produkte in bestehenden Märkten.",
      "D": "Diversifikation: neue Produkte in neuen Märkten."
    },
    "answer": "B",
    "explanation": "Bei der Marktentwicklung werden bestehende Produkte in neuen Märkten angeboten, hier einem zusätzlichen Land. Neue Produkte würden zur Produktentwicklung oder Diversifikation gehören.",
    "id": 121
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Online-Händler für Laufschuhe nimmt zusätzlich eine eigene Trailrunning-Bekleidungslinie ins Sortiment und verkauft sie an seine bisherigen Kunden. Welche Ansoff-Strategie ist das?",
    "options": {
      "A": "Marktentwicklung: bestehende Produkte für neue Märkte.",
      "B": "Marktdurchdringung: Steigerung des Absatzes der bekannten Schuhe.",
      "C": "Diversifikation: neue Produkte für neue Märkte.",
      "D": "Produktentwicklung: neue Produkte für bestehende Märkte."
    },
    "answer": "D",
    "explanation": "Neue Produkte für den bestehenden Kundenkreis sind die Produktentwicklung. Von Marktentwicklung spräche man bei neuen Zielgruppen, von Diversifikation bei neuen Produkten und neuen Märkten.",
    "id": 122
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein deutscher Möbelshop gründet einen Online-Dienst für Fahrzeugvermietung in Spanien. Wie heißt diese Wachstumsstrategie in der Ansoff-Matrix?",
    "options": {
      "A": "Marktentwicklung, weil lediglich ein Land hinzukommt.",
      "B": "Diversifikation, weil Produkt und Markt beide neu sind.",
      "C": "Marktdurchdringung, weil der Händler bereits bekannt ist.",
      "D": "Produktentwicklung, weil das Angebot erweitert wird."
    },
    "answer": "B",
    "explanation": "Bei der Diversifikation sind sowohl Produkt als auch Markt neu. Das ist die risikoreichste Strategie der Ansoff-Matrix.",
    "id": 123
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Händler liefert Kaffee direkt aus Deutschland an Verbraucher in Dänemark, ohne Zwischenhändler. Welche Exportform liegt vor?",
    "options": {
      "A": "Direkter Export mit eigenem Verkauf an Endkunden im Ausland.",
      "B": "Indirekter Export über eine inländische Handelsagentur.",
      "C": "Gründung einer eigenen Produktionsstätte im Zielland.",
      "D": "Lizenzvergabe an einen ausländischen Vertriebspartner."
    },
    "answer": "A",
    "explanation": "Beim direkten Export verkauft der Anbieter selbst ohne inländische Zwischenstufe in das Zielland. Beim indirekten Export schaltet er einen inländischen Mittler ein.",
    "id": 124
  },
  {
    "domain": "absatzmaerkte",
    "question": "Zwei Unternehmen aus Deutschland und Polen gründen gemeinsam eine Gesellschaft, die den polnischen Markt bearbeitet und deren Gewinne und Risiken sie teilen. Wie heißt diese Form des Markteintritts?",
    "options": {
      "A": "Franchising.",
      "B": "Lizenzvergabe.",
      "C": "Direktexport.",
      "D": "Joint Venture."
    },
    "answer": "D",
    "explanation": "Ein Joint Venture ist ein gemeinsames Unternehmen mehrerer Partner mit geteiltem Kapital, Risiko und Gewinn. Bei der Lizenz bleibt der Lizenzgeber rechtlich getrennt und erhält Gebühren.",
    "id": 125
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Hersteller erlaubt einem ausländischen Partner gegen Gebühr, seine Marke und sein Verfahren in dessen Land zu nutzen. Welche Markteintrittsform ist das?",
    "options": {
      "A": "Lizenzvergabe, mit geringem Kapitaleinsatz und geringer Kontrolle.",
      "B": "Tochtergesellschaft, mit hohem Kapitaleinsatz und voller Kontrolle.",
      "C": "Direktexport, mit eigenem Vertrieb ohne Partner.",
      "D": "Joint Venture, mit geteiltem Eigentum an einer neuen Gesellschaft."
    },
    "answer": "A",
    "explanation": "Bei der Lizenzvergabe gestattet der Lizenzgeber die Nutzung gegen Entgelt. Das erfordert wenig Kapital, der Lizenzgeber hat aber weniger Kontrolle über die Umsetzung als bei einer Tochtergesellschaft.",
    "id": 126
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein kleiner Händler will mit wenig Fixkosten schnell in Frankreich verkaufen und nutzt dafür einen großen Online-Marktplatz. Welcher Vorteil ist typisch?",
    "options": {
      "A": "Hohe Kontrolle über Kundendaten und Markenauftritt ohne Gebühren.",
      "B": "Kostenloser Marktzugang ohne vertragliche Bedingungen des Betreibers.",
      "C": "Geringer Einstiegsaufwand und sofortige Reichweite gegen Provision.",
      "D": "Eigene Preishoheit ohne Vergleichbarkeit mit Angeboten anderer Händler."
    },
    "answer": "C",
    "explanation": "Marktplätze bieten Reichweite, Zahlungsabwicklung und Vertrauen und kosten meist Provision. Dafür bleiben Kundendaten und Marke beim Marktplatz stärker geschützt, und Wettbewerber verkaufen dort ebenfalls.",
    "id": 127
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein deutscher Händler verkauft eine Maschine zur Incoterms-Klausel DAP Wien. Wer trägt die Kosten der Einfuhrverzollung in Österreich?",
    "options": {
      "A": "Der Spediteur, weil er den Transport nach Wien durchführt.",
      "B": "Der Käufer, denn bei DAP endet die Lieferpflicht vor der Einfuhr.",
      "C": "Beide Parteien teilen die Zollkosten zu gleichen Teilen.",
      "D": "Der Verkäufer, weil er die Lieferung bis zum Käufer in Wien abwickelt."
    },
    "answer": "B",
    "explanation": "Bei DAP trägt der Verkäufer Kosten und Gefahr bis zum benannten Ort, ohne die Einfuhrabfertigung. Der Käufer erledigt und bezahlt die Einfuhrverzollung und trägt die Abgaben.",
    "id": 128
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Händler möchte, dass ein Verbraucher aus der Schweiz keine Zoll- oder Steuerforderungen bei Lieferung zahlen muss. Welche Klausel passt am besten?",
    "options": {
      "A": "EXW, bei der der Käufer die Ware im Werk des Verkäufers abholt.",
      "B": "FOB, eine Klausel für den Seetransport mit Übergabe an Bord.",
      "C": "DDP, weil der Verkäufer alle Abgaben bis zur Lieferung trägt.",
      "D": "FCA, bei der die Ware an den Frachtführer übergeben wird."
    },
    "answer": "C",
    "explanation": "DDP ist die Klausel mit der größten Verkäuferverantwortung einschließlich Einfuhrabgaben. EXW und FCA verlagern Kosten früh auf den Käufer, FOB gilt nur für den Seetransport.",
    "id": 129
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Käufer aus Italien will die bestellte Ware selbst im Lager des Verkäufers in Deutschland abholen und alle weiteren Kosten tragen. Welche Incoterms-Klausel passt?",
    "options": {
      "A": "DAP, bei der der Verkäufer bis zum Zielort liefert.",
      "B": "CIF, bei der der Verkäufer Fracht und Versicherung zahlt.",
      "C": "EXW, der Verkäufer stellt die Ware nur zur Abholung bereit.",
      "D": "DDP, bei der der Verkäufer alles bis zum Käufer erledigt."
    },
    "answer": "C",
    "explanation": "Bei EXW trägt der Verkäufer so wenig wie möglich: Er stellt die Ware bereit. Transport, Ausfuhr und Einfuhr organisiert der Käufer. DDP, CIF und DAP verpflichten den Verkäufer weitergehend.",
    "id": 130
  },
  {
    "domain": "absatzmaerkte",
    "question": "Welche Aussage zur Rechtsnatur der Incoterms Rules 2020 trifft zu?",
    "options": {
      "A": "Sie gelten für den Handel innerhalb der Europäischen Union.",
      "B": "Sie sind Gesetze der Europäischen Union und gelten kraft Verordnung.",
      "C": "Sie sind zu vereinbarende Klauseln für Kosten und Gefahrübergang.",
      "D": "Sie regeln vor allem den Übergang des Eigentums an der Ware."
    },
    "answer": "C",
    "explanation": "Incoterms gelten nur, wenn sie vereinbart werden. Sie regeln Kostenverteilung, Pflichten und Gefahrübergang, nicht aber den Eigentumsübergang oder Zahlungsbedingungen. Sie gelten weltweit.",
    "id": 131
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein deutscher Online-Händler liefert seit Juli 2021 an Privatkunden in mehreren EU-Ländern. Ab welcher Gesamtschwelle der innergemeinschaftlichen B2C-Lieferungen gilt grundsätzlich die Umsatzsteuer des Bestimmungslandes?",
    "options": {
      "A": "Bei mehr als 100.000 Euro im Jahr.",
      "B": "Bei mehr als 1.000 Euro im Jahr.",
      "C": "Bei mehr als 10.000 Euro im Jahr.",
      "D": "Bei mehr als 35.000 Euro im Jahr."
    },
    "answer": "C",
    "explanation": "Seit dem 1. Juli 2021 gilt EU-weit eine Schwelle von 10.000 Euro für Fernverkäufe an Privatkunden. Darüber wird im Bestimmungsland versteuert, was man über den One-Stop-Shop zentral abwickeln kann.",
    "id": 132
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Shop liefert Schuhe im Wert von 14.000 Euro im Jahr an Kunden in Frankreich und Spanien, sonst nirgends. Welche steuerliche Folge hat das?",
    "options": {
      "A": "Es entsteht eine Zollschuld wie bei einer Einfuhr aus einem Drittland.",
      "B": "Es gilt weiter die deutsche Umsatzsteuer, die Lieferschwelle ist ohne Bedeutung.",
      "C": "Die Schwelle ist überschritten, die Umsatzsteuer des Bestimmungslandes gilt.",
      "D": "Er muss sich in beiden Ländern registrieren und darf den OSS nicht nutzen."
    },
    "answer": "C",
    "explanation": "Mit über 10.000 Euro grenzüberschreitender B2C-Lieferungen gilt der Steuersatz des Verbrauchslandes. Das Verfahren OSS erlaubt die zentrale Meldung beim Bundeszentralamt für Steuern. Zoll fällt innerhalb der EU nicht an.",
    "id": 133
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein deutscher Händler liefert an einen Verbraucher in der Schweiz. Was gilt für die Umsatzsteuer in Deutschland?",
    "options": {
      "A": "Die Lieferung kann als Ausfuhr steuerfrei sein, wenn der Nachweis vorliegt.",
      "B": "Die Lieferung unterliegt der schweizerischen Umsatzsteuer, die der Händler abführt.",
      "C": "Die Lieferung ist steuerfrei, sobald das Paket verschickt wurde, ohne Nachweis.",
      "D": "Die deutsche Umsatzsteuer fällt zusätzlich zu den Schweizer Abgaben an."
    },
    "answer": "A",
    "explanation": "Lieferungen in Drittländer wie die Schweiz sind als Ausfuhr grundsätzlich steuerfrei, wenn die Ausfuhr nachgewiesen wird. Die Einfuhrabgaben fallen dann in der Schweiz an.",
    "id": 134
  },
  {
    "domain": "absatzmaerkte",
    "question": "Wofür benötigt ein Online-Händler, der regelmäßig Waren außerhalb der EU versendet, eine EORI-Nummer?",
    "options": {
      "A": "Zur Identifizierung gegenüber dem Zoll bei Anmeldungen.",
      "B": "Zur Eintragung in das Handelsregister des Ziellandes.",
      "C": "Zur Freischaltung eines neuen Marktplatzkontos im Ausland.",
      "D": "Zur Registrierung seiner eigenen Marke im Zielland."
    },
    "answer": "A",
    "explanation": "Die EORI-Nummer ist die Registrierungs- und Identifikationsnummer für Wirtschaftsbeteiligte im Zollverkehr der EU. Sie wird bei Zollanmeldungen verwendet und hat mit Marken oder Registern nichts zu tun.",
    "id": 135
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein deutscher Händler verkauft nach Großbritannien. Was gilt seit dem 1. Januar 2021?",
    "options": {
      "A": "Großbritannien ist Drittland, daher sind Zollanmeldungen nötig.",
      "B": "Formalitäten gelten erst, wenn die Ware mehr als 5.000 Euro wert ist.",
      "C": "Es entfallen bei Lieferungen sowohl Steuern als auch Zölle.",
      "D": "Es gilt weiter der EU-Binnenmarkt ohne Zollformalitäten."
    },
    "answer": "A",
    "explanation": "Seit dem Austritt aus der EU und dem Ende der Übergangsphase ist Großbritannien Drittland. Lieferungen erfordern Zollanmeldung und Nachweise, eine Wertgrenze ändert das nicht.",
    "id": 136
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Spielzeug wird aus einem Drittland in die EU eingeführt. Welche Steuer wird bei der Einfuhr erhoben?",
    "options": {
      "A": "Eine zusätzliche Gewerbesteuer, die das Zollamt erhebt.",
      "B": "Die Körperschaftsteuer des Importeurs auf den Warenwert.",
      "C": "Die Einfuhrumsatzsteuer, möglicherweise zusätzlich Zoll.",
      "D": "Die Grunderwerbsteuer für das Lager des Importeurs."
    },
    "answer": "C",
    "explanation": "Bei der Einfuhr aus einem Drittland fällt die Einfuhrumsatzsteuer an, je nach Ware auch Zoll. Ertragssteuern und Grunderwerbsteuer sind keine Einfuhrabgaben.",
    "id": 137
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Händler bewertet drei Länder mit einer Nutzwertanalyse. Land A erhält für Marktgröße (Gewicht 40 Prozent) 8 Punkte, für Wettbewerb (30 Prozent) 5 Punkte und für Logistik (30 Prozent) 6 Punkte. Wie hoch ist der Gesamtnutzwert?",
    "options": {
      "A": "6,0 Punkte.",
      "B": "6,5 Punkte.",
      "C": "19,0 Punkte.",
      "D": "7,2 Punkte."
    },
    "answer": "B",
    "explanation": "Nutzwert gleich Summe aus Gewicht mal Punkte: 0,4 mal 8 gleich 3,2, dazu 0,3 mal 5 gleich 1,5 und 0,3 mal 6 gleich 1,8. Das ergibt 6,5 Punkte. Die Summe der Punkte ohne Gewichte wäre 19.",
    "id": 138
  },
  {
    "domain": "absatzmaerkte",
    "question": "Land B erhält bei denselben Gewichten (Marktgröße 40, Wettbewerb 30, Logistik 30 Prozent) die Punkte 6, 8 und 7. Land A kam auf 6,5 Punkte. Wie ist das Ergebnis zu lesen?",
    "options": {
      "A": "Land B erreicht 6,9 Punkte und liegt vor Land A.",
      "B": "Land B erreicht 7,5 Punkte und ist deutlich besser als Land A.",
      "C": "Land B erreicht 6,5 Punkte und ist gleichauf mit Land A.",
      "D": "Land B erreicht 6,1 Punkte und liegt hinter Land A."
    },
    "answer": "A",
    "explanation": "0,4 mal 6 gleich 2,4, dazu 0,3 mal 8 gleich 2,4 und 0,3 mal 7 gleich 2,1. Die Summe beträgt 6,9 Punkte und liegt damit über den 6,5 Punkten von Land A.",
    "id": 139
  },
  {
    "domain": "absatzmaerkte",
    "question": "Bei der PESTEL-Analyse eines Zielmarktes wird geprüft, welche Verbraucherschutzvorschriften und Zollregeln gelten. Zu welchem Faktor gehören diese Punkte?",
    "options": {
      "A": "Ökologische Umfeldfaktoren des Zielmarktes.",
      "B": "Soziokulturelle Umfeldfaktoren des Zielmarktes.",
      "C": "Technologische Umfeldfaktoren des Zielmarktes.",
      "D": "Politisch-rechtliche Umfeldfaktoren."
    },
    "answer": "D",
    "explanation": "Verbraucherschutz und Zoll sind rechtliche und politische Rahmenbedingungen. Soziokulturell wären Werte und Lebensstile, technologisch die Infrastruktur, ökologisch Umweltauflagen.",
    "id": 140
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Markt hat laut Hofstede einen hohen Wert bei der Unsicherheitsvermeidung. Wie sollte der Shop darauf reagieren?",
    "options": {
      "A": "Mit Fokus auf Spontankäufe durch Zeitdruck-Aktionen.",
      "B": "Mit kreativen Experimenten bei Layout und Bestellablauf.",
      "C": "Mit klaren Garantien und sicheren Bezahlmethoden.",
      "D": "Mit Fokus auf Preisnachlässe statt auf Informationen."
    },
    "answer": "C",
    "explanation": "Kulturen mit hoher Unsicherheitsvermeidung bevorzugen Sicherheit, Regeln und klare Informationen. Garantien, Details und vertraute Bezahlarten stärken das Vertrauen.",
    "id": 141
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Shop übersetzt seine Texte nicht nur, sondern passt auch Maße, Währung, Bilder und Redewendungen an das Zielland an. Wie heißt dieses Vorgehen?",
    "options": {
      "A": "Lokalisierung.",
      "B": "Internationalisierung der Warenlogistik.",
      "C": "Reine Übersetzung.",
      "D": "Standardisierung ohne Anpassung."
    },
    "answer": "A",
    "explanation": "Lokalisierung bedeutet, Angebot und Auftritt an Sprache, Kultur, Recht und Gewohnheiten des Zielmarktes anzupassen. Eine reine Übersetzung bleibt bei den Wörtern stehen.",
    "id": 142
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Händler will in den Niederlanden verkaufen und fragt nach dem dort besonders verbreiteten Online-Bezahlverfahren. Welches ist das?",
    "options": {
      "A": "Twint.",
      "B": "iDEAL.",
      "C": "Bizum.",
      "D": "MB Way."
    },
    "answer": "B",
    "explanation": "In den Niederlanden ist iDEAL das dominierende Online-Bezahlverfahren. Bizum ist in Spanien, Twint in der Schweiz und MB Way in Portugal verbreitet.",
    "id": 143
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Händler plant den Eintritt in den Schweizer Markt und möchte das dort beliebte mobile Bezahlverfahren anbieten. Welches ist das?",
    "options": {
      "A": "Bancontact.",
      "B": "Swish.",
      "C": "iDEAL.",
      "D": "Twint."
    },
    "answer": "D",
    "explanation": "Twint ist in der Schweiz ein weit verbreitetes Bezahlverfahren. iDEAL gehört zu den Niederlanden, Bancontact zu Belgien und Swish zu Schweden.",
    "id": 144
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Kunde aus Frankreich ruft den deutschen Shop auf und wird sofort auf eine französische Länderversion umgeleitet, ohne vorher gefragt zu werden. Was sagt die Geoblocking-Verordnung dazu?",
    "options": {
      "A": "Zulässig ab einem Bestellwert von 100 Euro im Warenkorb.",
      "B": "Zulässig, weil der Händler sein Angebot selbst bestimmt.",
      "C": "Verboten, sobald der Kunde aus einem EU-Land zugreift.",
      "D": "Nur mit ausdrücklicher Zustimmung des Kunden zulässig."
    },
    "answer": "D",
    "explanation": "Eine automatische Umleitung ohne ausdrückliche Zustimmung ist untersagt. Der Kunde muss die gewünschte Version erreichen können. Eine Wertgrenze gibt es dafür nicht.",
    "id": 145
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein deutscher Großhändler verkauft Maschinenteile an einen Händler in Schweden, ohne dass der Vertrag eine Rechtswahl enthält. Welches Regelwerk kann automatisch gelten?",
    "options": {
      "A": "Das deutsche Widerrufsrecht für alle Unternehmer.",
      "B": "Die Brüssel-Ia-Verordnung zur Zuständigkeit der Gerichte.",
      "C": "Das UN-Kaufrecht (CISG), sofern nicht ausgeschlossen.",
      "D": "Das nationale Verbraucherrecht des Käuferlandes."
    },
    "answer": "C",
    "explanation": "Das UN-Kaufrecht erfasst internationale Warenkaufverträge zwischen Unternehmen aus Vertragsstaaten und gilt, wenn es nicht ausdrücklich ausgeschlossen ist. Für Verbraucherverträge gilt es nicht.",
    "id": 146
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein deutscher Händler kalkuliert in Euro, verkauft aber in Schweizer Franken. Der Frankenkurs sinkt im Vergleich zum Euro. Was bedeutet das für ihn?",
    "options": {
      "A": "Es ändert sich nichts, da der Händler in Euro kalkuliert.",
      "B": "Der Erlös in Euro sinkt, es besteht ein Wechselkursrisiko.",
      "C": "Die Ware wird dadurch von der Umsatzsteuer befreit.",
      "D": "Der Erlös in Euro steigt bei gleichem Frankenpreis."
    },
    "answer": "B",
    "explanation": "Verkauft man in Fremdwährung, schwankt der Euro-Erlös mit dem Kurs. Fällt der Franken, sind die Einnahmen in Euro geringer. Abhilfe bieten Preisanpassungen oder Kurssicherung.",
    "id": 147
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Artikel kostet 45,90 Euro. Ein Euro entspricht 0,95 Schweizer Franken. Welchen Frankenpreis erhält man bei reiner Umrechnung?",
    "options": {
      "A": "43,61 Franken.",
      "B": "40,12 Franken.",
      "C": "48,32 Franken.",
      "D": "46,85 Franken."
    },
    "answer": "A",
    "explanation": "45,90 mal 0,95 ergibt 43,605, gerundet 43,61 Franken. Durch Teilen statt Multiplizieren käme man fälschlich auf 48,32.",
    "id": 148
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Händler verkauft an Kunden in Polen und lagert Ware in einem Lager in Polen. Was ist ein Vorteil?",
    "options": {
      "A": "Kein Bedarf mehr an Umsatzsteueranmeldungen in Polen oder der EU.",
      "B": "Wegfall der Verpackungsregistrierung im gesamten Zielland.",
      "C": "Kürzere Lieferzeiten und niedrigere Versand- und Retourenkosten.",
      "D": "Keine Notwendigkeit mehr, Retouren und Garantiefälle zu bearbeiten."
    },
    "answer": "C",
    "explanation": "Ein lokales Lager verkürzt Wege, senkt Kosten und verbessert das Kundenerlebnis. Steuer- und Verpackungspflichten im Zielland entstehen dadurch eher zusätzlich.",
    "id": 149
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Markt hat ein Marktvolumen von 2.500.000 Euro. Der eigene Umsatz beträgt 150.000 Euro. Wie hoch ist der Marktanteil?",
    "options": {
      "A": "16,7 Prozent.",
      "B": "6 Prozent.",
      "C": "0,6 Prozent.",
      "D": "60 Prozent."
    },
    "answer": "B",
    "explanation": "Marktanteil gleich eigener Umsatz geteilt durch Marktvolumen: 150.000 durch 2.500.000 gleich 0,06, also 6 Prozent.",
    "id": 150
  },
  {
    "domain": "absatzmaerkte",
    "question": "Der eigene Umsatz beträgt 150.000 Euro, der Umsatz des größten Wettbewerbers 600.000 Euro. Wie hoch ist der relative Marktanteil?",
    "options": {
      "A": "25,0.",
      "B": "0,25.",
      "C": "4,0.",
      "D": "0,75."
    },
    "answer": "B",
    "explanation": "Relativer Marktanteil gleich eigener Marktanteil geteilt durch den Marktanteil des größten Wettbewerbers: 150.000 durch 600.000 gleich 0,25. Der Wert unter eins zeigt, dass man hinter dem Marktführer liegt.",
    "id": 151
  },
  {
    "domain": "absatzmaerkte",
    "question": "Das Marktvolumen eines Landes beträgt 2,5 Millionen Euro, das Marktpotenzial 4,0 Millionen Euro. Wie hoch ist der Sättigungsgrad?",
    "options": {
      "A": "62,5 Prozent.",
      "B": "160 Prozent.",
      "C": "37,5 Prozent.",
      "D": "6,25 Prozent."
    },
    "answer": "A",
    "explanation": "Sättigungsgrad gleich Marktvolumen geteilt durch Marktpotenzial: 2,5 durch 4,0 gleich 0,625, also 62,5 Prozent. Der Markt ist damit noch nicht ausgeschöpft.",
    "id": 152
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Marktplatz berechnet 15 Prozent Provision auf den Verkaufspreis. Ein Artikel wird für 80 Euro verkauft. Welchen Betrag erhält der Händler vor weiteren Kosten?",
    "options": {
      "A": "12,00 Euro.",
      "B": "92,00 Euro.",
      "C": "65,00 Euro.",
      "D": "68,00 Euro."
    },
    "answer": "D",
    "explanation": "15 Prozent von 80 Euro sind 12 Euro Provision. 80 minus 12 ergibt 68 Euro Auszahlung. Der Betrag von 12 Euro ist nur die Gebühr, nicht der Erlös.",
    "id": 153
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Händler will Lampen im gesamten EWR verkaufen. Was kennzeichnet die CE-Kennzeichnung?",
    "options": {
      "A": "Sie zeigt an, dass die Ware in Europa gefertigt wurde.",
      "B": "Der Hersteller erklärt damit die Konformität mit EU-Anforderungen.",
      "C": "Sie ersetzt beim Import die Zollanmeldung beim Zollamt.",
      "D": "Sie ist ein Gütesiegel einer Verbraucherorganisation mit freiwilliger Prüfung."
    },
    "answer": "B",
    "explanation": "Mit der CE-Kennzeichnung erklärt der Hersteller die Konformität mit den EU-Vorgaben. Sie ist kein Herkunftszeichen und kein Gütesiegel, und sie ersetzt keine Zollformalitäten.",
    "id": 154
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Händler verkauft Haushaltsgeräte in mehreren EU-Ländern. Welche Anforderung an die Gebrauchsanleitung ist zu beachten?",
    "options": {
      "A": "Eine Anleitung ist bei Elektronik, aber bei Haushaltsgeräten entbehrlich.",
      "B": "Anleitungen sind im Land des Herstellers, aber nicht im Zielland Pflicht.",
      "C": "Eine englische Anleitung genügt für den Verkauf in der Europäischen Union.",
      "D": "Sie müssen in einer verständlichen Sprache des Ziellandes vorliegen."
    },
    "answer": "D",
    "explanation": "Produktsicherheitsvorschriften verlangen, dass Hinweise für Verbraucher verständlich sind. Die Mitgliedstaaten bestimmen dazu die Sprache. Eine allein englische Fassung genügt häufig nicht.",
    "id": 155
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein deutscher Händler versendet verpackte Ware erstmals nach Frankreich. Welche Pflicht kommt hinzu?",
    "options": {
      "A": "Er muss die dortigen Verpackungsvorschriften beachten und sich registrieren.",
      "B": "Er muss seine deutschen Verpackungen entsprechend dem deutschen Recht beschriften.",
      "C": "Er braucht nichts zu beachten, da die deutsche Lizenz im EU-Ausland mitgilt.",
      "D": "Er muss die Verpackungen vor dem Versand beim Zoll des Ziellandes anmelden."
    },
    "answer": "A",
    "explanation": "Verpackungspflichten gelten nach dem Recht des Landes, in dem Verpackungen an Endkunden in Verkehr gebracht werden. Die deutsche Systembeteiligung deckt Frankreich nicht ab.",
    "id": 156
  },
  {
    "domain": "absatzmaerkte",
    "question": "Was bezeichnet der Harmonisierte System-Code (HS-Code) im Außenhandel?",
    "options": {
      "A": "Eine international einheitliche Warennummer mit sechs Stellen.",
      "B": "Die Registrierungsnummer des Händlers beim zuständigen Finanzamt.",
      "C": "Die Seriennummer einer einzelnen Sendung im Zielland.",
      "D": "Die Kennnummer der Spedition im jeweiligen Zielland."
    },
    "answer": "A",
    "explanation": "Der HS-Code klassifiziert Waren weltweit einheitlich auf sechs Stellen. Die EU ergänzt weitere Stellen. Er bestimmt unter anderem Zollsatz und Einfuhrbedingungen.",
    "id": 157
  },
  {
    "domain": "absatzmaerkte",
    "question": "Eine Ware wird aus einem Drittland importiert: Warenwert 1.000 Euro, Fracht 80 Euro, Versicherung 20 Euro bis zur EU-Grenze, Zollsatz 4 Prozent. Wie hoch ist der Zoll?",
    "options": {
      "A": "52,00 Euro.",
      "B": "4,00 Euro.",
      "C": "40,00 Euro.",
      "D": "44,00 Euro."
    },
    "answer": "D",
    "explanation": "Der Zollwert enthält Fracht und Versicherung bis zur EU-Grenze: 1.000 plus 80 plus 20 gleich 1.100 Euro. Vier Prozent davon sind 44 Euro. Nur vom Warenwert ergäben sich 40 Euro.",
    "id": 158
  },
  {
    "domain": "absatzmaerkte",
    "question": "Bei derselben Einfuhr (Zollwert 1.100 Euro, Zoll 44 Euro, Umsatzsteuersatz 19 Prozent) wird die Einfuhrumsatzsteuer berechnet. Welcher Betrag ist richtig?",
    "options": {
      "A": "209,00 Euro.",
      "B": "217,36 Euro.",
      "C": "228,00 Euro.",
      "D": "44,00 Euro."
    },
    "answer": "B",
    "explanation": "Bemessungsgrundlage sind Zollwert plus Zoll, also 1.144 Euro. Davon 19 Prozent ergeben 217,36 Euro. Ohne den Zoll in der Basis käme man auf 209 Euro.",
    "id": 159
  },
  {
    "domain": "absatzmaerkte",
    "question": "Eine Ware wird per Containerschiff transportiert. Der Verkäufer zahlt Fracht und Versicherung bis zum Zielhafen. Welche Klausel passt, die nur für See- und Binnenschiffstransport gilt?",
    "options": {
      "A": "DAP.",
      "B": "EXW.",
      "C": "CIF.",
      "D": "CPT."
    },
    "answer": "C",
    "explanation": "CIF kann nur für See- und Binnenschifftransport verwendet werden. Der Verkäufer zahlt Fracht und Versicherung bis zum Bestimmungshafen. CPT gilt für jede Transportart, EXW und DAP regeln andere Pflichten.",
    "id": 160
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Händler möchte Verbrauchern in Norwegen garantieren, dass bei Lieferung keine Zoll- oder Steuernachzahlung anfällt. Welche Klausel eignet sich?",
    "options": {
      "A": "FCA, weil die Ware beim Spediteur übergeben wird.",
      "B": "DDP, weil der Verkäufer Einfuhrabgaben trägt.",
      "C": "EXW, weil der Käufer alles übernimmt.",
      "D": "DAP, weil der Käufer Einfuhrabgaben trägt."
    },
    "answer": "B",
    "explanation": "Nur bei DDP trägt der Verkäufer auch die Einfuhrabgaben. Bei DAP muss der Käufer verzollen, bei FCA und EXW übernimmt er noch mehr Kosten.",
    "id": 161
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Händler verkauft Pakete aus einem Drittland an EU-Verbraucher, jeweils mit einem Warenwert bis 150 Euro. Wofür steht das Verfahren IOSS?",
    "options": {
      "A": "Für ein internationales Zahlungsverfahren zwischen Banken.",
      "B": "Für die steuerfreie Einfuhr aller Sendungen ohne Anmeldung und ohne Prüfung durch den Zoll.",
      "C": "Für den Import-One-Stop-Shop zur Umsatzsteuer bei kleinen Sendungen.",
      "D": "Für die Registrierung von Verpackungen im Zielland."
    },
    "answer": "C",
    "explanation": "Das Verfahren IOSS vereinfacht die Umsatzsteuer bei Fernverkäufen aus Drittländern an Verbraucher in der EU bei Sendungen bis 150 Euro. Es ist keine Steuerbefreiung und kein Zahlungsverfahren.",
    "id": 162
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Shop betreibt Sprachversionen für Frankreich und Belgien. Wofür dient das Hreflang-Attribut?",
    "options": {
      "A": "Es ermittelt die bevorzugte Zahlungsart eines Landes für den Checkout.",
      "B": "Es zeigt Suchmaschinen, welche Länderversion für welche Nutzer gilt.",
      "C": "Es berechnet die Umsatzsteuer für Bestellungen im Zielland.",
      "D": "Es verschlüsselt die Zahlungsdaten der Kunden im Checkout."
    },
    "answer": "B",
    "explanation": "Mit Hreflang zeigen Betreiber Suchmaschinen die Zuordnung von Seitenversionen zu Sprache und Region. Das vermeidet doppelte Inhalte und leitet Nutzer zur passenden Version.",
    "id": 163
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Händler überlegt, ob er für den französischen Markt eine eigene .fr-Domain, eine Subdomain oder ein Unterverzeichnis nutzen soll. Was spricht für die länderspezifische Domain?",
    "options": {
      "A": "Sie ersetzt die Pflicht zur Anbieterkennzeichnung.",
      "B": "Sie ist die günstigste und am einfachsten zu pflegende Lösung und braucht keinen Aufbau eigener Autorität.",
      "C": "Sie verhindert jede Konkurrenz im französischen Zielland.",
      "D": "Das stärkste Länder-Signal und Vertrauen, aber mehr Pflegeaufwand."
    },
    "answer": "D",
    "explanation": "Eine länderspezifische Domain ist ein klares lokales Signal, bedeutet aber getrennte Pflege und Aufbau von Autorität. Ein Unterverzeichnis ist einfacher, aber weniger eindeutig.",
    "id": 164
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Händler plant, an Verbraucher in der Schweiz zu verkaufen, und fragt, ob dort das 14-tägige EU-Widerrufsrecht automatisch gilt. Was trifft zu?",
    "options": {
      "A": "Die Schweiz verlangt eine Widerrufsfrist von 60 Tagen.",
      "B": "Die Schweiz gewährt ein Widerrufsrecht von 7 Tagen nach Lieferung.",
      "C": "Die Schweiz hat dasselbe 14-tägige Widerrufsrecht wie die EU, einschließlich der Muster-Widerrufsbelehrung.",
      "D": "Die Schweiz kennt kein allgemeines gesetzliches Widerrufsrecht."
    },
    "answer": "D",
    "explanation": "Das EU-Verbraucherrecht gilt in der Schweiz nicht. Dort besteht grundsätzlich kein allgemeines gesetzliches Widerrufsrecht im Online-Handel. Viele Händler bieten freiwillig Rückgaben an.",
    "id": 165
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein deutscher Händler liefert Ware an ein Unternehmen in Italien, das eine gültige italienische USt-IdNr. nennt. Wann ist die innergemeinschaftliche Lieferung steuerfrei?",
    "options": {
      "A": "Bei gültiger USt-IdNr. des Erwerbers und Nachweis des Gelangens.",
      "B": "Erst, wenn die Ware mehr als 10.000 Euro Gesamtwert hat.",
      "C": "Sobald die Ware das Lager des Händlers verlassen hat und versandt ist.",
      "D": "Wenn der Empfänger eine natürliche Privatperson in Italien ist."
    },
    "answer": "A",
    "explanation": "Die steuerfreie innergemeinschaftliche Lieferung setzt voraus, dass der Erwerber Unternehmer mit gültiger USt-IdNr. ist und die Ware in einen anderen EU-Staat gelangt. Das ist nachzuweisen, etwa durch eine Gelangensbestätigung.",
    "id": 166
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Shop hat 24.000 Euro jährliche Fixkosten für den Markteintritt in Österreich. Der Deckungsbeitrag je Bestellung beträgt 12 Euro. Wie viele Bestellungen sind für den Break-even nötig?",
    "options": {
      "A": "288.000 Bestellungen.",
      "B": "200 Bestellungen.",
      "C": "12.000 Bestellungen.",
      "D": "2.000 Bestellungen."
    },
    "answer": "D",
    "explanation": "Break-even-Menge gleich Fixkosten geteilt durch Deckungsbeitrag je Einheit: 24.000 durch 12 gleich 2.000 Bestellungen.",
    "id": 167
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Händler holt zur Länderauswahl Bevölkerungs- und Kaufkraftzahlen von Eurostat und führt zusätzlich eine eigene Kundenumfrage durch. Wie sind beide Datenquellen einzuordnen?",
    "options": {
      "A": "Beide Quellen sind reine Sekundärforschung.",
      "B": "Eurostat ist Sekundärforschung, die Umfrage Primärforschung.",
      "C": "Eurostat ist Primärforschung, die Umfrage Sekundärforschung.",
      "D": "Beide sind Primärforschung, da sie öffentlich sind."
    },
    "answer": "B",
    "explanation": "Sekundärforschung nutzt vorhandenes Datenmaterial wie Statistiken. Primärforschung erhebt neue Daten selbst, etwa über eine Befragung.",
    "id": 168
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Hersteller sucht Vertriebspartner in Spanien. Der eine kauft Ware im eigenen Namen auf eigene Rechnung und verkauft sie weiter, der andere vermittelt Geschäfte im Namen des Herstellers gegen Provision. Wie heißen die beiden Partner?",
    "options": {
      "A": "Der erste ist Handelsvertreter, der zweite Vertragshändler.",
      "B": "Beide sind Distributoren mit verschiedenem Namen.",
      "C": "Beide sind Handelsvertreter mit unterschiedlicher Provision.",
      "D": "Der erste ist Vertragshändler, der zweite Handelsvertreter."
    },
    "answer": "D",
    "explanation": "Ein Vertragshändler handelt in eigenem Namen und auf eigene Rechnung. Ein Handelsvertreter vermittelt Geschäfte für den Hersteller und erhält Provision.",
    "id": 169
  },
  {
    "domain": "absatzmaerkte",
    "question": "Ein Shop liefert in mehrere EU-Länder und erhält viele Retouren. Welche Maßnahme senkt die Retourenkosten im Zielland am ehesten?",
    "options": {
      "A": "Eine lokale Retourenadresse direkt im Zielland.",
      "B": "Eine Rücksendegebühr von 30 Euro für alle Bestellungen.",
      "C": "Ein höherer Mindestbestellwert für Auslandslieferungen",
      "D": "Der Verzicht auf Retourenetiketten in der Verpackung"
    },
    "answer": "A",
    "explanation": "Rückläufer in das Ausland sind teuer. Eine lokale Retourenadresse oder Partner im Zielland senkt Fracht und Zeit. Höhere Mindestbestellwerte oder fehlende Retourenetiketten senken die Kosten der Rücksendung selbst nicht.",
    "id": 170
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Hersteller von Outdoor-Bekleidung verkauft ausschließlich über den eigenen Onlineshop an Endkunden, ohne Händler dazwischen. Welches Geschäftsmodell liegt vor?",
    "options": {
      "A": "Reines Marktplatzmodell mit Fremdanbietern im Shop",
      "B": "Business-to-Business mit Großhändlern als einzigen Abnehmern",
      "C": "Affiliate-Modell mit Provision für weitergeleitete Käufe",
      "D": "Direct-to-Consumer (D2C) mit eigenem Shop als Vertriebskanal"
    },
    "answer": "D",
    "explanation": "Beim D2C-Modell verkauft der Hersteller selbst und direkt an den Endkunden, ohne Zwischenhandel. Ein Marktplatz setzt fremde Anbieter voraus, B2B richtet sich an Unternehmen und Affiliate ist ein Vergütungsmodell für Werbepartner.",
    "id": 171
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Händler bietet auf Amazon Marketplace eigene Ware an und versendet selbst. Welche Aussage zur Rolle des Händlers trifft zu?",
    "options": {
      "A": "Amazon wird Verkäufer im eigenen Namen und übernimmt alle Pflichten",
      "B": "Er ist Vertragspartner und trägt Versand und Gewährleistung",
      "C": "Der Händler haftet nicht, weil der Marktplatz die Kundendaten hält",
      "D": "Der Kaufvertrag kommt zwischen Käufer und Marktplatzbetreiber zustande"
    },
    "answer": "B",
    "explanation": "Auf einem Marktplatz bleibt der Händler Verkäufer und damit Vertragspartner des Kunden. Der Betreiber stellt nur die Plattform bereit, sofern er nicht selbst verkauft. Gewährleistung und Versand liegen deshalb beim Händler.",
    "id": 172
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Onlinehändler lässt Bestellungen direkt vom Großhändler an den Kunden liefern und hält selbst keinen Lagerbestand. Wie heißt dieses Prinzip?",
    "options": {
      "A": "Cross-Docking mit Zwischenlagerung im eigenen Verteilzentrum",
      "B": "Kommissionsgeschäft mit Rückgabe nicht verkaufter Ware",
      "C": "Dropshipping mit Direktversand durch den Lieferanten",
      "D": "Eigenimport mit Lagerhaltung im Ausland auf eigene Rechnung"
    },
    "answer": "C",
    "explanation": "Beim Dropshipping gibt der Händler die Bestellung an den Lieferanten weiter, der den Kunden direkt beliefert. Der Händler spart Lagerkosten, trägt aber weiter die Kundenbeziehung und meist die Verantwortung gegenüber dem Käufer.",
    "id": 173
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welches Merkmal beschreibt ein Omnichannel-Konzept im Handel am besten?",
    "options": {
      "A": "Kanäle laufen parallel, aber getrennt geführt",
      "B": "Alle Kanäle sind verzahnt und teilen Daten",
      "C": "Der Verkauf erfolgt über einen einzigen Onlineshop",
      "D": "Saisonaler Wechsel zwischen Filiale und Shop"
    },
    "answer": "B",
    "explanation": "Omnichannel bedeutet nahtlose Verknüpfung aller Kanäle aus Kundensicht, etwa Click and Collect mit gemeinsamem Bestand. Das parallele, unverbundene Betreiben mehrerer Kanäle nennt man Multichannel.",
    "id": 174
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Filialist betreibt Ladengeschäft, Onlineshop und eine App, deren Warenwirtschaften aber nicht verbunden sind. Es handelt sich um",
    "options": {
      "A": "Omnichannel, weil drei Kanäle bedient werden",
      "B": "Single-Channel, weil eine Marke geführt wird",
      "C": "Cross-Channel, weil der Kunde Kanäle wechselt",
      "D": "Multichannel mit getrennten Kanaldaten"
    },
    "answer": "D",
    "explanation": "Multichannel liegt vor, wenn mehrere Kanäle ohne Integration betrieben werden. Die Zahl der Kanäle allein macht noch kein Omnichannel, entscheidend ist die gemeinsame Daten- und Prozessbasis.",
    "id": 175
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Händler verlangt monatlich 29 Euro für ein Paket aus Kaffee, das automatisch geliefert wird, bis der Kunde kündigt. Welches Erlösmodell liegt vor?",
    "options": {
      "A": "Freemium-Modell mit kostenloser Basisversion und Zusatzfunktionen",
      "B": "Abonnement-Modell mit regelmäßig wiederkehrenden Erlösen",
      "C": "Provisionsmodell mit Erlösen je vermitteltem Geschäft",
      "D": "Auktionsmodell mit Preisbildung durch Gebote der Käufer"
    },
    "answer": "B",
    "explanation": "Ein automatisch gelieferter Monatsbezug bis zur Kündigung ist ein Subscription-Modell. Es sorgt für planbare, wiederkehrende Umsätze. Provision, Freemium und Auktion beruhen auf anderen Erlösquellen.",
    "id": 176
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Vergleichsportal erhält vom Shopbetreiber für jeden Kauf, der über einen Link auf der Seite zustande kommt, 6 Prozent des Warenwerts. Das nennt man",
    "options": {
      "A": "Retargeting mit Ausspielung an frühere Seitenbesucher",
      "B": "Suchmaschinenoptimierung mit organischer Reichweite",
      "C": "Newsletter-Marketing mit Einwilligung der Empfänger",
      "D": "Affiliate-Marketing mit Erfolgsprovision"
    },
    "answer": "D",
    "explanation": "Beim Affiliate-Marketing zahlt der Händler dem Partner eine Vergütung, hier als Prozentsatz des Umsatzes, nur bei Erfolg. Retargeting, SEO und Newsletter arbeiten nicht mit einer Provision je Kauf.",
    "id": 177
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welche Aussage über B2B-E-Commerce im Vergleich zu B2C trifft in der Regel zu?",
    "options": {
      "A": "Individuelle Preislisten und längere Entscheidungswege",
      "B": "Das Widerrufsrecht gilt für Unternehmer wie für Verbraucher",
      "C": "Kaufentscheidungen fallen meist spontan und emotional",
      "D": "Preise werden brutto an Endverbraucher ausgewiesen"
    },
    "answer": "A",
    "explanation": "B2B-Geschäfte zeichnen sich durch Rahmenverträge, kundenspezifische Konditionen und mehrere Entscheider aus. Das gesetzliche Widerrufsrecht bei Fernabsatz schützt nur Verbraucher, nicht Unternehmer.",
    "id": 178
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Marktplatzbetreiber vermittelt zwischen Anbietern und Käufern und erhält 12 Prozent vom Verkaufspreis. Wie nennt man diese Erlösquelle?",
    "options": {
      "A": "Verkaufsprovision (Commission Fee)",
      "B": "Listing-Gebühr für das bloße Einstellen jedes Artikels",
      "C": "Lizenzgebühr für die Nutzung einer Shopsoftware",
      "D": "Werbeumsatz durch Banner auf den Produktseiten"
    },
    "answer": "A",
    "explanation": "Eine prozentuale Beteiligung am Verkaufspreis ist eine Commission Fee. Eine Listing-Gebühr fällt dagegen unabhängig vom Verkauf an, Lizenz und Werbung sind andere Erlösarten.",
    "id": 179
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Was bedeutet Click and Collect für Kunden eines Händlers?",
    "options": {
      "A": "Sie bestellen online und holen die Ware in einer Filiale ab",
      "B": "Sie bestellen im Laden und lassen sich die Ware nach Hause liefern",
      "C": "Sie sammeln Treuepunkte durch Klicks auf Werbebanner",
      "D": "Sie vergleichen Preise auf mehreren Portalen gleichzeitig"
    },
    "answer": "A",
    "explanation": "Click and Collect verbindet Onlinebestellung und stationäre Abholung. Es ist ein typisches Omnichannel-Instrument, das den Filialbestand ins Onlinegeschäft einbindet.",
    "id": 180
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Händler möchte Bestellungen aus sozialen Netzwerken direkt im Feed abwickeln lassen. Dieser Vertriebsweg heißt",
    "options": {
      "A": "Social Commerce mit Kaufabschluss in der Plattform",
      "B": "Mobile Commerce mit Fokus auf Bildschirmgröße",
      "C": "Teleshopping, bei dem per Fernsehen bestellt wird",
      "D": "Kataloghandel mit gedruckten Katalogen"
    },
    "answer": "A",
    "explanation": "Social Commerce verlagert den Kaufabschluss in soziale Plattformen. Mobile Commerce beschreibt die Nutzung mobiler Endgeräte, nicht die Plattform, und Teleshopping nutzt das Fernsehen.",
    "id": 181
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welcher Vorteil spricht für den Verkauf über einen großen Marktplatz statt über einen eigenen Shop?",
    "options": {
      "A": "Volle Kontrolle über die Kundendaten und das Markenerlebnis",
      "B": "Hohe Reichweite ohne eigenen Markenaufbau",
      "C": "Keine Provisionen und Gebühren an den Betreiber",
      "D": "Unbegrenzte Gestaltungsfreiheit bei Layout und Checkout"
    },
    "answer": "B",
    "explanation": "Marktplätze liefern sofort Reichweite, kosten aber Provision und begrenzen Daten und Gestaltung. Volle Kontrolle und Gestaltungsfreiheit bietet dagegen der eigene Shop.",
    "id": 182
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Beim Modell Pure Player ist das Unternehmen",
    "options": {
      "A": "in Ladengeschäft und Onlineshop gleichzeitig aktiv",
      "B": "ein Großhändler ohne Endkundenbeziehung",
      "C": "ein Hersteller mit Vertrieb über Handelsvertreter",
      "D": "ausschließlich online tätig, ohne Ladengeschäft"
    },
    "answer": "D",
    "explanation": "Ein Pure Player agiert nur im Internet. Unternehmen mit stationärem Geschäft und Onlineshop werden dagegen als Clicks-and-Mortar oder Multichannel-Händler bezeichnet.",
    "id": 183
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Anbieter stellt eine Basisversion seiner Software kostenlos bereit und verlangt Geld für Zusatzfunktionen. Es handelt sich um das",
    "options": {
      "A": "Pay-per-Click-Modell mit Abrechnung je Anzeigenklick",
      "B": "Leasingmodell mit Rückgabe nach Vertragsende",
      "C": "Franchise-Modell mit Nutzung einer fremden Marke",
      "D": "Freemium mit kostenpflichtigem Upgrade"
    },
    "answer": "D",
    "explanation": "Beim Freemium-Modell ist der Grundumfang gratis, Zusatzleistungen kosten. Ziel ist, aus Nutzern der kostenlosen Version zahlende Kunden zu machen.",
    "id": 184
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Wodurch unterscheidet sich ein Webshop mit Eigensortiment von einem reinen Vermittlungsportal?",
    "options": {
      "A": "Der Shop ist von der Umsatzsteuer befreit, das Portal schon",
      "B": "Der Shop verkauft selbst, das Portal vermittelt nur",
      "C": "Das Portal haftet für Sachmängel der vermittelten Ware",
      "D": "Der Shop darf Zahlungsarten nicht anbieten, das Portal schon"
    },
    "answer": "B",
    "explanation": "Ein Händler mit Eigensortiment ist Verkäufer und damit Vertragspartner. Ein Vermittlungsportal bringt Parteien zusammen und haftet nicht automatisch für Mängel der Ware.",
    "id": 185
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Unternehmen verkauft Software an andere Firmen und rechnet über eine monatliche Gebühr je Nutzer ab. Dieses Modell wird typischerweise bezeichnet als",
    "options": {
      "A": "Infrastructure as a Service mit Vermietung von Rechenzentren",
      "B": "Dropshipping mit externer Lagerhaltung",
      "C": "Crowdfunding mit Vorfinanzierung durch Unterstützer",
      "D": "Software as a Service (SaaS) im B2B-Bereich"
    },
    "answer": "D",
    "explanation": "Bei SaaS wird Software als Dienst über das Netz bereitgestellt und nutzungsabhängig bezahlt. IaaS vermietet dagegen Infrastruktur, nicht fertige Anwendungen.",
    "id": 186
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welche Kennzeichnung beschreibt Cross-Selling im Onlineshop korrekt?",
    "options": {
      "A": "Ergänzende Produkte werden empfohlen",
      "B": "Dem Kunden wird eine höherwertige Variante desselben Artikels angeboten",
      "C": "Der Kunde erhält Rabatt für die Weiterempfehlung an Bekannte",
      "D": "Der Händler verkauft Ware gleichzeitig in mehreren Ländern"
    },
    "answer": "A",
    "explanation": "Cross-Selling ergänzt den Warenkorb um passende Zusatzartikel, etwa Hülle zum Smartphone. Das Anbieten einer höherwertigen Variante nennt man Upselling.",
    "id": 187
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Händler bietet beim Kauf eines Laptops das teurere Modell mit mehr Speicher an. Das ist",
    "options": {
      "A": "Cross-Selling, weil ein weiteres Produkt dazukommt",
      "B": "Downselling, weil ein günstigeres Produkt gezeigt wird",
      "C": "Upselling mit höherwertiger Alternative",
      "D": "Bundling, weil beide Geräte als Set verkauft werden"
    },
    "answer": "C",
    "explanation": "Upselling zielt auf ein teureres oder besseres Produkt derselben Kategorie. Beim Cross-Selling werden dagegen ergänzende Artikel vorgeschlagen.",
    "id": 188
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welche Besonderheit hat der Vertrieb über Plattformmodelle mit Fulfillment durch den Betreiber?",
    "options": {
      "A": "Der Betreiber lagert und versendet gegen Gebühr",
      "B": "Der Händler versendet selbst, der Betreiber kassiert",
      "C": "Der Betreiber wird Eigentümer der eingelagerten Ware",
      "D": "Lagerkosten und Gebühren entfallen für den Händler"
    },
    "answer": "A",
    "explanation": "Beim Fulfillment-Service lagert der Händler Ware beim Betreiber ein, der Pick, Pack und Versand ausführt. Dafür fallen Gebühren an, das Eigentum bleibt beim Händler.",
    "id": 189
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Händler möchte neue Zielgruppen erreichen, ohne eigene Technik aufzubauen, und testet zunächst Verkauf über Drittplattformen. Welches Risiko sollte er besonders beachten?",
    "options": {
      "A": "Mangelnde Reichweite bei neuen Zielgruppen",
      "B": "Abhängigkeit von Regeln des Betreibers",
      "C": "Steigende Kosten für die eigene Shop-Technik",
      "D": "Zwang zu Exklusivverträgen mit dem Betreiber"
    },
    "answer": "B",
    "explanation": "Wer über Plattformen verkauft, unterliegt deren Richtlinien, Gebührenänderungen und Sperrrisiken. Preisangaben und Gewährleistung bleiben Pflichten des Händlers.",
    "id": 190
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Was beschreibt der Begriff Long Tail im Onlinehandel?",
    "options": {
      "A": "Wenige Bestseller erzeugen den Großteil des Gewinns",
      "B": "Viele Nischenartikel ergeben zusammen Umsatz",
      "C": "Lange Lieferzeiten bei Auslandsbestellungen",
      "D": "Langfristige Verträge mit Lieferanten über mehrere Jahre"
    },
    "answer": "B",
    "explanation": "Long Tail meint, dass das breite Angebot seltener Produkte zusammen erheblichen Umsatz bringen kann, weil Onlinehändler kaum Regalplatz begrenzen müssen. Die Konzentration auf Bestseller beschreibt die Gegenthese.",
    "id": 191
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Shop hat 40.000 Besucher im Monat, 800 Bestellungen und einen durchschnittlichen Warenkorb von 60 Euro. Wie hoch ist der Monatsumsatz aus diesen Bestellungen?",
    "options": {
      "A": "2,4 Millionen Euro, weil Besucher mal Warenkorb zählen",
      "B": "48.000 Euro, da Bestellungen mal Warenkorbwert zählen",
      "C": "13.333 Euro, weil der Umsatz durch die Besucher geteilt wird",
      "D": "800 Euro, weil die Bestellungen ohne Warenkorbwert gezählt werden"
    },
    "answer": "B",
    "explanation": "Der Umsatz ergibt sich aus 800 Bestellungen mal 60 Euro, also 48.000 Euro. Die Besucherzahl fließt nur in die Conversion Rate von 2 Prozent ein, nicht direkt in den Umsatz.",
    "id": 192
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Händler verkauft Möbel online und im Showroom. Kunden sollen im Laden Ware ansehen, aber online bestellen. Welches Phänomen beschreibt das Verhalten, Ware im Laden zu testen und dann woanders günstiger online zu kaufen?",
    "options": {
      "A": "Webrooming, bei dem online recherchiert und im Laden gekauft wird",
      "B": "Cross-Docking, bei dem Ware ohne Lagerung weitergeleitet wird",
      "C": "Showrooming, der Laden dient als Ausstellungsfläche",
      "D": "Bundling, bei dem mehrere Produkte als Set verkauft werden"
    },
    "answer": "C",
    "explanation": "Showrooming heißt, im Geschäft zu beraten und dann online zu kaufen. Webrooming ist die umgekehrte Richtung: erst online informieren, dann im Laden erwerben.",
    "id": 193
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welche Voraussetzung ist für ein tragfähiges Abonnementmodell im Handel besonders wichtig?",
    "options": {
      "A": "Ein regelmäßig verbrauchtes Produkt mit Komfortvorteil",
      "B": "Ein möglichst seltener Bedarf mit hohem Einzelpreis",
      "C": "Eine lange Laufzeit ohne Kündigungsmöglichkeit",
      "D": "Ein Sortiment aus kurzlebiger Saisonmode im Handel"
    },
    "answer": "A",
    "explanation": "Abonnements funktionieren bei wiederkehrendem Bedarf wie Verbrauchsgütern. Ein Ausschluss der Kündigung wäre bei Verbrauchern rechtlich problematisch und senkt zudem die Zufriedenheit.",
    "id": 194
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Bei einem B2B-Onlineshop mit Kundenkonto sieht jeder Geschäftskunde seine eigenen Konditionen. Wie nennt man das Merkmal?",
    "options": {
      "A": "Dynamic Pricing nach Tageszeit für alle Besucher",
      "B": "Kundenindividuelle Preise aus Preislisten",
      "C": "Einheitspreis für alle Kunden ohne Anmeldung",
      "D": "Preisbindung der zweiten Hand durch den Hersteller"
    },
    "answer": "B",
    "explanation": "Im B2B werden Preise häufig pro Kunde hinterlegt, etwa als Staffel- oder Rahmenvertragspreise. Dynamic Pricing wechselt die Preise nach Marktlage und gilt für alle.",
    "id": 195
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Unternehmen vertreibt Produkte über eigenen Shop, Marktplätze und Preisvergleichsportale. Welche Herausforderung ist dabei typisch?",
    "options": {
      "A": "Einheitliche Markenführung ist auf Marktplätzen untersagt",
      "B": "Pflicht, für jeden Kanal ein eigenes Sortiment zu führen",
      "C": "Preise und Bestände über alle Kanäle abgleichen",
      "D": "Pflicht, auf jedem Kanal denselben Preis zu verlangen"
    },
    "answer": "C",
    "explanation": "Beim Mehrkanalvertrieb müssen Bestände und Preise synchron bleiben, sonst drohen Überverkäufe und Preischaos. Ein Verbot paralleler Angebote oder eine Pflicht zu eigenem Sortiment je Kanal gibt es nicht.",
    "id": 196
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Warum ist die Kundendatenhoheit für Händler ein Argument für den eigenen Shop?",
    "options": {
      "A": "Marktplätze geben Kundendaten kostenlos weiter",
      "B": "Einwilligungen sind dort nicht erforderlich",
      "C": "Der Händler besitzt dort die Kundendaten",
      "D": "Die Kundendaten gehören dort dem Logistikpartner"
    },
    "answer": "C",
    "explanation": "Im eigenen Shop besitzt der Händler die Kundenbeziehung und die Daten, vorbehaltlich der DSGVO. Marktplätze behalten meist die Kundendaten für sich.",
    "id": 197
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welche Aussage zu Mobile Commerce trifft zu?",
    "options": {
      "A": "Er umfasst den Verkauf von Mobiltelefonen",
      "B": "Er ist rechtlich vom Fernabsatz ausgenommen",
      "C": "Der Kauf erfolgt über Smartphone oder Tablet",
      "D": "Er setzt eine eigene App des Händlers voraus"
    },
    "answer": "C",
    "explanation": "Mobile Commerce beschreibt jede Transaktion über mobile Endgeräte. Auch dafür gilt das Fernabsatzrecht, und ein responsiver Shop reicht aus.",
    "id": 198
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Händler bietet Produkte nur über Preissuchmaschinen an und beobachtet starken Preisdruck. Welche Ursache ist am wahrscheinlichsten?",
    "options": {
      "A": "Fehlende Vergleichbarkeit der Produkte untereinander",
      "B": "Hohe Markentreue der Kunden zu einzelnen Händlern",
      "C": "Steigende Kosten für Versand und Verpackung",
      "D": "Hohe Preistransparenz durch schnellen Vergleich"
    },
    "answer": "D",
    "explanation": "Preissuchmaschinen machen Angebote direkt vergleichbar und verschärfen so den Preiswettbewerb. Hohe Markentreue würde den Preisdruck eher senken.",
    "id": 199
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Was ist ein Hybrid-Modell zwischen Marktplatz und Eigenhandel?",
    "options": {
      "A": "Der Betreiber verkauft selbst und öffnet für Drittanbieter",
      "B": "Der Betreiber verkauft an andere Marktplätze weiter",
      "C": "Der Betreiber gibt das gesamte Sortiment an Franchisenehmer ab",
      "D": "Der Betreiber vermietet Lagerflächen an externe Händler"
    },
    "answer": "A",
    "explanation": "Ein Hybrid kombiniert Eigenhandel mit einem Marketplace-Angebot für Fremdhändler. Beides läuft über dieselbe Plattform und denselben Kundenstamm.",
    "id": 200
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welches Ziel verfolgt ein Treueprogramm im Onlineshop vor allem?",
    "options": {
      "A": "Kundenbindung stärken und Wiederkäufe fördern",
      "B": "Neukunden vorrangig über Preisaktionen gewinnen",
      "C": "Die Markenbekanntheit in neuen Märkten steigern",
      "D": "Das Sortiment auf wenige Bestseller verengen"
    },
    "answer": "A",
    "explanation": "Treueprogramme belohnen wiederholte Käufe und erhöhen so den Customer Lifetime Value. Neukundengewinnung oder Sortimentsverengung gehören nicht zu ihren Zielen.",
    "id": 201
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Start-up startet mit einem Minimum Viable Product (MVP) im Onlineshop. Was ist der Kerngedanke?",
    "options": {
      "A": "Das Sortiment vor dem Start breit ausbauen",
      "B": "Schlankes Angebot früh testen und nachbessern",
      "C": "Zunächst Marketing ohne Produkt betreiben",
      "D": "Mehrere Kanäle gleichzeitig mit voller Tiefe bedienen"
    },
    "answer": "B",
    "explanation": "Ein MVP enthält nur die nötigsten Funktionen, um Annahmen mit realen Kunden zu prüfen. So sinken Entwicklungsrisiko und Anfangsinvestition.",
    "id": 202
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Was versteht man unter einem Marketplace-Seller-Account mit Prime- oder ähnlichem Versandsiegel?",
    "options": {
      "A": "Eine gesetzliche Pflichtangabe auf Produktseiten",
      "B": "Eine Zertifizierung der Produktqualität durch den Hersteller",
      "C": "Eine Auszeichnung für schnelle Lieferung und Service",
      "D": "Eine Gebührenermäßigung für Neukunden auf dem Marktplatz"
    },
    "answer": "C",
    "explanation": "Versandsiegel signalisieren Lieferzuverlässigkeit und können die Conversion erhöhen. Sie sind freiwillige Plattformprogramme, keine gesetzliche Pflicht.",
    "id": 203
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welche Kennzahl eignet sich, um die Kanalprofitabilität zu vergleichen?",
    "options": {
      "A": "Die Zahl der Seitenaufrufe je Kanal",
      "B": "Der Bruttoumsatz ohne jeden Kostenabzug",
      "C": "Der Deckungsbeitrag je Kanal",
      "D": "Die Zahl der Newsletter-Abonnenten"
    },
    "answer": "C",
    "explanation": "Erst der Deckungsbeitrag nach kanalspezifischen Kosten zeigt, wie profitabel ein Kanal wirklich ist. Reichweite und Bruttoumsatz allein sagen darüber wenig.",
    "id": 204
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Händler wechselt von reinem Marktplatzverkauf zusätzlich zum eigenen Shop. Welches strategische Ziel steht dahinter?",
    "options": {
      "A": "Geringere Lagerkosten durch kürzere Lieferwege",
      "B": "Eine niedrigere Retourenquote durch den eigenen Shop",
      "C": "Weniger Plattformabhängigkeit, mehr Kundenzugang",
      "D": "Stärkere Bindung an die Regeln des Plattformbetreibers"
    },
    "answer": "C",
    "explanation": "Ein eigener Shop macht den Händler unabhängiger von Gebühren und Regeln der Plattform. Kosten- oder Retourenvorteile ergeben sich daraus nicht ohne Weiteres, und die Gewährleistung bleibt beim Händler.",
    "id": 205
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Im Direktvertrieb über Handelsvertreter und Onlineshop entsteht Streit um Provisionen für Online-Bestellungen im Vertreterbezirk. Welche Situation liegt vor?",
    "options": {
      "A": "Ein Kanalkonflikt um denselben Kunden",
      "B": "Ein Streit über Gewährleistung beim Endkunden",
      "C": "Eine Frage der Lieferantenbewertung im Einkauf",
      "D": "Ein Fall zulässiger Preisdifferenzierung"
    },
    "answer": "A",
    "explanation": "Kanalkonflikte treten auf, wenn Vertriebswege sich Umsätze streitig machen. Sie werden durch klare Regeln für Provisionen und Zuständigkeiten gelöst.",
    "id": 206
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Was kennzeichnet einen Concept Store im Online-Kontext?",
    "options": {
      "A": "Ein Vollsortiment mit tausenden Artikeln",
      "B": "Ein kuratiertes Sortiment mit Markenwelt",
      "C": "Ein Angebot für Geschäftskunden mit Rahmenvertrag",
      "D": "Ein Marktplatz mit vielen Händlern"
    },
    "answer": "B",
    "explanation": "Concept Stores setzen auf Auswahl und Erlebnis rund um ein Thema. Sie stehen im Kontrast zum breiten Vollsortiment großer Plattformen.",
    "id": 207
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welche Folge hat die Einführung von Same-Day-Delivery in der Regel für die Logistikkosten?",
    "options": {
      "A": "Die Kosten sinken, da weniger Lagerfläche nötig ist",
      "B": "Die Kosten bleiben je Sendung unverändert",
      "C": "Die Kosten je Sendung steigen meist deutlich",
      "D": "Die Kosten sinken durch gebündelte Sammellieferungen"
    },
    "answer": "C",
    "explanation": "Express- und Same-Day-Lieferung erfordert zusätzliche Kapazität und Eile und verteuert die Zustellung. Der Servicegewinn muss den Aufwand rechtfertigen.",
    "id": 208
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Händler hat ein Abo-Modell mit monatlich 25 Euro und 2 Prozent Kündigungen pro Monat. Wie lang ist die durchschnittliche Kundenlebensdauer?",
    "options": {
      "A": "2 Monate, weil die Quote direkt die Dauer angibt",
      "B": "25 Monate, weil der Preis die Dauer bestimmt",
      "C": "5 Monate, weil 10 durch 2 zu teilen ist",
      "D": "50 Monate, da 1 durch 0,02 geteilt wird"
    },
    "answer": "D",
    "explanation": "Die erwartete Dauer entspricht dem Kehrwert der Kündigungsrate: 1 geteilt durch 0,02 gleich 50 Monate. Daraus lässt sich ein Lifetime Value von 1.250 Euro Umsatz ableiten.",
    "id": 209
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Warum werden Retouren im Onlinehandel bei der Wahl der Vertriebskanäle berücksichtigt?",
    "options": {
      "A": "Sie sind bei Ladengeschäften relevant, online nicht",
      "B": "Sie spielen für die Kanalwahl eine untergeordnete Rolle",
      "C": "Sie verursachen Kosten und schmälern die Marge",
      "D": "Sie fallen bei Marktplätzen an, im eigenen Shop nicht"
    },
    "answer": "C",
    "explanation": "Hohe Retourenquoten belasten die Kanalrechnung durch Versand, Prüfung und mögliche Wertminderung. Sie sind im Fernabsatz üblich und mit dem Widerrufsrecht verbunden.",
    "id": 210
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welche Aussage zum Verhältnis von Marktplatz und eigenem Shop ist aus Händlersicht zutreffend?",
    "options": {
      "A": "Ein Händler muss sich vertraglich für einen Kanal festlegen",
      "B": "Marktplätze untersagen den Verkauf im eigenen Shop",
      "C": "Ein eigener Shop macht bezahlte Werbung überflüssig",
      "D": "Beide Kanäle ergänzen sich bei zentraler Steuerung"
    },
    "answer": "D",
    "explanation": "Die Kombination aus Reichweite des Marktplatzes und Kundenbindung im eigenen Shop ist verbreitet. Voraussetzung sind zentrale Bestands- und Preissteuerung. Ein genereller Exklusivzwang besteht nicht.",
    "id": 211
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Hersteller führt einen eigenen Onlineshop ein und beliefert weiterhin den Fachhandel. Welches Risiko ist am wahrscheinlichsten?",
    "options": {
      "A": "Steigende Einkaufspreise beim Fachhandel",
      "B": "Sinkende Markenbekanntheit im Onlinekanal",
      "C": "Verärgerte Handelspartner, die Konkurrenz sehen",
      "D": "Eine Haftungsverlagerung auf den Fachhandel"
    },
    "answer": "C",
    "explanation": "Dualer Vertrieb führt häufig zu Kanalkonflikten, weil der Handel den Hersteller als Wettbewerber erlebt. Marken- und Haftungsfragen bleiben davon unberührt.",
    "id": 212
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Im Konzept Buy Online, Return in Store gibt der Kunde online gekaufte Ware in der Filiale zurück. Was ist ein Vorteil für den Händler?",
    "options": {
      "A": "Eine Verlängerung der gesetzlichen Widerrufsfrist",
      "B": "Der Widerruf wird rechtlich ausgeschlossen",
      "C": "Ein Wegfall der Prüfung zurückgegebener Ware",
      "D": "Zusätzliche Ladenbesuche und Zusatzkäufe"
    },
    "answer": "D",
    "explanation": "Rückgaben im Laden bringen Kunden in die Filiale, wo Folgekäufe möglich sind. Das gesetzliche Widerrufsrecht wird dadurch nicht eingeschränkt.",
    "id": 213
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Händler plant einen Eintritt in die DACH-Region mit lokalem Shop je Land. Welche Entscheidung betrifft das Geschäftsmodell?",
    "options": {
      "A": "Ob Preise, Sprache und Versand je Land angepasst werden",
      "B": "Ob die Verkaufssprache vom Gesetz vorgegeben wird",
      "C": "Ob eine zentrale Einkaufsgesellschaft gegründet wird",
      "D": "Ob das Verbraucherrecht eines Landes für alle gilt"
    },
    "answer": "A",
    "explanation": "Lokalisierung betrifft Sprache, Zahlungsarten, Versandoptionen und Preise. Deutschsprachige Länder haben dennoch eigene Steuer- und Verbraucherrechtsregeln.",
    "id": 214
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Was bedeutet Print on Demand für einen Onlinehändler?",
    "options": {
      "A": "Ware wird in großen Mengen auf Vorrat bedruckt",
      "B": "Ware wird auf Vorrat in kleinen Serien gefertigt",
      "C": "Ware wird erst nach Bestellung individuell gefertigt",
      "D": "Der Händler lagert Ware beim Hersteller ein"
    },
    "answer": "C",
    "explanation": "Print on Demand produziert erst nach Auftragseingang, etwa bedruckte Textilien, und vermeidet Lagerrisiko. Die Stückkosten sind dafür oft höher.",
    "id": 215
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welches Merkmal passt zu einem Subscription-Box-Geschäft?",
    "options": {
      "A": "Regelmäßige Lieferung kuratierter Auswahl",
      "B": "Einmalige Lieferung ohne Folgebestellung",
      "C": "Lieferung nach Abruf ohne feste Intervalle",
      "D": "Fest vereinbarte Menge zum Großhandelspreis"
    },
    "answer": "A",
    "explanation": "Subscription Boxes kombinieren Kuratierung und Regelmäßigkeit. Der feste Preis sorgt für planbare Erlöse, Einzelbestellungen oder Auktionen passen nicht dazu.",
    "id": 216
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Händler rechnet bei einem Marktplatz mit 15 Prozent Provision. Verkaufspreis brutto 119 Euro bei 19 Prozent Umsatzsteuer. Wie hoch ist die Provision, wenn sie vom Bruttopreis berechnet wird?",
    "options": {
      "A": "15,00 Euro, weil 15 Prozent vom Nettopreis abgezogen werden",
      "B": "17,85 Euro, weil 15 Prozent von 119 Euro zu bilden sind",
      "C": "21,24 Euro, weil auf die Provision Umsatzsteuer aufgeschlagen wird",
      "D": "1,79 Euro, weil 1,5 Prozent von 119 Euro gelten"
    },
    "answer": "B",
    "explanation": "15 Prozent von 119 Euro ergeben 17,85 Euro. Je nach Plattformbedingung kann die Provision auch vom Nettopreis erhoben werden, hier ist ausdrücklich der Bruttopreis gemeint.",
    "id": 217
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welche Aufgabe hat ein Product Information Management (PIM) im Mehrkanalvertrieb?",
    "options": {
      "A": "Es verwaltet Produktdaten zentral für alle Kanäle",
      "B": "Es berechnet die Umsatzsteuer der Bestellungen",
      "C": "Es sendet Newsletter an die Bestandskunden",
      "D": "Es steuert die Zahlungsabwicklung beim Checkout"
    },
    "answer": "A",
    "explanation": "Ein PIM bündelt Texte, Bilder und Attribute und spielt sie kanalgerecht aus. Dadurch bleiben Produktinformationen über Shop und Marktplätze hinweg einheitlich.",
    "id": 218
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Unternehmen vermietet statt zu verkaufen: Kameras gegen Monatsgebühr. Welcher Trend wird bedient?",
    "options": {
      "A": "Direktvertrieb ohne Zwischenhandel",
      "B": "Gebrauchtwarengeschäft im Internet",
      "C": "Preisbindung durch den Hersteller im Handel",
      "D": "Nutzen statt Besitzen (Access Economy)"
    },
    "answer": "D",
    "explanation": "Mietmodelle stellen den Zugang zur Nutzung in den Vordergrund und sprechen Kunden an, die Besitz vermeiden wollen. Es entstehen wiederkehrende Erlöse.",
    "id": 219
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Warum bietet ein Händler häufig mehrere Zahlungsarten an?",
    "options": {
      "A": "Eine fehlende Zahlart führt oft zu Kaufabbrüchen",
      "B": "Der Gesetzgeber verlangt Kartenzahlung neben Rechnung",
      "C": "Weil Marktplätze mindestens drei Zahlarten verlangen",
      "D": "Weil jede Zahlart denselben Zahlungsausfall verursacht"
    },
    "answer": "A",
    "explanation": "Zahlungsvielfalt senkt Abbrüche im Checkout. Die Gebühren unterscheiden sich je Zahlart, und eine feste Mindestanzahl schreibt das Gesetz nicht vor.",
    "id": 220
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welcher Aspekt zeichnet Live-Shopping aus?",
    "options": {
      "A": "Aufgezeichnete Videos werden ohne Bestellfunktion gezeigt",
      "B": "Kunden erhalten Empfehlungen per Newsletter-Versand",
      "C": "Waren werden auf Messen vor Fachbesuchern vorgestellt",
      "D": "Produkte werden live vorgestellt und bestellbar"
    },
    "answer": "D",
    "explanation": "Live-Shopping verbindet Videoformat und Direktkauf und erzeugt Dringlichkeit. Es zählt zum Social- und Video-Commerce.",
    "id": 221
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Händler plant ein Treuepunkte-System und zählt Käufe über alle Kanäle zusammen. Welche Voraussetzung ist dafür zentral?",
    "options": {
      "A": "Gleiche Punktewerte für alle Artikel im Sortiment",
      "B": "Ein einheitlicher Verkaufspreis in allen Kanälen",
      "C": "Einheitliche Kundenidentifikation über Kanäle",
      "D": "Ein gemeinsames Lager für alle Verkaufskanäle"
    },
    "answer": "C",
    "explanation": "Kanalübergreifende Treuepunkte brauchen eine gemeinsame Kunden-ID, die datenschutzkonform geführt wird. Getrennte Stämme verhindern die Zusammenführung.",
    "id": 222
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Was kennzeichnet eine Plattformökonomie im Handel?",
    "options": {
      "A": "Der Betreiber produziert die Waren selbst",
      "B": "Er kauft Waren ein und verkauft sie selbst",
      "C": "Er beschränkt den Handel auf Geschäftskunden",
      "D": "Er verbindet Anbieter und Nachfrager"
    },
    "answer": "D",
    "explanation": "Plattformen leben von Netzwerkeffekten: Mehr Anbieter ziehen mehr Käufer an und umgekehrt. Der Betreiber stellt die Infrastruktur.",
    "id": 223
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welche Funktion erfüllt ein Preisvergleichsportal für Händler?",
    "options": {
      "A": "Es garantiert dem Händler den günstigsten Preis im Vergleich",
      "B": "Es bringt Traffic, verschärft aber den Preiswettbewerb",
      "C": "Es ersetzt den Kaufvertrag zwischen den Parteien",
      "D": "Es übernimmt die Gewährleistung für die gelisteten Artikel"
    },
    "answer": "B",
    "explanation": "Portale lenken Besucher zum Shop, machen Preise aber transparent. Kaufvertrag und Gewährleistung bleiben beim Händler.",
    "id": 224
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Ein Händler verkauft in Deutschland und Österreich. Welche Auswirkung hat dies auf die Vertriebsstruktur?",
    "options": {
      "A": "Ein gemeinsamer Zolltarif für beide Länder",
      "B": "Länderspezifische Versand- und Steueraspekte",
      "C": "Es gilt das deutsche Steuerrecht für beide Länder",
      "D": "Eine gemeinsame Lieferzeit in beiden Zielländern"
    },
    "answer": "B",
    "explanation": "Der grenzüberschreitende Verkauf bringt unterschiedliche Lieferzeiten, Steuersätze und Rechtsregeln mit sich. Das Impressum bleibt Pflicht.",
    "id": 225
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welcher Vorteil entsteht beim Verkauf von digitalen Produkten, etwa Software-Downloads, im Vergleich zu physischen Waren?",
    "options": {
      "A": "Die Pflicht zur Umsatzsteuer entfällt",
      "B": "Der Verbraucherschutz gilt hier nicht",
      "C": "Weder Lager noch physischer Versand nötig",
      "D": "Es entfällt die Pflicht zur Produktkennzeichnung"
    },
    "answer": "C",
    "explanation": "Digitale Produkte lassen sich ohne Lager und Versand ausliefern. Umsatzsteuer und Verbraucherrecht gelten weiterhin, mit Sonderregeln beim Widerruf.",
    "id": 226
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Was bedeutet Bundling im Onlineshop?",
    "options": {
      "A": "Ein Artikel wird in mehreren Varianten angeboten",
      "B": "Ein höherwertiger Artikel wird vorgeschlagen",
      "C": "Ergänzende Artikel werden vorgeschlagen",
      "D": "Mehrere Artikel als Set zu einem Gesamtpreis"
    },
    "answer": "D",
    "explanation": "Beim Bundling werden Produkte gebündelt angeboten, oft mit Preisvorteil gegenüber dem Einzelkauf. Es steigert den Warenkorbwert.",
    "id": 227
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welche Kennzahl misst den Anteil des Umsatzes, der über den Onlinekanal erzielt wird?",
    "options": {
      "A": "Die Retourenquote in Prozent",
      "B": "Die Lagerumschlagshäufigkeit",
      "C": "Die Eigenkapitalquote",
      "D": "Online-Anteil am Gesamtumsatz"
    },
    "answer": "D",
    "explanation": "Der Online-Anteil setzt Umsatz im Onlinekanal ins Verhältnis zum Gesamtumsatz und zeigt die Bedeutung des Kanals. Die anderen Kennzahlen messen Rücklauf, Lager und Finanzierung.",
    "id": 228
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Warum kann Dropshipping für Einsteiger attraktiv sein?",
    "options": {
      "A": "Es erfordert wenig Startkapital für Lagerbestand",
      "B": "Der Händler kontrolliert Qualität und Verpackung selbst",
      "C": "Es verkürzt die Lieferzeiten durch kurze Lieferwege",
      "D": "Es entlastet den Händler bei der Retourenabwicklung"
    },
    "answer": "A",
    "explanation": "Der Verzicht auf Lagerbestand senkt die Einstiegshürde. Qualität, Verpackung und Lieferzeit liegen beim Lieferanten, Haftung, Service und Retouren bleiben beim Händler.",
    "id": 229
  },
  {
    "domain": "geschaeftsmodelle_kanaele",
    "question": "Welche Aussage über Marktplatz-Rankings stimmt, wenn ein Händler mit niedriger Lieferquote und vielen Beschwerden verkauft?",
    "options": {
      "A": "Lieferquoten wirken auf die Gebühren, nicht aufs Ranking",
      "B": "Schlechte Servicewerte können die Sichtbarkeit verringern",
      "C": "Beschwerden werden erst nach zwölf Monaten gewertet",
      "D": "Die Sichtbarkeit richtet sich nach der Firmengröße des Händlers"
    },
    "answer": "B",
    "explanation": "Marktplätze bewerten Lieferzuverlässigkeit und Kundenzufriedenheit und beziehen sie in Ranking und Buy-Box-Vergabe ein. Hohe Beschwerdequoten wirken sich negativ aus.",
    "id": 230
  },
  {
    "domain": "sortiment",
    "question": "Ein Onlineshop führt 8 Warengruppen mit jeweils 25 Artikeln. Wie lauten Sortimentsbreite und Sortimentstiefe je Warengruppe?",
    "options": {
      "A": "Breite 8 Gruppen, Tiefe 25 Artikel je Gruppe",
      "B": "Breite 33 Artikel, Tiefe 8 Warengruppen gesamt",
      "C": "Breite 25 Artikel je Gruppe, Tiefe 8 Gruppen",
      "D": "Breite 200 Artikel, Tiefe 1 Warengruppe"
    },
    "answer": "A",
    "explanation": "Die Sortimentsbreite zählt die Warengruppen oder Produktlinien, die Tiefe die Artikel innerhalb einer Gruppe. Das Gesamtsortiment umfasst hier 8 mal 25, also 200 Artikel.",
    "id": 231
  },
  {
    "domain": "sortiment",
    "question": "Ein Händler für Fahrradzubehör verkauft nur Fahrradhelme, dafür in 140 Modellen, Farben und Größen. Wie ist dieses Sortiment einzuordnen?",
    "options": {
      "A": "Schmal und flach, weil kaum Auswahl besteht",
      "B": "Breit und flach, weil viele Warengruppen mit wenigen Varianten geführt werden",
      "C": "Schmal und tief: wenige Warengruppen mit vielen Varianten",
      "D": "Breit und tief, weil alle Fahrradteile im Programm sind"
    },
    "answer": "C",
    "explanation": "Eine einzige Warengruppe mit vielen Varianten ist schmal und tief. Ein Gemischtwarenhändler mit wenigen Artikeln je Gruppe wäre breit und flach.",
    "id": 232
  },
  {
    "domain": "sortiment",
    "question": "Ein Shop für Gartenbedarf nimmt zusätzlich Grillzubehör und Gartenmöbel auf. Welche Sortimentsentscheidung liegt vor?",
    "options": {
      "A": "Reduktion der Sortimentstiefe",
      "B": "Vertiefung des Sortiments innerhalb einer Gruppe",
      "C": "Bereinigung des Sortiments um Ladenhüter",
      "D": "Verbreiterung des Sortiments um neue Warengruppen"
    },
    "answer": "D",
    "explanation": "Neue Warengruppen erhöhen die Sortimentsbreite. Mehr Varianten innerhalb einer bestehenden Gruppe wären Vertiefung.",
    "id": 233
  },
  {
    "domain": "sortiment",
    "question": "Welche Funktion hat das Kernsortiment eines Shops?",
    "options": {
      "A": "Es umfasst Restposten und Auslaufmodelle",
      "B": "Es prägt das Profil und sichert den Hauptumsatz",
      "C": "Es umfasst Artikel mit der höchsten Retourenquote",
      "D": "Es dient der Auslastung von Lager und Personal"
    },
    "answer": "B",
    "explanation": "Das Kernsortiment ist das Herzstück: Es verschafft dem Shop Identität und den größten Teil des Umsatzes. Das Randsortiment ergänzt es.",
    "id": 234
  },
  {
    "domain": "sortiment",
    "question": "Wozu dient ein Randsortiment?",
    "options": {
      "A": "Es ersetzt das Kernsortiment, sobald dieses auslaufen soll",
      "B": "Es bildet das Profil des Shops und sichert den Hauptumsatz",
      "C": "Es besteht aus Saisonartikeln mit kurzer Verkaufsdauer",
      "D": "Es ergänzt das Kernsortiment und löst Zusatzverkäufe aus"
    },
    "answer": "D",
    "explanation": "Randsortimente erweitern den Nutzen für Kunden und erhöhen den Warenkorb, ohne das Profil zu verwässern. Das Profil und den Hauptumsatz trägt dagegen das Kernsortiment.",
    "id": 235
  },
  {
    "domain": "sortiment",
    "question": "Ein Shop hat 1.200 Stück eines Artikels am Lager, der monatlich nur 60 Stück Absatz erzielt. Wie lang reicht der Bestand?",
    "options": {
      "A": "12 Monate, weil ein Jahr als Richtwert gilt",
      "B": "72 Monate, weil beide Werte multipliziert werden",
      "C": "20 Monate, weil Bestand durch Absatz geteilt wird",
      "D": "2 Monate, weil der Absatz durch den Bestand geteilt wird"
    },
    "answer": "C",
    "explanation": "Lagerreichweite = Bestand / durchschnittlicher Absatz: 1.200 / 60 = 20 Monate. Ein solcher Artikel ist ein Ladenhüter und bindet unnötig Kapital.",
    "id": 236
  },
  {
    "domain": "sortiment",
    "question": "Der Wareneinsatz eines Jahres beträgt 480.000 Euro, der durchschnittliche Lagerbestand 80.000 Euro. Wie hoch ist die Lagerumschlagshäufigkeit?",
    "options": {
      "A": "6, weil Wareneinsatz durch Durchschnittsbestand geteilt wird",
      "B": "60, weil die Werte multipliziert werden",
      "C": "400.000, weil die Werte subtrahiert werden",
      "D": "0,17, weil der Lagerbestand durch den Wareneinsatz geteilt wird"
    },
    "answer": "A",
    "explanation": "Umschlagshäufigkeit = Wareneinsatz / durchschnittlicher Lagerbestand = 480.000 / 80.000 = 6. Das Lager wird also sechsmal im Jahr komplett umgesetzt.",
    "id": 237
  },
  {
    "domain": "sortiment",
    "question": "Bei einer Umschlagshäufigkeit von 6 Mal pro Jahr (360 Tage): Wie lang ist die durchschnittliche Lagerdauer?",
    "options": {
      "A": "6 Tage",
      "B": "60 Tage",
      "C": "30 Tage",
      "D": "120 Tage"
    },
    "answer": "B",
    "explanation": "Durchschnittliche Lagerdauer = 360 / Umschlagshäufigkeit = 360 / 6 = 60 Tage. Je höher der Umschlag, desto kürzer die Lagerdauer.",
    "id": 238
  },
  {
    "domain": "sortiment",
    "question": "Ein Artikel kostet im Einkauf netto 28,40 Euro, wird für netto 49,90 Euro verkauft, und für Versand und Verpackung fallen 4,10 Euro an. Wie hoch ist der Deckungsbeitrag je Stück?",
    "options": {
      "A": "21,50 Euro",
      "B": "17,40 Euro",
      "C": "13,30 Euro",
      "D": "25,60 Euro"
    },
    "answer": "B",
    "explanation": "Deckungsbeitrag = Erlös - variable Kosten = 49,90 - 28,40 - 4,10 = 17,40 Euro. Ohne Abzug des Versands würden 21,50 Euro herauskommen, was die Kosten verschweigt.",
    "id": 239
  },
  {
    "domain": "sortiment",
    "question": "Welcher Anteil der Artikel macht bei einer ABC-Analyse des Sortiments typischerweise den größten Umsatzanteil aus?",
    "options": {
      "A": "Die A-Artikel machen etwa 90 Prozent der Artikelanzahl aus",
      "B": "Die C-Artikel erzielen den Großteil des Umsatzes",
      "C": "Wenige A-Artikel (10 bis 20 Prozent) erzielen den Großteil",
      "D": "Alle Artikel tragen genau gleich zum Umsatz bei"
    },
    "answer": "C",
    "explanation": "Nach dem Pareto-Prinzip erwirtschaften wenige A-Artikel den größten Umsatz. C-Artikel sind zahlreich, tragen aber wenig bei und werden geprüft.",
    "id": 240
  },
  {
    "domain": "sortiment",
    "question": "Was untersucht eine XYZ-Analyse im Sortiment?",
    "options": {
      "A": "Welchen Anteil ein Artikel am Gesamtumsatz hat",
      "B": "Wie hoch die Lagerkosten eines Artikels sind",
      "C": "Wie viele Retouren ein Artikel verursacht",
      "D": "Wie planbar der Absatz eines Artikels ist"
    },
    "answer": "D",
    "explanation": "X-Artikel haben konstanten, gut planbaren Absatz, Z-Artikel schwankenden. Kombiniert mit der ABC-Analyse entsteht eine Matrix für Bestandsplanung und Sortimentsentscheidungen.",
    "id": 241
  },
  {
    "domain": "sortiment",
    "question": "Welche Kombination aus ABC und XYZ beschreibt einen Artikel mit hohem Umsatz und gleichmäßiger Nachfrage?",
    "options": {
      "A": "AX, ein besonders wichtiger und gut planbarer Artikel",
      "B": "CX, ein umsatzstarker und schwer planbarer Artikel",
      "C": "AZ, ein unwichtiger und sehr planbarer Artikel",
      "D": "CZ, ein unwichtiger und schwer planbarer Artikel"
    },
    "answer": "A",
    "explanation": "A steht für hohen Umsatzanteil, X für gleichmäßigen Verbrauch. AX-Artikel sind ideal für automatisierte Disposition mit niedrigem Sicherheitsbestand.",
    "id": 242
  },
  {
    "domain": "sortiment",
    "question": "Ein Shop streicht 30 Artikel mit schwachem Umsatz und hoher Retourenquote aus dem Sortiment. Wie nennt man diese Maßnahme?",
    "options": {
      "A": "Sortimentserweiterung, also Aufnahme zusätzlicher Artikel",
      "B": "Produktdifferenzierung, also Angebot von Varianten",
      "C": "Sortimentsbereinigung, also Streichen schwacher Artikel",
      "D": "Produktinnovation, also Einführung eines neuen Artikels"
    },
    "answer": "C",
    "explanation": "Das gezielte Entfernen schwacher Artikel ist Sortimentsbereinigung bzw. Produktelimination. Sie senkt Kapitalbindung und Komplexität.",
    "id": 243
  },
  {
    "domain": "sortiment",
    "question": "Ein Hersteller bringt dasselbe Basisprodukt in drei Farben und zwei Größen heraus. Welche Programmpolitik liegt vor?",
    "options": {
      "A": "Produktdifferenzierung: ein Produkt in Varianten",
      "B": "Diversifikation, bei der neue Märkte erschlossen werden",
      "C": "Produktelimination, bei der Artikel gestrichen werden",
      "D": "Produktinnovation, bei der ein neuartiges Produkt entsteht"
    },
    "answer": "A",
    "explanation": "Varianten eines Basisprodukts sind Produktdifferenzierung. Eine Variation verändert dagegen ein Produkt selbst, etwa durch ein Facelift.",
    "id": 244
  },
  {
    "domain": "sortiment",
    "question": "Welche Aussage zur Diversifikation im Sortiment ist richtig?",
    "options": {
      "A": "Es werden Artikel aus dem Sortiment genommen und ersetzt",
      "B": "Bestehende Artikel werden in neuen Varianten angeboten",
      "C": "Es werden Preise innerhalb der alten Warengruppen geändert",
      "D": "Neue Produkte in neuen Bereichen kommen ins Sortiment"
    },
    "answer": "D",
    "explanation": "Diversifikation erweitert das Programm um neue Produktbereiche, etwa ein Möbelhändler mit Elektronik. Sie birgt Chancen und Risiken, weil Know-how fehlen kann.",
    "id": 245
  },
  {
    "domain": "sortiment",
    "question": "Ein Käufer legt einen Laptop in den Warenkorb, und der Shop schlägt eine passende Tasche vor. Wie heißt diese Maßnahme?",
    "options": {
      "A": "Retargeting, die erneute Anzeige",
      "B": "Cross-Selling, der Verkauf ergänzender Artikel",
      "C": "Up-Selling, der Verkauf höherwertiger Varianten",
      "D": "Dropshipping, der Versand durch Dritte"
    },
    "answer": "B",
    "explanation": "Passende Ergänzungsprodukte vorzuschlagen heißt Cross-Selling. Up-Selling bietet stattdessen ein teureres oder besseres Modell derselben Art an.",
    "id": 246
  },
  {
    "domain": "sortiment",
    "question": "Ein Shop schlägt statt des 32-GB-Modells das 64-GB-Modell für 30 Euro mehr vor. Welche Maßnahme ist das?",
    "options": {
      "A": "Up-Selling, weil ein höherwertiges Produkt angeboten wird",
      "B": "Down-Selling, weil ein günstigeres Modell angeboten wird",
      "C": "Cross-Selling, weil ein anderes Gerät ergänzt wird",
      "D": "Bundling, weil zwei Produkte gekoppelt werden"
    },
    "answer": "A",
    "explanation": "Die höherwertige Variante derselben Produktart anzubieten ist Up-Selling. Cross-Selling würde Zubehör oder ergänzende Produkte vorschlagen.",
    "id": 247
  },
  {
    "domain": "sortiment",
    "question": "Zwei Artikel kosten einzeln 39,00 Euro und 21,00 Euro. Ein Shop bietet beide als Bundle mit 20 Prozent Nachlass auf die Summe an. Wie hoch ist der Bundle-Preis?",
    "options": {
      "A": "56,00 Euro",
      "B": "40,00 Euro",
      "C": "48,00 Euro",
      "D": "52,50 Euro"
    },
    "answer": "C",
    "explanation": "Summe 60,00 Euro, Nachlass 20 Prozent = 12,00 Euro, Preis 48,00 Euro. Wer Abzüge nur auf einen Artikel bezieht, kommt auf falsche Werte.",
    "id": 248
  },
  {
    "domain": "sortiment",
    "question": "Was ist ein Hauptvorteil des Dropshipping-Modells für das Sortiment?",
    "options": {
      "A": "Der Händler kontrolliert Verpackung und Qualität selbst",
      "B": "Breites Sortiment ohne eigenes Lager, weil der Lieferant versendet",
      "C": "Der Händler erzielt hohe Margen durch den Direktversand",
      "D": "Der Händler haftet nicht für Fehler des Lieferanten beim Versand"
    },
    "answer": "B",
    "explanation": "Beim Dropshipping versendet der Lieferant direkt an den Kunden, und Kapitalbindung sowie Lagerkosten entfallen. Nachteile sind geringere Marge und geringere Kontrolle.",
    "id": 249
  },
  {
    "domain": "sortiment",
    "question": "Welches Risiko entsteht, wenn ein Shop sein Sortiment ausschließlich per Dropshipping von einem einzigen Lieferanten bezieht?",
    "options": {
      "A": "Zu hohe Lagerkosten durch große Bestandsmengen",
      "B": "Fehlende Preisvergleichbarkeit gegenüber Mitbewerbern",
      "C": "Verlust des Rechts auf Widerruf beim Endkunden",
      "D": "Hohe Abhängigkeit: Ausfälle treffen den ganzen Shop"
    },
    "answer": "D",
    "explanation": "Eine einzige Bezugsquelle erzeugt Abhängigkeit. Gegenüber Kunden bleibt der Händler dennoch Vertragspartner und trägt die Verantwortung.",
    "id": 250
  },
  {
    "domain": "sortiment",
    "question": "Warum ist eine eindeutige Artikelkennung wie die GTIN (früher EAN) für das Sortiment im Onlinehandel wichtig?",
    "options": {
      "A": "Sie ordnet Artikel in die Kategorien des Shops ein",
      "B": "Sie ersetzt die Herstellerangabe auf der Verpackung",
      "C": "Sie identifiziert Produkte eindeutig für Marktplätze",
      "D": "Sie bestimmt die Höhe der Versandkosten je Bestellung"
    },
    "answer": "C",
    "explanation": "Marktplätze und Preisvergleichsportale verlangen häufig GTINs, um Produkte eindeutig zuzuordnen. Mit Preis oder Steuer hat die Nummer nichts zu tun.",
    "id": 251
  },
  {
    "domain": "sortiment",
    "question": "Wofür wird ein Product Information Management System (PIM) eingesetzt?",
    "options": {
      "A": "Zur zentralen Pflege von Produktdaten für alle Kanäle",
      "B": "Zur Planung von Bestellmengen anhand der Absatzdaten",
      "C": "Zur Abwicklung von Zahlungen und Rückerstattungen",
      "D": "Zur Verwaltung von Kundenkontakten und Newslettern"
    },
    "answer": "A",
    "explanation": "Ein PIM bündelt Produkttexte, Bilder, Attribute und Varianten an einer Stelle und versorgt Shop, Marktplätze und Kataloge konsistent.",
    "id": 252
  },
  {
    "domain": "sortiment",
    "question": "Welche Folge hat unvollständige oder fehlerhafte Produktdatenpflege typischerweise?",
    "options": {
      "A": "Höhere Auffindbarkeit bei Preisvergleichsportalen",
      "B": "Schlechtere Auffindbarkeit, mehr Retouren, weniger Conversion",
      "C": "Geringere Versandkosten durch kleinere Pakete im Versand",
      "D": "Mehr Reichweite durch schnellere Ladezeiten der Seite"
    },
    "answer": "B",
    "explanation": "Fehlende Attribute und Beschreibungen verschlechtern Suche und Filter und führen zu Fehlkäufen. Das erhöht Retouren und senkt die Abschlussquote.",
    "id": 253
  },
  {
    "domain": "sortiment",
    "question": "Von 600 versandten Stück eines Artikels kommen 180 zurück. Wie hoch ist die Retourenquote?",
    "options": {
      "A": "70 Prozent",
      "B": "3 Prozent",
      "C": "33 Prozent",
      "D": "30 Prozent"
    },
    "answer": "D",
    "explanation": "Retourenquote = Retouren / Versendete = 180 / 600 = 0,30. Bei so hoher Quote lohnt die Prüfung von Beschreibung, Größenangaben und Qualität.",
    "id": 254
  },
  {
    "domain": "sortiment",
    "question": "Ein Artikel mit hoher Marge hat zugleich eine Retourenquote von 45 Prozent. Welche Maßnahme ist im Sortimentsmanagement angemessen?",
    "options": {
      "A": "Den Artikel wegen der Quote sofort aus dem Sortiment nehmen",
      "B": "Die Marge erhöhen, um die Retouren auszugleichen",
      "C": "Ursachen prüfen, Deckungsbeitrag nach Retouren bewerten",
      "D": "Die Retourenfrist für Kunden pauschal verkürzen"
    },
    "answer": "C",
    "explanation": "Die Marge allein täuscht, wenn Rücksendekosten und Wertverlust abgezogen werden. Das gesetzliche Widerrufsrecht lässt sich nicht einfach ausschließen.",
    "id": 255
  },
  {
    "domain": "sortiment",
    "question": "Welche Beschreibung trifft auf Eigenmarken (Private Labels) zu?",
    "options": {
      "A": "Der Händler verkauft Markenartikel fremder Hersteller",
      "B": "Der Händler lässt unter eigenem Namen herstellen, exklusiv",
      "C": "Der Händler vertreibt Markenware im Auftrag des Herstellers",
      "D": "Der Händler verkauft Ware eines Großhändlers ohne Markenaufdruck"
    },
    "answer": "B",
    "explanation": "Eigenmarken ermöglichen höhere Spannen und Abgrenzung vom Wettbewerb, bringen aber Verantwortung für Qualität, Produktsicherheit und Haftung mit sich.",
    "id": 256
  },
  {
    "domain": "sortiment",
    "question": "Wer trägt bei einer Eigenmarke die Hersteller-Verantwortung nach der EU-Produktsicherheitsverordnung (GPSR, seit 13.12.2024)?",
    "options": {
      "A": "Der Händler gilt unter eigenem Namen als Hersteller",
      "B": "Der Händler ist von der Verordnung ausgenommen",
      "C": "Der Lieferant gilt auch bei Eigenmarken als Hersteller",
      "D": "Die Plattform, auf der der Artikel gelistet wird"
    },
    "answer": "A",
    "explanation": "Wer ein Produkt unter eigenem Namen oder eigener Marke in Verkehr bringt, übernimmt die Herstellerpflichten. Dazu gehören Kennzeichnung, Rückverfolgbarkeit und Dokumentation.",
    "id": 257
  },
  {
    "domain": "sortiment",
    "question": "Was verlangt die General Product Safety Regulation (GPSR) unter anderem von Onlinehändlern?",
    "options": {
      "A": "Eine Registrierung jedes Artikels bei der Bundesnetzagentur",
      "B": "Eine Rücknahmepflicht für alle Altgeräte",
      "C": "Eine Zertifizierung jedes Shops durch den TÜV",
      "D": "Hersteller, Kennzeichnung und Sicherheitshinweise"
    },
    "answer": "D",
    "explanation": "Online-Angebote müssen unter anderem Name und Anschrift des Herstellers, eine Produktkennzeichnung und gegebenenfalls Warnhinweise zeigen. Preisgestaltung und Lieferzeit regelt sie nicht.",
    "id": 258
  },
  {
    "domain": "sortiment",
    "question": "Welches Gesetz verpflichtet Hersteller und Händler, die Verpackungen an Verbraucher abgeben, sich bei der Zentralen Stelle Verpackungsregister zu registrieren?",
    "options": {
      "A": "Das Telemediengesetz mit seinen Pflichtangaben",
      "B": "Das Preisangabengesetz in seiner aktuellen Fassung",
      "C": "Das Verpackungsgesetz (VerpackG) mit LUCID-Register",
      "D": "Das Produkthaftungsgesetz mit der Haftung des Herstellers"
    },
    "answer": "C",
    "explanation": "Das Verpackungsgesetz verlangt Registrierung im Verpackungsregister LUCID und die Beteiligung an einem dualen System für Verkaufsverpackungen. Es betrifft auch Onlinehändler.",
    "id": 259
  },
  {
    "domain": "sortiment",
    "question": "Ein Händler verkauft Elektrogeräte. Welche Regelung betrifft ihn zusätzlich zur Verpackungsregistrierung?",
    "options": {
      "A": "Die Altfahrzeugverordnung mit Rücknahmepflichten",
      "B": "Das Textilkennzeichnungsrecht mit Pflichtangaben",
      "C": "Die Verpackungsverordnung von 1998 mit Pfandpflicht",
      "D": "Das ElektroG mit Registrierung und Rücknahmepflichten"
    },
    "answer": "D",
    "explanation": "Das ElektroG verlangt unter anderem Registrierung bei der Stiftung ear, Kennzeichnung und Organisation der Rücknahme. Es gilt auch im Fernabsatz.",
    "id": 260
  },
  {
    "domain": "sortiment",
    "question": "Ein Shop will Alkohol verkaufen. Welche Anforderung ist für das Sortiment zu beachten?",
    "options": {
      "A": "Jugendschutz: keine Abgabe an Minderjährige, Alter prüfen",
      "B": "Eine Altersangabe per Häkchen im Warenkorb reicht aus",
      "C": "Für Alkohol gelten im Fernabsatz die allgemeinen Regeln",
      "D": "Für den Versand ist eine Erlaubnis des Zolls erforderlich"
    },
    "answer": "A",
    "explanation": "Das Jugendschutzgesetz schränkt die Abgabe ein, und im Versandhandel sind wirksame Altersprüfungen nötig. Eine Ausnahme für Onlineshops gibt es nicht.",
    "id": 261
  },
  {
    "domain": "sortiment",
    "question": "Welche Angabe muss ein Shop bei Haushaltsgroßgeräten und Lampen mit EU-Energielabel im Angebot zeigen?",
    "options": {
      "A": "Eine Herstellererklärung zur Konformität des Geräts",
      "B": "Energielabel und Datenblatt in Nähe des Preises",
      "C": "Den Namen des Herstellers im Kopfbereich",
      "D": "Die Energiekosten je Betriebsstunde als Fließtext"
    },
    "answer": "B",
    "explanation": "Nach den EU-Vorschriften zur Energieverbrauchskennzeichnung ist das Label online sichtbar darzustellen und mit dem Datenblatt zu verknüpfen.",
    "id": 262
  },
  {
    "domain": "sortiment",
    "question": "Eine Textilhändlerin verkauft Pullover. Welche Pflichtangabe verlangt die EU-Textilkennzeichnungsverordnung?",
    "options": {
      "A": "Die Faserzusammensetzung in Prozent",
      "B": "Das Herkunftsland jedes Rohstoffs",
      "C": "Die Waschtemperatur als Pflichtbild",
      "D": "Die Stückzahl je Verpackungseinheit"
    },
    "answer": "A",
    "explanation": "Textilerzeugnisse sind mit den enthaltenen Faserarten und ihren Anteilen zu kennzeichnen, auch in Onlineangeboten vor dem Kauf.",
    "id": 263
  },
  {
    "domain": "sortiment",
    "question": "Was beschreibt der Begriff Sortimentsverbund?",
    "options": {
      "A": "Ein Shop kauft alle Artikel bei einem einzigen Lieferanten",
      "B": "Die Preise werden mit Konkurrenten abgestimmt",
      "C": "Ergänzende Artikel werden oft gemeinsam gekauft",
      "D": "Zwei Shops teilen sich ein Lagerhaus"
    },
    "answer": "C",
    "explanation": "Ein Nachfrage- oder Sortimentsverbund entsteht, wenn Kunden Artikel zusammen nachfragen, etwa Drucker und Patronen. Er ist Grundlage für Cross-Selling und Bundles.",
    "id": 264
  },
  {
    "domain": "sortiment",
    "question": "Welche Aussage zur Preislagenpolitik im Sortiment trifft zu?",
    "options": {
      "A": "Die Preislage richtet sich nach dem Einkaufspreis",
      "B": "Mehrere Preislagen sprechen mehrere Käufergruppen an",
      "C": "Eine einzige Preislage erzielt meist höhere Umsätze",
      "D": "Preislagen werden im Onlinehandel von Kunden festgelegt"
    },
    "answer": "B",
    "explanation": "Mehrere Preislagen erschließen unterschiedliche Zielgruppen und erlauben Trading-up. Wichtig ist, dass sie zum Profil des Shops passen.",
    "id": 265
  },
  {
    "domain": "sortiment",
    "question": "Ein Shop vergleicht seine Artikel danach, wie viel Deckungsbeitrag pro Quadratmeter Lagerfläche oder pro eingesetztem Lagerkapital entsteht. Welches Ziel steckt dahinter?",
    "options": {
      "A": "Die Artikel nach Lieferant statt nach Ertrag zu ordnen",
      "B": "Den Einkaufspreis aller Artikel gleich hoch zu halten",
      "C": "Die Lagerfläche gleichmäßig auf alle Artikel zu verteilen",
      "D": "Knappen Raum und Kapital auf ertragreiche Artikel lenken"
    },
    "answer": "D",
    "explanation": "Eine Bewertung je Engpassfaktor zeigt, welche Artikel den knappen Raum und das Kapital am besten nutzen, und liefert Argumente für Bereinigung oder Ausbau.",
    "id": 266
  },
  {
    "domain": "sortiment",
    "question": "Welche Auswirkung hat die Aufnahme saisonaler Artikel wie Weihnachtsdeko auf die Planung?",
    "options": {
      "A": "Die Nachfrage verteilt sich über das Jahr, Planung ist unnötig",
      "B": "Die Bestellung erfolgt erst nach der Saison zu Aktionspreisen",
      "C": "Für diese Artikel entstehen geringere Lagerkosten",
      "D": "Früh planen, da Restbestände nach der Saison riskant sind"
    },
    "answer": "D",
    "explanation": "Saisonware hat kurze Verkaufsfenster. Zu viel Ware führt nach der Saison zu Abschriften, zu wenig zu entgangenem Umsatz. Frühzeitige Planung ist deshalb nötig.",
    "id": 267
  },
  {
    "domain": "sortiment",
    "question": "Welche Bedeutung hat das Leistungsprogramm im Unterschied zum reinen Warensortiment?",
    "options": {
      "A": "Die Anzahl der Artikel pro Warengruppe",
      "B": "Auch Dienstleistungen wie Beratung und Garantie",
      "C": "Das Sortiment an Eigenmarken des Händlers",
      "D": "Die Gesamtheit der Verkaufskanäle des Shops"
    },
    "answer": "B",
    "explanation": "Das Leistungsprogramm ist weiter als das Sortiment: Services wie Installationsangebote oder Verlängerungen der Garantie gehören dazu und tragen zur Differenzierung bei.",
    "id": 268
  },
  {
    "domain": "sortiment",
    "question": "Ein Shop bietet zu Möbeln optional Aufbau und Altmöbelentsorgung an. Welche Wirkung ist zu erwarten?",
    "options": {
      "A": "Zusatzleistungen senken die Gewährleistungspflicht des Händlers",
      "B": "Die Leistungen erhöhen die Retourenquote der Möbel",
      "C": "Zusatzleistungen differenzieren und bringen Erlöse",
      "D": "Die Leistungen müssen kostenlos angeboten werden"
    },
    "answer": "C",
    "explanation": "Dienstleistungen erweitern das Leistungsprogramm, erhöhen den Kundennutzen und erschließen eigene Erlösquellen. Sie müssen aber kalkuliert und organisiert werden.",
    "id": 269
  },
  {
    "domain": "sortiment",
    "question": "Ein Lieferant verlangt eine Mindestbestellmenge von 50 Stück zu 6,20 Euro Einkaufspreis. Wie hoch ist das gebundene Kapital bei Erstbestellung?",
    "options": {
      "A": "310 Euro",
      "B": "3.100 Euro",
      "C": "124 Euro",
      "D": "56,20 Euro"
    },
    "answer": "A",
    "explanation": "50 Stück mal 6,20 Euro ergeben 310 Euro. Mindestmengen erhöhen die Kapitalbindung und das Risiko bei schwach laufenden Artikeln.",
    "id": 270
  },
  {
    "domain": "sortiment",
    "question": "Eine Warengruppe erzielt 150.000 Euro von insgesamt 600.000 Euro Umsatz. Wie hoch ist ihr Umsatzanteil?",
    "options": {
      "A": "40 Prozent",
      "B": "4 Prozent",
      "C": "25 Prozent",
      "D": "75 Prozent"
    },
    "answer": "C",
    "explanation": "Umsatzanteil = 150.000 / 600.000 = 0,25 oder 25 Prozent. Solche Anteile fließen in die Sortimentsstrukturanalyse ein.",
    "id": 271
  },
  {
    "domain": "sortiment",
    "question": "Welche Entscheidung folgt typischerweise aus einem Sortimentsprofil mit vielen C-Artikeln und hohem Kapitaleinsatz?",
    "options": {
      "A": "Die Pflege der A-Artikel einstellen und ersetzen",
      "B": "Prüfen, welche C-Artikel gestrichen werden können",
      "C": "Die C-Artikel im Lager verdoppeln, um Mengen zu sichern",
      "D": "Die Werbung für die C-Artikel kräftig erhöhen"
    },
    "answer": "B",
    "explanation": "C-Artikel binden oft Kapital bei geringem Beitrag. Streichen, Bündeln oder Fremdlagerung senken Komplexität und Kosten.",
    "id": 272
  },
  {
    "domain": "sortiment",
    "question": "Ein Marktplatzhändler ist von den Vorgaben des Marktplatzes zur Produktdarstellung abhängig. Welches Risiko beschreibt das?",
    "options": {
      "A": "Fehlende Reichweite, weil der Marktplatz zu klein ist",
      "B": "Steigende Lagerkosten durch Vorgaben zur Bevorratung",
      "C": "Wegfall der Gewährleistung gegenüber Marktplatzkunden",
      "D": "Plattformabhängigkeit, da Regeln einseitig wechseln"
    },
    "answer": "D",
    "explanation": "Wer überwiegend über einen Marktplatz verkauft, hängt von dessen Regeln, Gebühren und Sichtbarkeitsalgorithmen ab. Ein eigener Shop reduziert diese Abhängigkeit.",
    "id": 273
  },
  {
    "domain": "sortiment",
    "question": "Was bedeutet Sortimentskonsistenz?",
    "options": {
      "A": "Die Artikel passen zusammen und wirken stimmig",
      "B": "Alle Artikel haben exakt den gleichen Verkaufspreis",
      "C": "Alle Artikel werden gleichzeitig neu eingeführt",
      "D": "Alle Artikel stammen vom gleichen Lieferanten"
    },
    "answer": "A",
    "explanation": "Ein stimmiges Sortiment hat ein erkennbares Profil und erleichtert Orientierung und Vertrauen. Ein Sammelsurium wirkt beliebig und schwächt die Kompetenzanmutung.",
    "id": 274
  },
  {
    "domain": "sortiment",
    "question": "Wie wird bei einem Rückruf eines sicherheitsrelevanten Produkts im Sortiment gehandelt?",
    "options": {
      "A": "Das Angebot sperren, aber die Behörden nicht informieren",
      "B": "Angebot sperren, Kunden und Marktüberwachung informieren",
      "C": "Bestände abverkaufen und Kunden erst bei Anfragen informieren",
      "D": "Kunden bitten, die Gefahr selbst zu beheben oder zu melden"
    },
    "answer": "B",
    "explanation": "Bei gefährlichen Produkten gelten Melde- und Rückrufpflichten. Der Händler muss den Verkauf stoppen und betroffene Kunden informieren.",
    "id": 275
  },
  {
    "domain": "sortiment",
    "question": "Welche Voraussetzung gilt für den Vertrieb von Produkten mit CE-Kennzeichnung im Sortiment?",
    "options": {
      "A": "Die CE-Kennzeichnung gilt für Lebensmittel und Kosmetika",
      "B": "Die CE-Kennzeichnung ist eine freiwillige Gütemarke der Händler",
      "C": "Händler dürfen nur ordnungsgemäß gekennzeichnete Ware anbieten",
      "D": "Sie bescheinigt die Prüfung durch eine unabhängige Stelle"
    },
    "answer": "C",
    "explanation": "Die CE-Kennzeichnung ist bei vielen Produktgruppen Pflicht und zeigt die Konformität mit EU-Vorschriften. Händler dürfen offensichtlich nicht konforme Produkte nicht bereitstellen.",
    "id": 276
  },
  {
    "domain": "sortiment",
    "question": "Welche Information gehört zu den Pflichtangaben der Preisangabenverordnung bei Lebensmitteln, die nach Gewicht verkauft werden?",
    "options": {
      "A": "Den Grundpreis, etwa je Kilogramm, zusätzlich zum Gesamtpreis",
      "B": "Den Preis für gewerbliche Geschäftskunden im Angebot",
      "C": "Den Preis vor Abzug der Umsatzsteuer, ohne Grundpreis",
      "D": "Den Einkaufspreis des Händlers, ohne weitere Preisangabe"
    },
    "answer": "A",
    "explanation": "Bei Waren nach Gewicht, Volumen, Länge oder Fläche ist der Grundpreis anzugeben. So können Verbraucher Angebote vergleichen.",
    "id": 277
  },
  {
    "domain": "sortiment",
    "question": "Ein Shop führt ein Eigenmarkensortiment ein und strebt eine Handelsspanne von 40 Prozent an. Der Einkaufspreis eines Artikels beträgt 30 Euro netto. Welchen Nettoverkaufspreis erfordert das?",
    "options": {
      "A": "70 Euro, weil die Spanne in Euro aufgeschlagen wird",
      "B": "33 Euro, weil 10 Prozent auf den Einkaufspreis kommen",
      "C": "42 Euro, weil die Spanne auf den Einkaufspreis bezogen wird",
      "D": "50 Euro, weil die Spanne auf den Verkaufspreis bezogen wird"
    },
    "answer": "D",
    "explanation": "Handelsspanne = (VK - EK) / VK. Bei 40 Prozent bleibt 60 Prozent des VK als Einkaufspreis: 30 / 0,6 = 50 Euro. Der Bezug auf den Einkaufspreis wäre ein Kalkulationszuschlag.",
    "id": 278
  },
  {
    "domain": "sortiment",
    "question": "Ein Shop entdeckt, dass Käufer eines Produkts häufig auch eine Pflegelösung kaufen, die nicht im Sortiment ist. Welche Entscheidung ist plausibel?",
    "options": {
      "A": "Den Preis des Hauptprodukts anheben und die Lösung weglassen",
      "B": "Die Pflegelösung als Ergänzung aufnehmen und empfehlen",
      "C": "Die Pflegelösung als Gratisbeigabe ohne Verkauf anbieten",
      "D": "Das Zusatzprodukt erst nach einem Jahr Beobachtung aufnehmen"
    },
    "answer": "B",
    "explanation": "Der erkennbare Nachfrageverbund spricht für die Aufnahme des Ergänzungsartikels. Er erhöht den Warenkorb und die Kundenzufriedenheit.",
    "id": 279
  },
  {
    "domain": "sortiment",
    "question": "Wie wirkt sich ein sehr breites und tiefes Sortiment ohne Kategorisierung und Filter auf Kunden aus?",
    "options": {
      "A": "Die Conversion steigt durch die größere Auswahl",
      "B": "Die Kundenbindung steigt durch mehr Vergleichsmöglichkeiten",
      "C": "Die Lagerkosten sinken durch die größere Auswahl",
      "D": "Orientierung fällt schwer, die Abbruchquote steigt"
    },
    "answer": "D",
    "explanation": "Eine große Auswahl ohne Struktur überfordert. Klare Kategorien, Filter und Suche sind nötig, damit Breite und Tiefe tatsächlich nutzen.",
    "id": 280
  },
  {
    "domain": "sortiment",
    "question": "Ein Shop prüft per Nutzwertanalyse drei mögliche neue Warengruppen. Was geschieht dabei?",
    "options": {
      "A": "Kriterien gewichten, Warengruppen bewerten, Punkte summieren",
      "B": "Kosten und Erlöse je Warengruppe gegenüberstellen, Differenz bilden",
      "C": "Die Warengruppen nach Umsatz ordnen und die größte wählen",
      "D": "Kunden befragen und die häufigste Nennung übernehmen"
    },
    "answer": "A",
    "explanation": "Bei der Nutzwertanalyse werden Kriterien gewichtet, Alternativen bewertet und gewichtete Punktzahlen summiert. So lassen sich auch qualitative Faktoren vergleichbar machen.",
    "id": 281
  },
  {
    "domain": "sortiment",
    "question": "Was versteht man unter Category Management?",
    "options": {
      "A": "Steuerung des Einkaufs nach Lieferanten statt nach Warengruppen",
      "B": "Sortimentspflege durch einzelne Artikelverantwortliche",
      "C": "Steuerung von Warengruppen als eigene Geschäftseinheiten",
      "D": "Verwaltung der Produktdaten in einem PIM-System"
    },
    "answer": "C",
    "explanation": "Beim Category Management werden Warengruppen ganzheitlich geplant und gesteuert, mit Blick auf Kundenbedürfnisse, Ertrag und Platzierung.",
    "id": 282
  },
  {
    "domain": "sortiment",
    "question": "Ein Shop bietet Produktvarianten (Größe, Farbe) als eigene Artikel an, ohne sie zu verknüpfen. Welcher Nachteil entsteht?",
    "options": {
      "A": "Die Produktseiten werden bei Marktplätzen abgelehnt",
      "B": "Varianten schwer auffindbar, Bestände unklar",
      "C": "Die Mehrwertsteuer wird je Variante falsch berechnet",
      "D": "Die Retourenquote sinkt, weil Kunden genauer wählen"
    },
    "answer": "B",
    "explanation": "Eine fehlende Variantenstruktur erschwert Auswahl und Datenpflege. Systeme bilden Varianten daher als Gruppe unter einem Stammartikel ab.",
    "id": 283
  },
  {
    "domain": "sortiment",
    "question": "Ein Händler will wissen, ob ein Artikel kannibalisiert wird. Was bedeutet Kannibalisierung im Sortiment?",
    "options": {
      "A": "Ein neuer Artikel nimmt Altartikeln Umsatz weg",
      "B": "Ein Artikel wird von Konkurrenten gekauft",
      "C": "Ein Artikel wird nicht mehr vom Lieferanten geliefert",
      "D": "Ein Artikel ist gesetzlich nicht mehr erlaubt"
    },
    "answer": "A",
    "explanation": "Bei der Kannibalisierung verlagert sich Nachfrage innerhalb des eigenen Programms, sodass der Gesamtumsatz weniger wächst als der Umsatz des neuen Artikels.",
    "id": 284
  },
  {
    "domain": "sortiment",
    "question": "Ein Händler stellt fest, dass 15 Prozent der Artikel 65 Prozent der Retouren verursachen. Wie sollte er vorgehen?",
    "options": {
      "A": "Die Retourenfrist für diese Artikel pauschal verkürzen",
      "B": "Die Artikel in den Preisvergleichen ausblenden",
      "C": "Die Artikel gezielt analysieren und Qualität verbessern",
      "D": "Die Retourenkosten über höhere Versandkosten ausgleichen"
    },
    "answer": "C",
    "explanation": "Eine konzentrierte Retourenhäufung deutet auf konkrete Ursachen hin. Gezielte Korrekturen sind wirksamer als pauschale Maßnahmen.",
    "id": 285
  },
  {
    "domain": "technische_systeme",
    "question": "Ein Händler möchte Preisänderungen nicht manuell in drei Systemen pflegen. Welche Lösung adressiert dieses Problem am besten?",
    "options": {
      "A": "Ein Redaktionsplan für die Produktbeschreibungen",
      "B": "Eine API für die zentrale Preisübertragung",
      "C": "Ein Plug-in zur Optimierung der Bilddateien",
      "D": "Ein Dashboard für die Auswertung der Besucherzahlen"
    },
    "answer": "B",
    "explanation": "Eine API automatisiert den Datenaustausch zwischen Systemen und vermeidet Mehrfachpflege und Fehler. Newsletter, Backup und Social Media lösen das Datenproblem nicht.",
    "id": 286
  },
  {
    "domain": "technische_systeme",
    "question": "Welcher Unterschied besteht zwischen einer Open-Source-Shopsoftware und einer gehosteten SaaS-Lösung?",
    "options": {
      "A": "Bei SaaS erhält der Händler den Quellcode kostenlos",
      "B": "Open Source wird vom Anbieter gehostet und gewartet",
      "C": "Bei Open Source betreibt der Händler die Installation selbst",
      "D": "SaaS verlangt einen eigenen Server im Büro des Händlers"
    },
    "answer": "C",
    "explanation": "Open-Source-Systeme laufen auf eigener oder gemieteter Infrastruktur, der Händler kümmert sich um Updates und Sicherheit. SaaS wird vom Anbieter betrieben, der Quellcode bleibt dort meist geschlossen.",
    "id": 287
  },
  {
    "domain": "technische_systeme",
    "question": "Was ist eine REST-API?",
    "options": {
      "A": "Eine Schnittstelle für Datenaustausch per HTTP",
      "B": "Ein Datenformat für die Archivierung von Rechnungen",
      "C": "Ein Protokoll für den Versand von E-Mails",
      "D": "Ein Verfahren zur Verschlüsselung von Zahlungsdaten"
    },
    "answer": "A",
    "explanation": "REST-APIs nutzen HTTP-Methoden wie GET und POST, um Daten zwischen Systemen auszutauschen, meist im JSON-Format. Sie sind Standard bei Shopanbindungen.",
    "id": 288
  },
  {
    "domain": "technische_systeme",
    "question": "Welche Aufgabe übernimmt ein Warenwirtschaftssystem (WWS) im Onlinehandel?",
    "options": {
      "A": "Es pflegt Produkttexte und Bilder für alle Kanäle",
      "B": "Es verwaltet Bestände und Aufträge zentral",
      "C": "Es wickelt Zahlungen und Rückerstattungen ab",
      "D": "Es steuert Werbeanzeigen und Gebote bei Suchmaschinen"
    },
    "answer": "B",
    "explanation": "Das WWS bildet Warenflüsse ab, von Bestandsführung bis Versandabwicklung, und stimmt sich mit dem Shop ab. Ladezeit und Sicherheit sind andere Aufgaben.",
    "id": 289
  },
  {
    "domain": "technische_systeme",
    "question": "Was ist ein Content Delivery Network (CDN) und welchen Nutzen bringt es einem Onlineshop?",
    "options": {
      "A": "Ein Verzeichnis für Kundenrezensionen im Netz",
      "B": "Ein Zahlungsdienst für internationale Kreditkarten",
      "C": "Server nahe beim Nutzer liefern Inhalte schneller aus",
      "D": "Ein Werbenetzwerk für bezahlte Suchanzeigen"
    },
    "answer": "C",
    "explanation": "Ein CDN liefert statische Inhalte von geografisch nahen Servern aus und beschleunigt so den Seitenaufbau. Das verbessert Nutzererlebnis und Konversion.",
    "id": 290
  },
  {
    "domain": "technische_systeme",
    "question": "Wofür steht die Abkürzung ERP?",
    "options": {
      "A": "Electronic Resource Planning",
      "B": "Enterprise Resource Planning",
      "C": "Enterprise Retail Processing",
      "D": "Extended Resource Platform"
    },
    "answer": "B",
    "explanation": "ERP-Systeme bündeln Bereiche wie Finanzen, Einkauf, Lager und Vertrieb in einer Software. Sie bilden oft das Rückgrat der Prozesse hinter dem Shop.",
    "id": 291
  },
  {
    "domain": "technische_systeme",
    "question": "Ein Shop zeigt auf Produktseiten Lagerbestand in Echtzeit an. Welche technische Voraussetzung ist dafür besonders wichtig?",
    "options": {
      "A": "Eine mehrsprachige Oberfläche im Shop",
      "B": "Ein Abgleich der Preise mit Preisportalen",
      "C": "Zeitnaher Abgleich mit der Warenwirtschaft",
      "D": "Tägliche Sicherung der Kundendaten"
    },
    "answer": "C",
    "explanation": "Echtzeitbestände setzen laufenden Datenabgleich zwischen Shop und WWS voraus, sonst drohen Überverkäufe. Bildspeicher und Newsletter spielen dabei keine Rolle.",
    "id": 292
  },
  {
    "domain": "technische_systeme",
    "question": "Was bedeutet SSL/TLS im Onlineshop?",
    "options": {
      "A": "Prüfung der Bonität von Neukunden im Checkout",
      "B": "Schutz vor Spam in Kontaktformularen",
      "C": "Verschlüsselte Datenübertragung zum Server",
      "D": "Sperrung von Zugriffen aus bestimmten Ländern"
    },
    "answer": "C",
    "explanation": "TLS (Nachfolger von SSL) verschlüsselt den Datenverkehr und ist an https und dem Schlosssymbol erkennbar. Es schützt Kundendaten bei Eingabe und Zahlung.",
    "id": 293
  },
  {
    "domain": "technische_systeme",
    "question": "Welche Beschreibung trifft auf ein Headless-Commerce-System zu?",
    "options": {
      "A": "Frontend und Backend laufen in einer Anwendung",
      "B": "Der Shop wird über eine App statt per Browser genutzt",
      "C": "Die Software hat keine Verwaltungsoberfläche",
      "D": "Frontend und Backend sind per API getrennt"
    },
    "answer": "D",
    "explanation": "Beim Headless-Ansatz liefert das Backend Daten per API an beliebige Frontends wie Web, App oder Kiosk. So lassen sich Kanäle flexibel bedienen.",
    "id": 294
  },
  {
    "domain": "technische_systeme",
    "question": "Ein Shop lädt auf dem Smartphone sehr langsam. Welche Maßnahme verbessert die Ladezeit am wahrscheinlichsten?",
    "options": {
      "A": "Mehr Tracking-Skripte auf der Seite einbinden",
      "B": "Zusätzliche Schriftarten für jede Seite laden",
      "C": "Alle Produktbilder in Originalgröße einbetten",
      "D": "Bilder komprimieren und modern ausliefern"
    },
    "answer": "D",
    "explanation": "Große Bilddateien sind häufig der Hauptgrund für lange Ladezeiten. Komprimierung und Formate wie WebP senken die Datenmenge deutlich.",
    "id": 295
  },
  {
    "domain": "technische_systeme",
    "question": "Welche Funktion hat ein Payment Service Provider (PSP)?",
    "options": {
      "A": "Er prüft die Bonität von Kunden im Shop",
      "B": "Er berechnet die Umsatzsteuer je Land",
      "C": "Er verwaltet die Retouren der Kunden",
      "D": "Er bündelt mehrere Zahlungsarten"
    },
    "answer": "D",
    "explanation": "Ein PSP bindet Kreditkarte, Lastschrift, Wallets und weitere Verfahren über eine Schnittstelle an. So muss der Händler nicht jedes Verfahren einzeln anbinden.",
    "id": 296
  },
  {
    "domain": "technische_systeme",
    "question": "Was beschreibt ein Webhook?",
    "options": {
      "A": "Ein Verfahren zur Anmeldung per Passwort",
      "B": "Eine Abfrage, bei der ein System Daten anfordert",
      "C": "Eine automatische Meldung an ein anderes System",
      "D": "Ein Protokoll zur Verschlüsselung von Datenbanken"
    },
    "answer": "C",
    "explanation": "Webhooks melden Ereignisse, etwa eine neue Bestellung, per HTTP an ein Zielsystem. Das Zielsystem muss nicht ständig nachfragen.",
    "id": 297
  },
  {
    "domain": "technische_systeme",
    "question": "Was bedeutet Skalierbarkeit bei Shopsystemen?",
    "options": {
      "A": "Es bewältigt wachsende Last",
      "B": "Es passt sich dem Bildschirm an",
      "C": "Es sendet Daten verschlüsselt",
      "D": "Es speichert Daten zentral"
    },
    "answer": "A",
    "explanation": "Skalierbare Systeme wachsen mit der Last, etwa in Aktionsphasen wie dem Black Friday. Fehlende Skalierbarkeit führt zu Ausfällen bei Spitzen.",
    "id": 298
  },
  {
    "domain": "technische_systeme",
    "question": "Welchen Zweck erfüllt ein Staging-System bei der Shopentwicklung?",
    "options": {
      "A": "Es ersetzt im Betrieb den Live-Shop des Händlers",
      "B": "Es sichert Kundendaten in einem zweiten Rechenzentrum",
      "C": "Es verteilt Anfragen auf mehrere Server",
      "D": "Änderungen werden vor dem Livegang getestet"
    },
    "answer": "D",
    "explanation": "Eine Staging-Umgebung ist eine Testkopie des Shops. So lassen sich neue Funktionen prüfen, ohne Kunden zu stören.",
    "id": 299
  },
  {
    "domain": "technische_systeme",
    "question": "Eine Marktplatzanbindung soll Bestellungen automatisch ins WWS übernehmen. Wie heißt der technische Vorgang?",
    "options": {
      "A": "Datenmigration beim Systemwechsel",
      "B": "Datensicherung auf externem Laufwerk",
      "C": "Datenbereinigung durch den Kundenservice",
      "D": "Datenintegration per Schnittstelle"
    },
    "answer": "D",
    "explanation": "Über eine Schnittstelle werden Bestelldaten automatisiert übertragen, was Fehler und Aufwand senkt. Manuelle Wege sind langsam und fehleranfällig.",
    "id": 300
  },
  {
    "domain": "technische_systeme",
    "question": "Welche Datenstruktur nutzen Produktfeeds für Preissuchmaschinen häufig?",
    "options": {
      "A": "PDF- oder Word-Dateien",
      "B": "PNG- oder JPG-Dateien",
      "C": "XML- oder CSV-Dateien",
      "D": "ZIP- oder ISO-Dateien"
    },
    "answer": "C",
    "explanation": "Produktfeeds liefern Titel, Preis, Verfügbarkeit und weitere Attribute in strukturierten Formaten. XML und CSV sind weit verbreitet.",
    "id": 301
  },
  {
    "domain": "technische_systeme",
    "question": "Was kennzeichnet ein Monolith im Vergleich zu einer Microservices-Architektur?",
    "options": {
      "A": "Alle Funktionen liegen in einer Anwendung",
      "B": "Die Funktionen laufen in kleinen eigenen Diensten",
      "C": "Das System läuft ohne Datenbank in der Cloud",
      "D": "Die Software wird ohne Quellcode ausgeliefert"
    },
    "answer": "A",
    "explanation": "Ein Monolith bündelt Funktionen in einem Block, Microservices teilen sie in eigenständige, einzeln änderbare Dienste. Das beeinflusst Wartung und Skalierung.",
    "id": 302
  },
  {
    "domain": "technische_systeme",
    "question": "Warum ist eine regelmäßige Datensicherung (Backup) für Shopbetreiber unverzichtbar?",
    "options": {
      "A": "Sie schützt Zahlungsdaten bei der Übertragung",
      "B": "Sie verhindert Angriffe von außen auf den Server",
      "C": "Sie senkt die Kosten für das Hosting",
      "D": "Sie ermöglicht die Datenwiederherstellung"
    },
    "answer": "D",
    "explanation": "Backups sichern Bestell-, Kunden- und Produktdaten gegen Verlust. Für den Schutz sollte die Wiederherstellung regelmäßig getestet werden.",
    "id": 303
  },
  {
    "domain": "technische_systeme",
    "question": "Eine Zwei-Faktor-Authentifizierung (2FA) für den Shop-Admin schützt vor",
    "options": {
      "A": "Datenverlust durch Ausfall des Servers",
      "B": "unbefugtem Zugriff trotz bekanntem Passwort",
      "C": "Schadsoftware auf dem Rechner der Kunden",
      "D": "Überlastung des Servers bei Aktionen"
    },
    "answer": "B",
    "explanation": "2FA verlangt zusätzlich zum Passwort einen zweiten Nachweis, etwa einen Code aus einer App. Ein gestohlenes Passwort allein reicht dann nicht.",
    "id": 304
  },
  {
    "domain": "technische_systeme",
    "question": "Welches Ziel hat Responsive Design?",
    "options": {
      "A": "Das Layout passt sich dem Bildschirm an",
      "B": "Die Seite lässt sich als App installieren",
      "C": "Die Seite wird für Screenreader aufbereitet",
      "D": "Die Seite wird in mehrere Sprachen übersetzt"
    },
    "answer": "A",
    "explanation": "Responsive Layouts reagieren auf Gerät und Auflösung, sodass der Shop auf Smartphone, Tablet und PC nutzbar bleibt.",
    "id": 305
  },
  {
    "domain": "technische_systeme",
    "question": "Was ist ein Single Sign-on (SSO)?",
    "options": {
      "A": "Ein Verfahren zur Passwortverschlüsselung",
      "B": "Ein Bezahlverfahren mit Einmalpasswort",
      "C": "Eine Anmeldung für mehrere Anwendungen",
      "D": "Ein Passwort, das nach Nutzung verfällt"
    },
    "answer": "C",
    "explanation": "SSO erspart wiederholte Logins in verbundenen Systemen. Es erhöht Komfort und kann bei richtiger Umsetzung die Sicherheit steigern.",
    "id": 306
  },
  {
    "domain": "technische_systeme",
    "question": "Welchen Vorteil bietet ein Cloud-Hosting gegenüber einem lokalen Server im Büro?",
    "options": {
      "A": "Die Anschaffungskosten für Hardware liegen höher",
      "B": "Die Kapazität lässt sich flexibel anpassen",
      "C": "Es entfallen die laufenden Hosting-Kosten",
      "D": "Die Daten liegen physisch im Büro des Betreibers"
    },
    "answer": "B",
    "explanation": "Cloud-Anbieter stellen flexibel Rechenleistung bereit und übernehmen Hardwarebetrieb. Datenschutzpflichten gelten weiter, und Kosten fallen nutzungsabhängig an.",
    "id": 307
  },
  {
    "domain": "technische_systeme",
    "question": "Welche Kennzahl beschreibt die Verfügbarkeit eines Shopsystems?",
    "options": {
      "A": "Die Absprungrate der Startseite",
      "B": "Die Zahl der Bestellungen je Stunde",
      "C": "Die Antwortzeit des Kundenservice",
      "D": "Der Uptime-Anteil in Prozent"
    },
    "answer": "D",
    "explanation": "Uptime gibt an, wie viel Zeit das System erreichbar war. 99,9 Prozent entsprechen rund 8,8 Stunden Ausfall pro Jahr.",
    "id": 308
  },
  {
    "domain": "technische_systeme",
    "question": "Ein Plug-in für einen Shop wurde seit Jahren nicht aktualisiert. Welches Risiko besteht?",
    "options": {
      "A": "Sicherheitslücken und Inkompatibilität",
      "B": "Höhere Kosten durch doppelte Lizenzgebühren",
      "C": "Wegfall der Gewährleistung gegenüber den Kunden",
      "D": "Sperrung des Shops durch die Domainverwaltung"
    },
    "answer": "A",
    "explanation": "Veraltete Erweiterungen sind ein typisches Einfallstor für Angriffe und können Updates blockieren. Regelmäßige Pflege gehört zum Betrieb.",
    "id": 309
  },
  {
    "domain": "technische_systeme",
    "question": "Was ist ein Sitemap-Dokument (sitemap.xml)?",
    "options": {
      "A": "Eine Liste gesperrter Seiten für Suchroboter",
      "B": "Eine Datei mit den Seiten der Website",
      "C": "Eine Auswertung der Besucherströme je Seite",
      "D": "Eine Karte der Serverstandorte im Netz"
    },
    "answer": "B",
    "explanation": "Die Sitemap hilft Suchmaschinen, Seiten zu finden und zu indexieren. Sie ist ein Baustein technischer SEO.",
    "id": 310
  },
  {
    "domain": "technische_systeme",
    "question": "Wofür wird ein Barcode-Standard wie GTIN/EAN in Shopsystemen genutzt?",
    "options": {
      "A": "Zur Zuordnung von Kunden zu Bestellungen",
      "B": "Zur eindeutigen Produktidentifikation",
      "C": "Zur Festlegung der Artikelkategorie im Shop",
      "D": "Zur Kennzeichnung der Lieferanten"
    },
    "answer": "B",
    "explanation": "GTIN/EAN identifizieren Artikel weltweit eindeutig und sind für Marktplätze und Preisvergleichsportale oft verpflichtend.",
    "id": 311
  },
  {
    "domain": "technische_systeme",
    "question": "Welche Beschreibung passt zu einem Order Management System (OMS)?",
    "options": {
      "A": "Es verwaltet Produktdaten für alle Kanäle",
      "B": "Es überwacht die Lagerbestände in der Halle",
      "C": "Es sendet Newsletter an Bestandskunden",
      "D": "Es steuert Bestellungen bis zur Retoure"
    },
    "answer": "D",
    "explanation": "Ein OMS orchestriert Bestellungen, Lagerzuordnung, Versand und Rückabwicklung, oft über mehrere Kanäle.",
    "id": 312
  },
  {
    "domain": "technische_systeme",
    "question": "Welches Risiko besteht, wenn ein Shop keine Lastspitzen einplant?",
    "options": {
      "A": "Ausfälle oder lange Ladezeiten bei Aktionen",
      "B": "Steigende Retourenquoten durch zu viel Werbung",
      "C": "Höhere Gebühren beim Zahlungsdienstleister",
      "D": "Fehlerhafte Umsatzsteuerberechnung im Checkout"
    },
    "answer": "A",
    "explanation": "Ohne Lasttests und skalierbare Infrastruktur können Server bei Spitzen überlastet werden. Kunden springen dann ab und Umsatz geht verloren.",
    "id": 313
  },
  {
    "domain": "technische_systeme",
    "question": "Ein Shop liefert nach Eingang einer Zahlung automatisch eine Bestellbestätigung. Wie heißt eine solche automatische Verarbeitung ohne manuellen Eingriff?",
    "options": {
      "A": "Regelbasierte Prozessautomatisierung",
      "B": "Datenmigration zwischen zwei Systemen",
      "C": "Statistische Auswertung der Bestelldaten",
      "D": "Dynamische Preisanpassung nach Nachfrage"
    },
    "answer": "A",
    "explanation": "Regelbasierte Automatisierung löst Folgeschritte wie Bestätigungen ohne manuellen Eingriff aus. Das spart Zeit und senkt Fehler.",
    "id": 314
  },
  {
    "domain": "technische_systeme",
    "question": "Was bedeutet Interoperabilität zwischen E-Commerce-Systemen?",
    "options": {
      "A": "Systeme können Daten austauschen",
      "B": "Systeme laufen auf einem Server",
      "C": "Systeme teilen eine Oberfläche",
      "D": "Systeme sind beliebig erweiterbar"
    },
    "answer": "A",
    "explanation": "Interoperabilität ist die Fähigkeit unterschiedlicher Systeme, über Standards und Schnittstellen zusammenzuwirken. Sie ist Voraussetzung für Integrationen.",
    "id": 315
  },
  {
    "domain": "technische_systeme",
    "question": "Wofür steht JSON in Zusammenhang mit Schnittstellen?",
    "options": {
      "A": "Ein Verfahren zur Authentifizierung per Token",
      "B": "Ein Standard für Zahlungsverschlüsselung",
      "C": "Ein leichtes Format für strukturierte Daten",
      "D": "Ein Protokoll für den Versand von E-Mails"
    },
    "answer": "C",
    "explanation": "JSON (JavaScript Object Notation) stellt Daten als Schlüssel-Wert-Paare dar und ist bei REST-APIs sehr verbreitet.",
    "id": 316
  },
  {
    "domain": "technische_systeme",
    "question": "Ein Händler wählt zwischen Eigenentwicklung und Standardsoftware für den Shop. Was spricht typischerweise für Standardsoftware?",
    "options": {
      "A": "Geringere Einführungszeit und Kosten",
      "B": "Höhere Flexibilität bei Sonderwünschen",
      "C": "Mehr Kontrolle über den Quellcode",
      "D": "Weniger Abhängigkeit von Anbietern"
    },
    "answer": "A",
    "explanation": "Standardlösungen bieten bewährte Funktionen und sind schneller einsatzbereit. Individuelle Anpassungen und Wartung bleiben aber Themen.",
    "id": 317
  },
  {
    "domain": "technische_systeme",
    "question": "Was ist ein A/B-Test im technischen Kontext eines Shops?",
    "options": {
      "A": "Zwei Seitenvarianten werden verglichen",
      "B": "Zwei Server teilen sich die Last",
      "C": "Zwei Datenbanken werden abgeglichen",
      "D": "Zwei Zahlarten werden gebündelt"
    },
    "answer": "A",
    "explanation": "Beim A/B-Test sieht eine Gruppe Variante A, die andere Variante B. So lässt sich messen, welche Version besser konvertiert.",
    "id": 318
  },
  {
    "domain": "technische_systeme",
    "question": "Welche Aufgabe hat ein Tag-Management-System (TMS)?",
    "options": {
      "A": "Es verwaltet Produktdaten zentral",
      "B": "Es steuert Kampagnen in Suchmaschinen",
      "C": "Es berechnet die Klickpreise für Anzeigen",
      "D": "Es verwaltet Tracking-Codes zentral"
    },
    "answer": "D",
    "explanation": "Mit einem TMS lassen sich Marketing- und Analyse-Skripte zentral einbinden. Das erleichtert die Pflege und die Einwilligungssteuerung.",
    "id": 319
  },
  {
    "domain": "technische_systeme",
    "question": "Warum ist eine Consent-Management-Plattform (CMP) für Shops relevant?",
    "options": {
      "A": "Sie sichert die Daten der Bestellungen",
      "B": "Sie dokumentiert Einwilligungen",
      "C": "Sie verwaltet Tracking-Codes zentral",
      "D": "Sie beschleunigt die Seitenauslieferung"
    },
    "answer": "B",
    "explanation": "Eine CMP steuert, welche Dienste erst nach Einwilligung laden, und protokolliert die Entscheidung. Das stützt die Einhaltung von DSGVO und TDDDG.",
    "id": 320
  },
  {
    "domain": "technische_systeme",
    "question": "Ein Shop hat Preise und Bestände in drei Tabellen, die einander widersprechen. Welches Prinzip wird verletzt?",
    "options": {
      "A": "Das Prinzip der Datensparsamkeit",
      "B": "Zentrale Datenhaltung als Wahrheitsquelle",
      "C": "Das Prinzip der Lastverteilung im Netz",
      "D": "Das Prinzip der Trennung von Test- und Livesystem"
    },
    "answer": "B",
    "explanation": "Widersprüchliche Datenquellen führen zu Fehlern. Ein Single Source of Truth sorgt dafür, dass alle Systeme dieselben Werte nutzen.",
    "id": 321
  },
  {
    "domain": "technische_systeme",
    "question": "Was ist der Hauptunterschied zwischen Cloud-Hosting und einem eigenen Rechenzentrum?",
    "options": {
      "A": "Cloud-Hosting benötigt eigene Serverräume",
      "B": "Infrastruktur wird flexibel gemietet",
      "C": "Die Rechenleistung wird selbst betrieben",
      "D": "Die Daten bleiben im Haus des Betreibers"
    },
    "answer": "B",
    "explanation": "Cloud-Dienste mieten Rechenleistung nach Bedarf, ein eigenes Rechenzentrum erfordert Investition und Betrieb. Beide haben Vor- und Nachteile.",
    "id": 322
  },
  {
    "domain": "technische_systeme",
    "question": "Was gehört zu den typischen Funktionen eines Content-Management-Systems (CMS) im Shop?",
    "options": {
      "A": "Pflege von Inhalten ohne Programmierung",
      "B": "Verwaltung von Lagerbeständen und Aufträgen",
      "C": "Abwicklung von Zahlungen im Checkout",
      "D": "Auswertung von Besucherdaten und Kampagnen"
    },
    "answer": "A",
    "explanation": "Ein CMS ermöglicht Redakteuren, Inhalte selbst zu pflegen. Es ergänzt die Shopfunktionen um Landingpages, Blog und Ratgeber.",
    "id": 323
  },
  {
    "domain": "technische_systeme",
    "question": "Ein Händler möchte Produktdaten aus dem ERP automatisch in den Shop übertragen. Welche Bezeichnung passt für den Vorgang?",
    "options": {
      "A": "Datenübertragung per Schnittstelle (ETL)",
      "B": "Manuelle Datenpflege im Shop-Backend",
      "C": "Datensicherung auf externen Speicher",
      "D": "Datenarchivierung nach Ablauf der Fristen"
    },
    "answer": "A",
    "explanation": "Automatisierte Übertragung nutzt Schnittstellen oder ETL-Prozesse (Extract, Transform, Load). Das reduziert Fehler gegenüber Handarbeit.",
    "id": 324
  },
  {
    "domain": "technische_systeme",
    "question": "Was bedeutet SEO-freundliche URL-Struktur?",
    "options": {
      "A": "Adressen mit Sitzungskennungen",
      "B": "Sprechende, kurze Adressen",
      "C": "Adressen mit vielen Parametern",
      "D": "Adressen aus Artikelnummern"
    },
    "answer": "B",
    "explanation": "Lesbare URLs helfen Nutzern und Suchmaschinen. Parameterlisten und zufällige IDs sind dagegen weniger geeignet.",
    "id": 325
  },
  {
    "domain": "technische_systeme",
    "question": "Welches Risiko birgt ein Shop ohne regelmäßige Sicherheitsupdates?",
    "options": {
      "A": "Angreifer nutzen bekannte Lücken aus",
      "B": "Zahlungsanbieter verlangen Mehrgebühren",
      "C": "Die Lieferzeiten verlängern sich spürbar",
      "D": "Die Suchmaschinen sperren die Seite sofort"
    },
    "answer": "A",
    "explanation": "Ungepatchte Systeme sind ein häufiger Angriffspunkt. Updates schließen bekannte Lücken und gehören zur Sorgfalt des Betreibers.",
    "id": 326
  },
  {
    "domain": "technische_systeme",
    "question": "Was ist ein Fulfillment-Dienstleister aus technischer Sicht?",
    "options": {
      "A": "Ein Tool für Produktdaten und Bilder",
      "B": "Ein Dienst für Zahlungen und Inkasso",
      "C": "Eine Software zur Preisüberwachung",
      "D": "Ein Partner mit angebundenem Lagersystem"
    },
    "answer": "D",
    "explanation": "Fulfillment-Partner übernehmen Lagerung und Versand. Dafür werden Aufträge, Bestände und Trackingdaten über Schnittstellen abgeglichen.",
    "id": 327
  },
  {
    "domain": "technische_systeme",
    "question": "Eine Suchfunktion im Shop liefert bei Tippfehlern keine Treffer. Welche Verbesserung ist sinnvoll?",
    "options": {
      "A": "Eine Filterfunktion nach Marken",
      "B": "Eine Sortierung nach Preis",
      "C": "Eine Suchhistorie für Kunden",
      "D": "Eine fehlertolerante Suche"
    },
    "answer": "D",
    "explanation": "Fehlertolerante Suche erkennt Schreibvarianten und erhöht die Trefferquote. Das verbessert die Nutzererfahrung und die Conversion.",
    "id": 328
  },
  {
    "domain": "technische_systeme",
    "question": "Was versteht man unter einem Proof of Concept (PoC) bei der Systemauswahl?",
    "options": {
      "A": "Ein Lastenheft des Auftraggebers",
      "B": "Ein Vertrag über die Wartung",
      "C": "Ein Testlauf zur Machbarkeit",
      "D": "Eine Abnahme des fertigen Systems"
    },
    "answer": "C",
    "explanation": "Ein PoC prüft früh, ob eine Lösung die Anforderungen erfüllt. Das reduziert das Risiko teurer Fehlentscheidungen.",
    "id": 329
  },
  {
    "domain": "technische_systeme",
    "question": "Welche Aufgabe erfüllt ein Reverse Proxy oder Load Balancer?",
    "options": {
      "A": "Er speichert Seiten zwischen",
      "B": "Er verschlüsselt Datenbanken",
      "C": "Er verteilt Anfragen auf Server",
      "D": "Er prüft Zahlungen auf Betrug"
    },
    "answer": "C",
    "explanation": "Ein Load Balancer verteilt Last auf mehrere Server und erhöht Ausfallsicherheit und Geschwindigkeit.",
    "id": 330
  },
  {
    "domain": "technische_systeme",
    "question": "Ein Händler vergleicht drei Shopsysteme nach Kosten, Funktionsumfang und Support. Welches Verfahren ist geeignet?",
    "options": {
      "A": "Eine Break-even-Analyse",
      "B": "Eine Nutzwertanalyse",
      "C": "Eine ABC-Analyse",
      "D": "Eine SWOT-Analyse"
    },
    "answer": "B",
    "explanation": "Die Nutzwertanalyse gewichtet Kriterien und bewertet jede Alternative. So wird die Entscheidung nachvollziehbar.",
    "id": 331
  },
  {
    "domain": "technische_systeme",
    "question": "Wie wirkt sich der Einsatz eines Caching-Verfahrens auf die Performance aus?",
    "options": {
      "A": "Die Inhalte werden bei einem Aufruf neu berechnet",
      "B": "Inhalte werden verschlüsselt übertragen",
      "C": "Häufige Inhalte werden zwischengespeichert",
      "D": "Anfragen werden auf mehrere Server verteilt"
    },
    "answer": "C",
    "explanation": "Caching hält Ergebnisse vor und spart Rechenzeit. Das beschleunigt Seitenaufrufe, besonders bei hohem Traffic.",
    "id": 332
  },
  {
    "domain": "technische_systeme",
    "question": "Was bedeutet Barrierefreiheit bei Onlineshops nach dem Barrierefreiheitsstärkungsgesetz (BFSG)?",
    "options": {
      "A": "Der Shop muss in mehreren Sprachen bedienbar sein",
      "B": "Der Shop muss mobil schneller laden als Konkurrenten",
      "C": "Auch Menschen mit Einschränkungen können ihn nutzen",
      "D": "Der Shop muss eine Telefonhotline anbieten"
    },
    "answer": "C",
    "explanation": "Das BFSG verlangt für bestimmte Verbraucherangebote zugängliche Gestaltung, etwa Tastaturbedienung, Kontraste und Alternativtexte. Es gilt seit dem 28. Juni 2025.",
    "id": 333
  },
  {
    "domain": "technische_systeme",
    "question": "Welche Information gehört zu einem technischen Lastenheft für ein neues Shopsystem?",
    "options": {
      "A": "Die Testprotokolle der Abnahme",
      "B": "Die Preisliste des Auftragnehmers",
      "C": "Die technische Lösung des Auftragnehmers",
      "D": "Die Anforderungen des Auftraggebers"
    },
    "answer": "D",
    "explanation": "Das Lastenheft beschreibt, was das System leisten soll. Der Anbieter antwortet mit einem Pflichtenheft, das die Umsetzung beschreibt.",
    "id": 334
  },
  {
    "domain": "technische_systeme",
    "question": "Was ist ein Datenbank-Index und welchen Nutzen hat er?",
    "options": {
      "A": "Ein Verzeichnis, das Datenbanken sichert",
      "B": "Eine Struktur, die Abfragen beschleunigt",
      "C": "Eine Regel, die Datensätze verschlüsselt",
      "D": "Eine Tabelle, die Produktbilder speichert"
    },
    "answer": "B",
    "explanation": "Ein Index ermöglicht schnelleres Auffinden von Datensätzen. Er verbessert Leseperformance, verlangsamt aber teils das Schreiben.",
    "id": 335
  },
  {
    "domain": "technische_systeme",
    "question": "Was bedeutet Vendor-Lock-in bei einem SaaS-Shop?",
    "options": {
      "A": "Der Anbieter sperrt Kunden aus",
      "B": "Starke Abhängigkeit vom Anbieter",
      "C": "Fehlende Sicherheitsupdates",
      "D": "Hohe Kosten bei der Erstinstallation"
    },
    "answer": "B",
    "explanation": "Lock-in entsteht, wenn Daten und Funktionen schwer exportierbar sind. Exportmöglichkeiten und offene Standards mindern das Risiko.",
    "id": 336
  },
  {
    "domain": "technische_systeme",
    "question": "Welche Auswirkung hat ein fehlendes Responsive Design auf den Mobile-Traffic?",
    "options": {
      "A": "Die Kaufabbrüche sinken",
      "B": "Die Ladezeit verkürzt sich",
      "C": "Nutzer brechen häufiger ab",
      "D": "Die Konversionsrate steigt"
    },
    "answer": "C",
    "explanation": "Schlechte mobile Darstellung erhöht die Absprungrate und senkt die Conversion. Mobile Nutzung macht einen großen Teil des Traffics aus.",
    "id": 337
  },
  {
    "domain": "technische_systeme",
    "question": "Welche Rolle spielt ein Zertifikat für die Domain eines Shops?",
    "options": {
      "A": "Es bestätigt die Identität des Servers",
      "B": "Es verschlüsselt die Datenbank des Shops",
      "C": "Es prüft die Bonität der Käufer",
      "D": "Es dokumentiert die Einwilligung der Nutzer"
    },
    "answer": "A",
    "explanation": "TLS-Zertifikate beglaubigen die Domain und aktivieren https. Browser warnen sonst vor unsicheren Seiten.",
    "id": 338
  },
  {
    "domain": "technische_systeme",
    "question": "Ein Händler möchte wissen, ob eine API-Anfrage erfolgreich war. Welcher HTTP-Statuscode steht für eine erfolgreiche Antwort?",
    "options": {
      "A": "404, der besagt, dass die Ressource erfolgreich geladen wurde",
      "B": "500, der eine erfolgreiche Serverantwort anzeigt",
      "C": "301, der einen erfolgreichen Zahlungseingang meldet",
      "D": "200, die Anfrage wurde erfolgreich verarbeitet"
    },
    "answer": "D",
    "explanation": "Statuscode 200 steht für Erfolg. 404 bedeutet, dass die Ressource nicht gefunden wurde, 500 steht für einen Serverfehler und 301 für eine dauerhafte Weiterleitung.",
    "id": 339
  },
  {
    "domain": "technische_systeme",
    "question": "Welche Maßnahme schützt Zahlungsdaten im Shop besonders, wenn der Händler selbst keine Kartendaten speichern will?",
    "options": {
      "A": "Eine eigene Datenbank im Shop-Backend",
      "B": "Ein Passwort für den Zugriff auf Kartendaten",
      "C": "Ein zertifizierter Zahlungsdienstleister",
      "D": "Eine Speicherung der Kartennummer im Kundenkonto"
    },
    "answer": "C",
    "explanation": "Bei Tokenisierung ersetzt ein Token die Kartendaten, sodass sie nicht im Shop liegen. Das reduziert Aufwand und Risiko im Rahmen von PCI DSS.",
    "id": 340
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Onlinehändler senkt für 14 Tage den Preis eines Artikels um 15 Prozent. Welchem Instrument des Marketing-Mix ist diese Maßnahme zuzuordnen?",
    "options": {
      "A": "Der Preis- und Konditionenpolitik",
      "B": "Der Distributions- und Vertriebspolitik",
      "C": "Der Kommunikations- und Werbepolitik",
      "D": "Der Produkt- und Sortimentspolitik"
    },
    "answer": "A",
    "explanation": "Preisnachlässe und Konditionen sind das klassische Feld der Preispolitik. Die Produktpolitik betrifft Gestaltung und Sortiment, die Distributionspolitik den Weg zum Kunden und die Kommunikationspolitik Botschaften und Werbung.",
    "id": 341
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Shop gibt 1.200 Euro für Suchmaschinenanzeigen aus und erhält dafür 800 Klicks. Wie hoch ist der durchschnittliche Preis pro Klick (CPC)?",
    "options": {
      "A": "0,15 Euro",
      "B": "1,50 Euro",
      "C": "0,67 Euro",
      "D": "15,00 Euro"
    },
    "answer": "B",
    "explanation": "Der CPC ergibt sich aus Kosten geteilt durch Klicks: 1.200 durch 800 sind 1,50 Euro. Der Wert 0,67 entsteht, wenn man die Rechnung umdreht, und die übrigen Werte sind Kommafehler.",
    "id": 342
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Eine Anzeige wurde 45.000-mal ausgespielt und 1.350-mal angeklickt. Wie hoch ist die Klickrate (CTR)?",
    "options": {
      "A": "33,3 Prozent",
      "B": "30,0 Prozent",
      "C": "0,3 Prozent",
      "D": "3,0 Prozent"
    },
    "answer": "D",
    "explanation": "Die CTR ist Klicks geteilt durch Impressionen: 1.350 durch 45.000 ergibt 0,03, also 3,0 Prozent. Die anderen Werte entstehen durch falsche Kommasetzung oder durch eine verkehrte Division.",
    "id": 343
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Durch Anzeigen im Wert von 3.000 Euro wurde ein Umsatz von 18.000 Euro erzielt. Welchen ROAS hat die Kampagne?",
    "options": {
      "A": "15,0 (also 1.500 Prozent)",
      "B": "6,0 (also 600 Prozent)",
      "C": "0,17 (also 17 Prozent)",
      "D": "5,0 (also 500 Prozent)"
    },
    "answer": "B",
    "explanation": "ROAS ist der Werbeumsatz geteilt durch die Werbekosten: 18.000 durch 3.000 sind 6. Der Wert 0,17 kehrt den Bruch um, und 5,0 ergäbe sich, wenn man den Mehrertrag nach Abzug der Werbekosten statt des Umsatzes ansetzt.",
    "id": 344
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Für 2.400 Euro Werbekosten gingen 96 Bestellungen ein. Wie hoch sind die Kosten pro Bestellung (CPO)?",
    "options": {
      "A": "230,40 Euro",
      "B": "2,50 Euro",
      "C": "40 Euro",
      "D": "25 Euro"
    },
    "answer": "D",
    "explanation": "Der CPO ist Werbekosten geteilt durch Bestellungen: 2.400 durch 96 sind 25 Euro. Die übrigen Werte entstehen durch Rechen- oder Kommafehler.",
    "id": 345
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Unternehmen verschickt Werbe-E-Mails an Personen, die zwar Bestellkunden sind, aber nie in Werbung eingewilligt haben. Wann ist das nach dem UWG ohne Einwilligung ausnahmsweise zulässig?",
    "options": {
      "A": "Wenn der Kunde die Mail nicht innerhalb von 24 Stunden nach Erhalt abbestellt oder zurückweist",
      "B": "Wenn der Kunde in den letzten fünf Jahren mindestens einmal bestellt hat und die Adresse bekannt ist",
      "C": "Bei Werbung für eigene ähnliche Waren, wenn Widerspruch jederzeit leicht möglich ist und darauf hingewiesen wurde",
      "D": "Wenn die Absenderadresse im Impressum steht und die Mail am Ende eine Abmeldemöglichkeit enthält, auch ohne Verkauf"
    },
    "answer": "C",
    "explanation": "Die Bestandskundenausnahme im UWG verlangt unter anderem: Adresse im Zusammenhang mit einem Verkauf erhalten, Werbung nur für eigene ähnliche Produkte, kein Widerspruch und klarer Hinweis auf die Widerspruchsmöglichkeit. Ein bloßes Impressum oder eine feste Frist genügt nicht.",
    "id": 346
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welches Verfahren gilt als rechtssicherer Nachweis einer Newsletter-Einwilligung?",
    "options": {
      "A": "Eine einmalige Anmeldung ohne weitere Bestätigung der Adresse",
      "B": "Double-Opt-in mit Bestätigungslink und protokollierter Anmeldung",
      "C": "Ein Hinweis in den AGB, dass Werbung zugesendet wird",
      "D": "Ein vorangekreuztes Kästchen beim Bestellabschluss im Shop"
    },
    "answer": "B",
    "explanation": "Beim Double-Opt-in bestätigt der Nutzer seine Adresse über einen Link, und die Anmeldung wird protokolliert. Vorangekreuzte Kästchen und Hinweise in den AGB sind keine wirksame Einwilligung.",
    "id": 347
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Influencer bewirbt gegen Bezahlung ein Produkt des Shops in einem Beitrag. Was muss er nach deutschem Wettbewerbsrecht tun?",
    "options": {
      "A": "Den Beitrag deutlich als Werbung oder Anzeige kennzeichnen",
      "B": "Den Hinweis im Profil-Impressum und in der Biografie platzieren",
      "C": "Nichts, solange er das Produkt selbst gekauft hat",
      "D": "Die Kennzeichnung bei Beiträgen mit mehr als 100.000 Followern setzen"
    },
    "answer": "A",
    "explanation": "Kommerzielle Zwecke müssen erkennbar sein, sonst droht Schleichwerbung nach dem UWG. Die Kennzeichnung gehört in den Beitrag selbst und hängt nicht von der Followerzahl ab.",
    "id": 348
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Aussage zu SEO und SEA trifft zu?",
    "options": {
      "A": "SEO sind bezahlte Anzeigen auf Marktplätzen, SEA verbessert die Ladezeit und die technische Struktur der Seite",
      "B": "SEA verbessert unbezahlt die Platzierung in den Suchergebnissen, SEO wird pro Klick abgerechnet",
      "C": "SEA sind bezahlte Anzeigen, SEO verbessert die unbezahlte Platzierung in den Suchergebnissen",
      "D": "SEO und SEA sind zwei Begriffe für dieselbe bezahlte Werbeform in Suchmaschinen"
    },
    "answer": "C",
    "explanation": "SEA steht für Suchmaschinenwerbung mit bezahlten Anzeigen, SEO für Suchmaschinenoptimierung der organischen Treffer. Die anderen Aussagen vertauschen oder vermischen die Begriffe.",
    "id": 349
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Kennzahl beschreibt, wie viel Euro die Neukundengewinnung im Durchschnitt pro neuem Kunden kostet?",
    "options": {
      "A": "Return on Advertising Spend (ROAS)",
      "B": "Customer Lifetime Value (CLV)",
      "C": "Customer Acquisition Cost (CAC)",
      "D": "Average Order Value (AOV)"
    },
    "answer": "C",
    "explanation": "Die CAC setzt Marketing- und Vertriebskosten ins Verhältnis zu den gewonnenen Neukunden. Der CLV misst den Kundenwert über die Beziehung, der AOV den durchschnittlichen Warenkorb, der ROAS den Umsatz je Werbeeuro.",
    "id": 350
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Shop gibt 30.000 Euro für Marketing aus und gewinnt dadurch 400 Neukunden. Wie hoch ist die CAC?",
    "options": {
      "A": "75 Euro",
      "B": "13,33 Euro",
      "C": "120 Euro",
      "D": "750 Euro"
    },
    "answer": "A",
    "explanation": "CAC ist Marketingkosten geteilt durch Neukunden: 30.000 durch 400 sind 75 Euro. Der Wert 13,33 entsteht bei umgekehrter Division.",
    "id": 351
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Eine Kampagne kostet 8.000 Euro und erzeugt einen zusätzlichen Rohertrag von 12.000 Euro. Wie hoch ist der ROI?",
    "options": {
      "A": "66,7 Prozent",
      "B": "33,3 Prozent",
      "C": "150 Prozent",
      "D": "50 Prozent"
    },
    "answer": "D",
    "explanation": "ROI ist (Ertrag minus Kosten) geteilt durch Kosten: (12.000 minus 8.000) durch 8.000 sind 0,5, also 50 Prozent. Die 150 Prozent entstehen, wenn man das Verhältnis Ertrag zu Kosten ohne Abzug nimmt.",
    "id": 352
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Das Marketingbudget beträgt 4 Prozent vom geplanten Jahresumsatz von 2,5 Millionen Euro. Wie hoch ist es?",
    "options": {
      "A": "100.000 Euro",
      "B": "1.000.000 Euro",
      "C": "10.000 Euro",
      "D": "62.500 Euro"
    },
    "answer": "A",
    "explanation": "4 Prozent von 2.500.000 Euro sind 100.000 Euro. Die anderen Beträge sind Kommafehler oder stammen aus einem falschen Prozentsatz.",
    "id": 353
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Händler schaltet Anzeigen und verfolgt Besucher später auf anderen Webseiten mit passender Werbung. Wie heißt dieses Verfahren?",
    "options": {
      "A": "Suchmaschinenoptimierung",
      "B": "Retargeting",
      "C": "Affiliate-Marketing",
      "D": "Viral Marketing"
    },
    "answer": "B",
    "explanation": "Beim Retargeting werden Nutzer, die den Shop schon besucht haben, erneut angesprochen. Beim Affiliate-Marketing wird ein Partner erfolgsabhängig vergütet, SEO ist unbezahlt, und Viral Marketing lebt von Weiterverbreitung.",
    "id": 354
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Für das Retargeting über Cookies ist in Deutschland vor dem Setzen des Cookies in der Regel erforderlich:",
    "options": {
      "A": "Die Zustimmung des Zahlungsdienstleisters des Shops",
      "B": "Eine Meldung an die zuständige Handelskammer vor Ort",
      "C": "Ein Hinweis in der Fußzeile mit Link zur Datenschutzerklärung",
      "D": "Eine Einwilligung des Nutzers über ein Einwilligungsbanner"
    },
    "answer": "D",
    "explanation": "Nicht notwendige Cookies und Tracking benötigen nach dem Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz und der DSGVO eine vorherige Einwilligung. Ein bloßer Hinweis oder eine Meldung an Dritte ersetzt sie nicht.",
    "id": 355
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welcher Aufbau beschreibt das AIDA-Modell?",
    "options": {
      "A": "Awareness, Intention, Demand, Acquisition",
      "B": "Attention, Information, Decision, Assessment",
      "C": "Attention, Interest, Desire, Action",
      "D": "Analysis, Interest, Decision, Agreement"
    },
    "answer": "C",
    "explanation": "AIDA steht für Aufmerksamkeit, Interesse, Verlangen und Handlung. Die anderen Reihen klingen ähnlich, sind aber keine Bestandteile des Modells.",
    "id": 356
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Shop führt eine Marke neu ein und setzt zunächst einen sehr niedrigen Einführungspreis, um schnell Marktanteile zu gewinnen. Welche Preisstrategie liegt vor?",
    "options": {
      "A": "Premiumstrategie",
      "B": "Hochpreisstrategie mit Prestigewirkung",
      "C": "Skimmingstrategie",
      "D": "Penetrationsstrategie"
    },
    "answer": "D",
    "explanation": "Niedrige Einstiegspreise für schnelle Marktdurchdringung sind die Penetrationsstrategie. Beim Skimming beginnt man mit hohem Preis und senkt ihn später, die beiden anderen Begriffe meinen dauerhaft hohe Preise.",
    "id": 357
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Anbieter für Hightech-Kopfhörer startet bewusst mit einem hohen Preis und senkt ihn später schrittweise. Welche Strategie ist das?",
    "options": {
      "A": "Penetrationsstrategie",
      "B": "Promotionsstrategie",
      "C": "Skimmingstrategie",
      "D": "Preisbündelung"
    },
    "answer": "C",
    "explanation": "Beim Skimming wird zunächst die Zahlungsbereitschaft früher Käufer abgeschöpft. Penetration geht umgekehrt vor, und Bündelung fasst mehrere Produkte zu einem Preis zusammen.",
    "id": 358
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welches Kriterium eignet sich NICHT zur verhaltensbezogenen Segmentierung von Zielgruppen im Onlinehandel?",
    "options": {
      "A": "Die Warenkorbhöhe",
      "B": "Der Wohnort der Kunden",
      "C": "Die Reaktion auf Gutscheine",
      "D": "Die Kaufhäufigkeit"
    },
    "answer": "B",
    "explanation": "Der Wohnort ist ein geografisches Merkmal. Kaufhäufigkeit, Warenkorbhöhe und Gutscheinreaktion beschreiben das Verhalten der Kunden.",
    "id": 359
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welcher Begriff beschreibt die Abgrenzung des eigenen Angebots von dem der Wettbewerber, etwa durch eine einzigartige Eigenschaft?",
    "options": {
      "A": "Customer Relationship Management (CRM)",
      "B": "Unique Selling Proposition (USP)",
      "C": "Key Performance Indicator (KPI)",
      "D": "Search Engine Advertising (SEA)"
    },
    "answer": "B",
    "explanation": "Der USP ist das Alleinstellungsmerkmal. Ein KPI ist eine Kennzahl, SEA bezahlte Suchanzeigen und CRM die Pflege der Kundenbeziehungen.",
    "id": 360
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Shop betreibt einen Blog mit Ratgebern, um organische Besucher zu gewinnen und Vertrauen aufzubauen. Welche Form des Marketings ist das vor allem?",
    "options": {
      "A": "Preisbündelung",
      "B": "Direktmarketing per Katalog",
      "C": "Außendienstvertrieb",
      "D": "Content-Marketing"
    },
    "answer": "D",
    "explanation": "Informative Inhalte, die Zielgruppen anziehen, sind Content-Marketing. Katalog, Bündelung und Außendienst setzen anders an.",
    "id": 361
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Mediengruppe gehört zu den Owned Media eines Onlinehändlers?",
    "options": {
      "A": "Berichte von Zeitungen über den Shop",
      "B": "Bewertungen auf einem Vergleichsportal",
      "C": "Bezahlte Banner auf Fremdseiten",
      "D": "Eigener Shop, Newsletter und Blog"
    },
    "answer": "D",
    "explanation": "Owned Media sind selbst betriebene Kanäle. Banner auf fremden Seiten sind Paid Media, Presseberichte und Fremdbewertungen Earned Media.",
    "id": 362
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welches Medium zählt zu den Paid Media?",
    "options": {
      "A": "Kommentar eines zufriedenen Kunden in einem öffentlichen Forum",
      "B": "Anzeige bei einem Suchmaschinenbetreiber",
      "C": "Newsletter an Abonnenten",
      "D": "Eigener Instagram-Auftritt des Shops"
    },
    "answer": "B",
    "explanation": "Bezahlte Reichweite wie Suchmaschinenanzeigen ist Paid Media. Kundenkommentare sind Earned, eigene Kanäle sind Owned Media.",
    "id": 363
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Kunde recherchiert Preise, liest Bewertungen und legt Produkte auf die Merkliste. In welcher Phase der Customer Journey befindet er sich am ehesten?",
    "options": {
      "A": "In der Phase der Kundenbindung und Wiederholungskäufe (Retention)",
      "B": "In der Phase der Weiterempfehlung (Advocacy)",
      "C": "In der Phase der Retoure",
      "D": "In der Phase der Information und Bewertung (Consideration)"
    },
    "answer": "D",
    "explanation": "Vergleichen und Bewerten gehört zur Überlegungsphase vor dem Kauf. Bindung und Empfehlung folgen erst nach dem Kauf.",
    "id": 364
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Warum wird bei E-Mail-Kampagnen die Öffnungsrate meist auf die zugestellten Mails bezogen und nicht auf die versendeten?",
    "options": {
      "A": "Weil versendete Mails nach Vorgaben der Aufsichtsbehörde nicht gezählt werden dürfen",
      "B": "Weil die DSGVO die Zählung versendeter Mails in Kampagnen untersagt und Zustellungen vorschreibt",
      "C": "Weil zugestellte Mails vom Empfänger regelmäßig geöffnet werden und deshalb den Maßstab bilden",
      "D": "Weil nicht zugestellte Mails nie hätten geöffnet werden können und die Kennzahl sonst verzerrt wäre"
    },
    "answer": "D",
    "explanation": "Hard Bounces und ähnliche Ausfälle verfälschen sonst die Quote. Gezählt werden dürfen versendete Mails, und nicht jede zugestellte Mail wird geöffnet.",
    "id": 365
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Es wurden 8.000 Mails versendet, 7.600 kamen an, 1.520 wurden geöffnet. Wie hoch ist die Öffnungsrate bezogen auf die zugestellten Mails?",
    "options": {
      "A": "20 Prozent",
      "B": "19 Prozent bei gleichem Wert",
      "C": "5 Prozent",
      "D": "80 Prozent"
    },
    "answer": "A",
    "explanation": "1.520 durch 7.600 sind 0,2, also 20 Prozent. Bezogen auf die versendeten Mails wären es 19 Prozent.",
    "id": 366
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Von 50.000 Sitzungen führen 2 Prozent zu einer Bestellung. Wie viele Bestellungen sind das?",
    "options": {
      "A": "250 Bestellungen",
      "B": "100 Bestellungen",
      "C": "10.000 Bestellungen",
      "D": "1.000 Bestellungen"
    },
    "answer": "D",
    "explanation": "2 Prozent von 50.000 sind 1.000. Die anderen Zahlen beruhen auf Kommaverschiebungen.",
    "id": 367
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Was ist das Ziel eines A/B-Tests im Onlinemarketing?",
    "options": {
      "A": "Die Server-Last gleichmäßig auf mehrere Rechner zu verteilen und Ausfälle abzufedern",
      "B": "Die Nutzer über längere Zeit derselben Variante auszusetzen und zu beobachten",
      "C": "Zwei Varianten gleichzeitig gegeneinander zu testen und die wirksamere zu ermitteln",
      "D": "Zwei Shops zu einer gemeinsamen Plattform mit einheitlichem Warenkorb zusammenzuführen"
    },
    "answer": "C",
    "explanation": "Beim A/B-Test sieht ein Teil der Besucher Variante A, ein anderer Variante B, und eine Kennzahl entscheidet. Lastverteilung oder Fusion haben damit nichts zu tun.",
    "id": 368
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Aussage zu Longtail-Keywords ist richtig?",
    "options": {
      "A": "Sie sind längere, spezifischere Suchphrasen mit meist geringerem Wettbewerb und höherer Kaufabsicht",
      "B": "Sie werden von Suchmaschinen nicht beachtet, weil sie zu selten gesucht werden und kaum Traffic bringen",
      "C": "Sie dürfen in bezahlten Anzeigen verwendet werden, im Shop-Text und in Titeln dagegen nicht",
      "D": "Sie sind kurze Suchbegriffe mit hohem Suchvolumen und intensivem Wettbewerb um Platzierungen"
    },
    "answer": "A",
    "explanation": "Phrasen wie 'wasserdichte Wanderschuhe Damen Größe 40' sind spezifisch, haben weniger Konkurrenz und konvertieren häufig besser. Kurze Begriffe heißen Short-Head-Keywords.",
    "id": 369
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Was beschreibt der Qualitätsfaktor bei Suchmaschinenanzeigen?",
    "options": {
      "A": "Die Höhe des Tagesbudgets der Kampagne, das über die Position der Anzeige entscheidet",
      "B": "Die Gesamtzahl der Bestellungen im Vorjahr, die den Klickpreis der Anzeige bestimmt und begrenzt",
      "C": "Die Anzahl der Mitarbeiter im Kundenservice und in der Buchhaltung des Shops insgesamt",
      "D": "Die Einschätzung von Relevanz der Anzeige, Keyword und Zielseite, die Position und Klickpreis beeinflusst"
    },
    "answer": "D",
    "explanation": "Ein höherer Qualitätsfaktor kann bei gleichem Gebot zu besserer Position oder geringerem Preis führen. Mitarbeiterzahl oder Vorjahresbestellungen gehen nicht ein.",
    "id": 370
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Maßnahme gehört zur Onpage-Optimierung?",
    "options": {
      "A": "Eindeutige Titel-Tags und Beschreibungen für jede Produktseite",
      "B": "Der Aufbau von Verlinkungen auf fremden Webseiten und Portalen",
      "C": "Der Kauf bezahlter Anzeigenplätze bei Suchmaschinen",
      "D": "Das Versenden von Newslettern an die Bestandskundschaft"
    },
    "answer": "A",
    "explanation": "Onpage meint Maßnahmen auf der eigenen Seite, etwa Titel, Überschriften, Texte und Ladezeit. Backlinks sind Offpage, Anzeigen SEA, Newsletter E-Mail-Marketing.",
    "id": 371
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Aussage zu Backlinks trifft zu?",
    "options": {
      "A": "Je mehr Links von beliebigen Linkfarmen, desto besser, ganz gleich welche Qualität sie haben",
      "B": "Verlinkungen von thematisch passenden, vertrauenswürdigen Seiten können die Sichtbarkeit verbessern",
      "C": "Backlinks sind Verlinkungen, die innerhalb der eigenen Seite zwischen Unterseiten gesetzt werden",
      "D": "Backlinks beeinflussen die Platzierung in der Suche nicht und werden von Suchmaschinen ignoriert"
    },
    "answer": "B",
    "explanation": "Qualität und Themenbezug zählen mehr als die bloße Menge. Gekaufte Masse aus Linkfarmen kann sogar zu Abstrafungen führen.",
    "id": 372
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welches Attributionsmodell weist den gesamten Erfolg dem allerletzten Kontakt vor dem Kauf zu?",
    "options": {
      "A": "First-Click-Modell",
      "B": "Last-Click-Modell",
      "C": "Zeitverlaufsmodell",
      "D": "Lineares Modell"
    },
    "answer": "B",
    "explanation": "Beim Last-Click-Modell erhält der letzte Kontakt 100 Prozent des Wertes. First-Click vergibt alles an den ersten, die anderen verteilen auf mehrere Kontakte.",
    "id": 373
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Käufer hatte vor dem Kauf drei Kontakte: Social-Anzeige, Newsletter, Suchanzeige. Welches Modell verteilt den Wert zu je einem Drittel?",
    "options": {
      "A": "First-Click-Modell",
      "B": "Positionsbasiertes Modell mit 40-20-40",
      "C": "Last-Click-Modell",
      "D": "Lineares Attributionsmodell"
    },
    "answer": "D",
    "explanation": "Das lineare Modell teilt den Wert gleichmäßig auf alle Kontakte. Last- und First-Click vergeben alles an einen Kontakt.",
    "id": 374
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Kennzahl misst die Bereitschaft von Kunden, das Unternehmen weiterzuempfehlen?",
    "options": {
      "A": "Warenkorbwert",
      "B": "Bounce Rate der Startseite im Monat",
      "C": "Net Promoter Score (NPS)",
      "D": "Lagerumschlag"
    },
    "answer": "C",
    "explanation": "Der NPS fragt auf einer Skala nach der Weiterempfehlung. Warenkorbwert, Umschlag und Absprungrate messen andere Aspekte.",
    "id": 375
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Nutzer zählen beim NPS als Promotoren?",
    "options": {
      "A": "Diejenigen, die 9 oder 10 Punkte vergeben",
      "B": "Diejenigen, die genau 10 Punkte vergeben",
      "C": "Diejenigen, die 0 bis 6 Punkte vergeben",
      "D": "Diejenigen, die 7 oder 8 Punkte vergeben, also Passive"
    },
    "answer": "A",
    "explanation": "Promotoren geben 9 oder 10, Passive 7 oder 8, Kritiker 0 bis 6. Der NPS ist Promotoren-Anteil minus Kritiker-Anteil.",
    "id": 376
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Shop rechnet: 60 Prozent Promotoren, 25 Prozent Passive, 15 Prozent Kritiker. Wie hoch ist der NPS?",
    "options": {
      "A": "85",
      "B": "75",
      "C": "60",
      "D": "45"
    },
    "answer": "D",
    "explanation": "NPS gleich Promotoren minus Kritiker: 60 minus 15 sind 45. Die Passiven gehen nicht in die Rechnung ein.",
    "id": 377
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Was versteht man unter Cross-Selling?",
    "options": {
      "A": "Den Verkauf einer höherwertigen oder größeren Variante desselben Produkts im Warenkorb",
      "B": "Den Verkauf ergänzender Produkte zu einem bereits gewählten Artikel",
      "C": "Den Verkauf über mehrere Länder hinweg",
      "D": "Den Verkauf von Restposten zum Selbstkostenpreis"
    },
    "answer": "B",
    "explanation": "Cross-Selling ergänzt den Kauf, etwa Hülle zum Smartphone. Die höherwertige Variante wäre Up-Selling.",
    "id": 378
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Der Shop empfiehlt beim Kauf einer Kamera das Modell mit besserem Sensor und höherem Preis. Welche Technik ist das?",
    "options": {
      "A": "Bundling",
      "B": "Cross-Selling",
      "C": "Drop-Shipping",
      "D": "Up-Selling"
    },
    "answer": "D",
    "explanation": "Beim Up-Selling wird eine höherwertige Alternative zum gewählten Artikel angeboten. Cross-Selling bietet Zubehör, Bundling zusammengestellte Pakete.",
    "id": 379
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Aussage zu Push- und Pull-Kommunikation stimmt?",
    "options": {
      "A": "Push drängt Botschaften aktiv zum Kunden, Pull zieht Interessierte über Inhalte oder Suche an",
      "B": "Push bedeutet, dass der Kunde selbst aktiv das Angebot sucht, Pull dass der Händler Botschaften sendet",
      "C": "Pull meint klassische Werbung über Plakate und Anzeigen im Außenbereich der Stadt",
      "D": "Push und Pull bezeichnen dieselbe Maßnahme und unterscheiden sich lediglich im Namen"
    },
    "answer": "A",
    "explanation": "Newsletter oder Display-Werbung sind Push, Suchmaschinen und Ratgeberinhalte eher Pull. Die anderen Aussagen kehren die Bedeutung um.",
    "id": 380
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Anforderung gilt für SMART formulierte Marketingziele?",
    "options": {
      "A": "Sie sind spezifisch und messbar, aber unabhängig von Fristen formuliert",
      "B": "Sie sind schnell, modern, attraktiv, regional und teuer gestaltet",
      "C": "Sie sind spezifisch, messbar, akzeptiert, realistisch und terminiert",
      "D": "Sie sind allgemein gehalten, sodass viele Maßnahmen dazu passen"
    },
    "answer": "C",
    "explanation": "SMART steht für spezifisch, messbar, akzeptiert, realistisch und terminiert. Ein Ziel ohne Frist oder Messgröße ist nicht SMART.",
    "id": 381
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welches der folgenden ist ein SMART formuliertes Ziel?",
    "options": {
      "A": "Wir möchten bei der Zielgruppe künftig bekannter werden als unsere Mitbewerber heute",
      "B": "Die Newsletter-Abonnentenzahl steigt bis zum 30.06. von 8.000 auf 10.000",
      "C": "Der Newsletter soll besser und attraktiver für Leser werden",
      "D": "Wir wollen im kommenden Jahr mehr Abonnenten gewinnen als zuvor"
    },
    "answer": "B",
    "explanation": "Nur das Ziel mit Abonnentenzahl, Ausgangswert, Zielwert und Frist ist SMART. Die anderen Formulierungen bleiben unkonkret.",
    "id": 382
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Was ist Ziel der Marktsegmentierung?",
    "options": {
      "A": "Einen Markt zu verlassen, weil die Nachfrage der Zielgruppe zu gering geworden ist",
      "B": "Den Preis je Kundengruppe zu variieren, ohne die Ansprache der Gruppen anzupassen",
      "C": "Den Gesamtmarkt in Gruppen mit ähnlichen Bedürfnissen zu unterteilen, um sie gezielt anzusprechen",
      "D": "Die Kundschaft mit derselben Botschaft und demselben Angebot im Gesamtmarkt zu erreichen"
    },
    "answer": "C",
    "explanation": "Segmentierung ermöglicht zielgruppengerechte Angebote und Kommunikation. Eine einheitliche Botschaft für alle ist undifferenziertes Marketing.",
    "id": 383
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welcher Begriff beschreibt, wie gut eine Marke von Zielgruppen gestützt und ungestützt erinnert wird?",
    "options": {
      "A": "Preiselastizität",
      "B": "Markenarchitektur",
      "C": "Markenbekanntheit",
      "D": "Markenloyalität"
    },
    "answer": "C",
    "explanation": "Die Markenbekanntheit wird gestützt (mit Vorgabe) und ungestützt (spontan) erhoben. Loyalität betrifft die Treue, Architektur den Aufbau von Marken, Preiselastizität die Nachfragereaktion.",
    "id": 384
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Shop reagiert auf einen Shitstorm in den sozialen Medien. Welche Maßnahme ist am sinnvollsten?",
    "options": {
      "A": "Zügig, sachlich und offen Stellung nehmen und Lösungen anbieten",
      "B": "Mit Gegenangriffen auf die Kritiker antworten und Beiträge bewerten",
      "C": "Abwarten, bis das Thema von selbst an Aufmerksamkeit verliert",
      "D": "Kritische Kommentare ohne Hinweis löschen und Seite sperren"
    },
    "answer": "A",
    "explanation": "Schnelle, ehrliche und sachliche Kommunikation begrenzt den Schaden. Löschen, Schweigen oder Angriffe verschärfen die Lage meist.",
    "id": 385
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Was gehört zu Kommunikationsregeln (Netiquette) für die Social-Media-Betreuung eines Shops?",
    "options": {
      "A": "Verwendung privater Konten der Mitarbeiter, um persönlich zu antworten",
      "B": "Einheitlicher Tonfall, definierte Antwortzeiten und klare Zuständigkeiten",
      "C": "Verzicht auf Reaktionen bei Beschwerden und Kritik der Kundschaft",
      "D": "Antworten nach Gutdünken der jeweiligen Person, ohne feste Zeiten"
    },
    "answer": "B",
    "explanation": "Regeln zu Ton, Reaktionszeit und Verantwortung sichern Qualität und Markenbild. Private Konten und Beliebigkeit sind riskant.",
    "id": 386
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Folge hat nach dem UWG eine Werbung, die als redaktioneller Beitrag getarnt ist?",
    "options": {
      "A": "Sie ist im Inland erlaubt und wird lediglich im Ausland als unzulässig angesehen",
      "B": "Sie kann als unlauter abgemahnt werden, weil der kommerzielle Zweck nicht erkennbar ist",
      "C": "Sie ist erlaubt, wenn der Inhalt wahr ist und der Beitrag gut geschrieben wurde",
      "D": "Sie ist bei Printwerbung verboten, im Internet und im Fernsehen dagegen zulässig"
    },
    "answer": "B",
    "explanation": "Der kommerzielle Zweck muss erkennbar sein, sonst liegt eine unlautere geschäftliche Handlung vor. Wahre Inhalte heilen das Fehlen der Kennzeichnung nicht.",
    "id": 387
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Marktplatz-Händler schaltet bezahlte Produktanzeigen auf der Plattform. Wie nennt man diesen Kanal?",
    "options": {
      "A": "Marketplace-Advertising (plattforminterne Werbung)",
      "B": "Messemarketing mit Ständen auf Fachmessen",
      "C": "Offline-Direktwerbung per Postwurfsendung",
      "D": "Public Relations im Rahmen der Pressearbeit"
    },
    "answer": "A",
    "explanation": "Anzeigen innerhalb eines Marktplatzes sind plattforminterne Werbung. Direktwerbung, PR und Messen sind andere Instrumente.",
    "id": 388
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Wozu dient ein Produktdatenfeed im Onlinemarketing?",
    "options": {
      "A": "Er ersetzt die Buchhaltung und die Steuererklärung des Shops im Jahresabschluss",
      "B": "Er überträgt strukturierte Produktdaten an Preisvergleiche, Marktplätze und Anzeigenplattformen",
      "C": "Er ersetzt den Kundenservice und beantwortet Anfragen der Kundschaft in Chats",
      "D": "Er sichert den Server vor Angriffen und schützt Produktdaten vor Datenverlust"
    },
    "answer": "B",
    "explanation": "Feeds enthalten Titel, Preis, Bild, Verfügbarkeit und Kategorie der Artikel. Buchhaltung, Sicherheit und Service sind andere Aufgaben.",
    "id": 389
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Wie lässt sich Omnichannel-Marketing am besten beschreiben?",
    "options": {
      "A": "Alle Kanäle werden verzahnt, sodass Kunden ein einheitliches Erlebnis haben",
      "B": "Online und stationär werden bewusst getrennt gehalten und separat gesteuert",
      "C": "Ein einzelner Kanal wird betrieben und mit voller Kraft bespielt",
      "D": "Die Kanäle arbeiten unabhängig voneinander mit eigenen Preisen und Daten"
    },
    "answer": "A",
    "explanation": "Omnichannel verknüpft Kanäle wie Shop, App, Filiale und Service. Multi-Channel kann dagegen unverbunden nebeneinander laufen.",
    "id": 390
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welcher Unterschied besteht zwischen Multi-Channel und Omnichannel?",
    "options": {
      "A": "Es besteht in der Praxis kein Unterschied, beide Begriffe sind synonym",
      "B": "Multi-Channel nutzt mehrere Kanäle nebeneinander, Omnichannel verknüpft sie durchgängig",
      "C": "Omnichannel nutzt einen einzigen Kanal, Multi-Channel dagegen mehrere getrennte Kanäle",
      "D": "Multi-Channel meint den stationären Handel, Omnichannel den reinen Onlinehandel mit eigener App"
    },
    "answer": "B",
    "explanation": "Beim Omnichannel greifen Daten, Bestände und Kundenansprache ineinander, bei Multi-Channel stehen sie oft getrennt.",
    "id": 391
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Kennzahl beschreibt den Anteil der Besucher, die nach nur einer Seite die Seite wieder verlassen?",
    "options": {
      "A": "Absprungrate (Bounce Rate)",
      "B": "Retourenquote je Bestellung",
      "C": "Lagerumschlag in Tagen",
      "D": "Konversionsrate im Shop"
    },
    "answer": "A",
    "explanation": "Die Absprungrate misst Einzelseitenbesuche ohne weitere Interaktion. Konversion zählt Abschlüsse, Retourenquote Rücksendungen.",
    "id": 392
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Eine Marketingabteilung will Kundenbeziehungen systematisch pflegen und Daten zu Kontakten bündeln. Welches Instrument ist dafür gedacht?",
    "options": {
      "A": "Ein ERP-System",
      "B": "Ein PIM-System",
      "C": "Ein CRM-System",
      "D": "Ein Shopsystem"
    },
    "answer": "C",
    "explanation": "CRM-Systeme bündeln Kundendaten, Kontakte und Kommunikation. CDN liefert Inhalte schnell aus, die anderen Begriffe passen nicht.",
    "id": 393
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Gutscheincode soll nur für Neukunden gelten. Welchen Hauptzweck verfolgt diese Maßnahme?",
    "options": {
      "A": "Steigerung der Wiederkaufrate",
      "B": "Neukundengewinnung",
      "C": "Senkung der Zahlungsausfälle",
      "D": "Abbau von Ladenhütern"
    },
    "answer": "B",
    "explanation": "Neukundenrabatte sollen den Erstkauf anregen. Retouren, Lagerkosten und Ladezeit werden dadurch nicht adressiert.",
    "id": 394
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Anforderung besteht bei der Werbeansprache Dritter durch Empfehlungs-E-Mails, die der Kunde im Shop anstößt?",
    "options": {
      "A": "Der Empfänger hat nicht eingewilligt, deshalb ist das Versenden im Namen des Shops problematisch",
      "B": "Es ist erlaubt, wenn der Absender ein Kunde mit Bestellung ist und seinen Namen angibt",
      "C": "Es ist erlaubt, wenn ein Gutschein beiliegt und die Mail als persönliche Empfehlung formuliert ist",
      "D": "Es ist erlaubt, wenn die Mail kürzer als 100 Wörter ist und keine Bilder enthält"
    },
    "answer": "A",
    "explanation": "Nach der Rechtsprechung kann solche Werbung als unzumutbare Belästigung gelten, wenn der Empfänger nie eingewilligt hat. Gutscheine oder Länge ändern das nicht.",
    "id": 395
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Eine Unternehmerin will den ROAS-Wert interpretieren. Was bedeutet ein ROAS von 4?",
    "options": {
      "A": "Je ausgegebenem Werbeeuro entstehen 4 Euro Umsatz",
      "B": "Je Klick werden im Schnitt 4 Euro Gewinn erzielt",
      "C": "Je Werbeeuro entstehen 4 Euro Gewinn",
      "D": "Der Werbeanteil am Umsatz beträgt 400 Prozent"
    },
    "answer": "A",
    "explanation": "ROAS bezieht sich auf Umsatz, nicht auf Gewinn. Ein ROAS von 4 entspricht einem Werbekostenanteil von 25 Prozent des Umsatzes.",
    "id": 396
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Bei einem ROAS von 5 liegt der Werbekostenanteil am Umsatz (ACoS) bei:",
    "options": {
      "A": "50 Prozent",
      "B": "500 Prozent",
      "C": "20 Prozent",
      "D": "5 Prozent"
    },
    "answer": "C",
    "explanation": "ACoS ist der Kehrwert des ROAS: 1 durch 5 sind 0,2, also 20 Prozent.",
    "id": 397
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Rolle hat die Corporate Identity (CI) im Marketing?",
    "options": {
      "A": "Sie sorgt für ein einheitliches Auftreten durch Verhalten, Kommunikation und Erscheinungsbild",
      "B": "Sie regelt das Verhältnis zu den Lieferanten und die Zahlungsbedingungen im Einkauf",
      "C": "Sie bezeichnet die Steuernummer des Unternehmens, unter der es beim Finanzamt geführt wird",
      "D": "Sie legt die Preise und Rabatte der Produkte im Sortiment des Unternehmens fest"
    },
    "answer": "A",
    "explanation": "CI umfasst Corporate Behaviour, Communication und Design. Sie ist keine Steuernummer und nicht auf Preise begrenzt.",
    "id": 398
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Händler erweitert sein Sortiment von Laufschuhen um Laufbekleidung, um bestehende Kunden stärker zu binden. Welche Strategie nach Ansoff entspricht dem am ehesten?",
    "options": {
      "A": "Marktdurchdringung",
      "B": "Diversifikation in neue Märkte",
      "C": "Produktentwicklung",
      "D": "Marktentwicklung"
    },
    "answer": "C",
    "explanation": "Neue Produkte für bestehende Märkte sind Produktentwicklung. Marktdurchdringung nutzt Produkte und Märkte unverändert, Marktentwicklung erschließt neue Märkte, Diversifikation beides neu.",
    "id": 399
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Händler will die bestehenden Produkte erstmals in Österreich anbieten. Welche Ansoff-Strategie liegt vor?",
    "options": {
      "A": "Produktentwicklung",
      "B": "Diversifikation",
      "C": "Marktdurchdringung",
      "D": "Marktentwicklung"
    },
    "answer": "D",
    "explanation": "Bestehende Produkte in einem neuen Markt sind Marktentwicklung. Diversifikation wäre es nur, wenn auch das Produkt neu wäre.",
    "id": 400
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Aussage beschreibt Guerilla-Marketing am treffendsten?",
    "options": {
      "A": "Es setzt auf teure Fernsehwerbung und große Plakatkampagnen bei hohem Budget",
      "B": "Es setzt auf Preisnachlässe und Gutscheinaktionen in Newslettern an bestehende Kunden",
      "C": "Es nutzt ungewöhnliche, überraschende Aktionen mit geringem Budget und hoher Aufmerksamkeit",
      "D": "Es beschränkt sich auf bezahlte Anzeigen in Fachzeitschriften mit fester Zielgruppe"
    },
    "answer": "C",
    "explanation": "Guerilla-Marketing lebt von Überraschung und Wirkung bei kleinem Budget. Fernsehwerbung, Fachanzeigen und Newsletter-Gutscheine sind klassische Instrumente.",
    "id": 401
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welche Funktion hat ein Customer-Journey-Mapping?",
    "options": {
      "A": "Es stellt dar, an welchen Kontaktpunkten Kunden mit dem Unternehmen in Berührung kommen",
      "B": "Es zeigt, in welchen Regionen der Händler seine Ware am häufigsten verkauft",
      "C": "Es stellt dar, welche Artikel im Lager die höchste Umschlagshäufigkeit haben",
      "D": "Es berechnet den Gewinn je Artikel und den Deckungsbeitrag der gesamten Kampagne"
    },
    "answer": "A",
    "explanation": "Die Journey-Map zeigt Phasen, Kontaktpunkte, Erwartungen und Probleme der Kunden. Absatzregionen, Lagerumschlag und Gewinn sind andere Themen.",
    "id": 402
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Welcher Vorteil spricht für den Einsatz von Affiliate-Marketing?",
    "options": {
      "A": "Es sichert Platz eins in den Suchergebnissen der Suchmaschinen",
      "B": "Der Händler erhält die Provision vom Partner für jede Weiterleitung",
      "C": "Die Vergütung erfolgt meist erfolgsabhängig, etwa je Verkauf",
      "D": "Für den Händler fallen weder Kosten noch Gebühren an"
    },
    "answer": "C",
    "explanation": "Partner erhalten häufig eine Provision je Abschluss, wodurch das Risiko des Händlers sinkt. Kosten entstehen trotzdem, und die Provision zahlt der Händler an den Partner, nicht umgekehrt.",
    "id": 403
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Warum sollte der Shopbetreiber bei Affiliate-Links auf Rechtstexte achten?",
    "options": {
      "A": "Weil Partnerlinks als Werbung erst zulässig sind, wenn der Kunde sie zuvor ausdrücklich bestellt hat",
      "B": "Weil Provisionen für Partner steuerfrei bleiben und nicht gemeldet werden müssen",
      "C": "Weil der Händler Provisionen an Partner erst zahlen darf, wenn diese ein Gewerbe angemeldet haben",
      "D": "Weil Werbepartner Werbung kennzeichnen müssen und der Händler im Wettbewerbsrecht mithaften kann"
    },
    "answer": "D",
    "explanation": "Nach dem UWG können Auftraggeber für Rechtsverstöße ihrer Beauftragten haften. Links und Provisionen sind grundsätzlich zulässig.",
    "id": 404
  },
  {
    "domain": "marketing_kommunikation",
    "question": "Ein Onlineshop bietet beim Kauf von Kaffeemaschine und Bohnen einen gemeinsamen Preis, der unter der Summe der Einzelpreise liegt. Wie heißt diese Preistechnik?",
    "options": {
      "A": "Dynamische Preisanpassung nach Tageszeit",
      "B": "Preisdifferenzierung nach Region",
      "C": "Produktbündelung (Bundling)",
      "D": "Skonto"
    },
    "answer": "C",
    "explanation": "Beim Bundling werden mehrere Artikel zu einem Paketpreis verkauft. Skonto ist ein Zahlungsnachlass, die übrigen Begriffe meinen andere Preiseffekte.",
    "id": 405
  },
  {
    "domain": "innovationsmanagement",
    "question": "Ein Onlinehändler führt erstmals ein Abomodell für Verbrauchsartikel ein und ändert damit die Art, wie Umsatz entsteht. Um welche Innovationsart handelt es sich vorrangig?",
    "options": {
      "A": "Prozessinnovation im Lager",
      "B": "Rein organisatorische Innovation ohne Marktbezug",
      "C": "Geschäftsmodellinnovation",
      "D": "Produktinnovation durch neue Verpackung"
    },
    "answer": "C",
    "explanation": "Wird die Logik der Erlöserzielung verändert, etwa vom Einzelkauf zum Abonnement, liegt eine Geschäftsmodellinnovation vor. Produkt und Prozess bleiben dabei im Kern gleich.",
    "id": 406
  },
  {
    "domain": "innovationsmanagement",
    "question": "Der Shop ersetzt die manuelle Kommissionierung durch eine Pick-by-Voice-Lösung und senkt damit Fehler und Zeitbedarf. Welche Innovationsart liegt vor?",
    "options": {
      "A": "Prozessinnovation",
      "B": "Marktinnovation",
      "C": "Sozialinnovation",
      "D": "Produktinnovation"
    },
    "answer": "A",
    "explanation": "Neue Abläufe oder Technologien im Leistungserstellungsprozess sind Prozessinnovationen. Sie zielen auf Qualität, Kosten oder Zeit.",
    "id": 407
  },
  {
    "domain": "innovationsmanagement",
    "question": "Welche Aussage unterscheidet inkrementelle von radikalen Innovationen richtig?",
    "options": {
      "A": "Inkrementelle Innovationen entstehen durch Anregungen und Wünsche der Kundschaft.",
      "B": "Inkrementelle verbessern Bestehendes in kleinen Schritten, radikale schaffen grundlegend Neues.",
      "C": "Radikale Innovationen verändern das äußere Design bereits bestehender Produkte im Sortiment.",
      "D": "Inkrementelle Innovationen sind meist teurer und aufwendiger als radikale Neuerungen im Markt."
    },
    "answer": "B",
    "explanation": "Kleine Verbesserungen wie ein einfacherer Checkout sind inkrementell, neue Marktlogiken wie der Plattformhandel gelten als radikal. Kosten und Quelle hängen nicht an dieser Unterscheidung.",
    "id": 408
  },
  {
    "domain": "innovationsmanagement",
    "question": "Was kennzeichnet eine disruptive Innovation im Sinne von Christensen?",
    "options": {
      "A": "Sie bezeichnet eine Preissenkung bei gleichbleibendem Angebot für die Kundschaft.",
      "B": "Sie ist technisch aufwendiger und teurer als die Angebote der Marktführer und gilt als Innovation großer Unternehmen.",
      "C": "Sie wird zuerst von den größten Marktteilnehmern entwickelt und im Markt eingeführt.",
      "D": "Sie startet mit einfachen, günstigen Angeboten in Nischen und verdrängt später etablierte Anbieter."
    },
    "answer": "D",
    "explanation": "Disruptive Innovationen sprechen zunächst unterversorgte Segmente an und wachsen dann in den Hauptmarkt hinein.",
    "id": 409
  },
  {
    "domain": "innovationsmanagement",
    "question": "Ein Händler bindet Kunden, Start-ups und Lieferanten systematisch in Ideensuche und Entwicklung ein. Wie heißt dieses Vorgehen?",
    "options": {
      "A": "Kostenführerschaft",
      "B": "Open Innovation",
      "C": "Closed Innovation",
      "D": "Just-in-Time-Fertigung"
    },
    "answer": "B",
    "explanation": "Open Innovation öffnet den Innovationsprozess nach außen und nutzt externes Wissen. Closed Innovation beschränkt sich auf interne Ressourcen.",
    "id": 410
  },
  {
    "domain": "innovationsmanagement",
    "question": "Welche Reihenfolge der Phasen entspricht dem Design-Thinking-Prozess?",
    "options": {
      "A": "Planen, Umsetzen, Prüfen und Handeln als wiederkehrender Verbesserungskreislauf",
      "B": "Gründen, Wachsen, Reifen und Altern als Lebenszyklus eines Produkts im Markt",
      "C": "Verstehen bzw. Einfühlen, Definieren, Ideen finden, Prototyp bauen, Testen",
      "D": "Testen, Prototyp bauen, Ideen finden, Definieren, Verstehen"
    },
    "answer": "C",
    "explanation": "Design Thinking beginnt mit dem Verständnis der Nutzer, definiert das Problem, sammelt Ideen, baut Prototypen und testet sie. Die anderen Folgen entsprechen anderen Modellen.",
    "id": 411
  },
  {
    "domain": "innovationsmanagement",
    "question": "Was ist ein Minimum Viable Product (MVP)?",
    "options": {
      "A": "Eine erste Version mit den wichtigsten Funktionen zum frühen Test von Annahmen am Markt",
      "B": "Ein interner Prototyp für Labortests, der der Kundschaft erst nach der Serienreife gezeigt wird",
      "C": "Ein Produkt, das zum niedrigsten Verkaufspreis unter den Wettbewerbern angeboten wird",
      "D": "Ein ausgestattetes Produkt mit den später geplanten Zusatzfunktionen und Services"
    },
    "answer": "A",
    "explanation": "Das MVP stammt aus dem Lean-Startup-Ansatz und dient dem schnellen Lernen mit minimalem Aufwand.",
    "id": 412
  },
  {
    "domain": "innovationsmanagement",
    "question": "Wie lautet der Lernzyklus der Lean-Startup-Methode?",
    "options": {
      "A": "Planen, Prüfen, Verwerfen",
      "B": "Forschen, Patentieren, Lizenzieren",
      "C": "Entwerfen, Fertigen, Verkaufen",
      "D": "Bauen, Messen, Lernen"
    },
    "answer": "D",
    "explanation": "Build, Measure, Learn beschreibt die Schleife: Ein MVP wird gebaut, mit Kennzahlen gemessen, und die Erkenntnisse bestimmen den nächsten Schritt.",
    "id": 413
  },
  {
    "domain": "innovationsmanagement",
    "question": "Ein Händler ordnet seine Ideen in einem Stage-Gate-Prozess. Was passiert an den Gates?",
    "options": {
      "A": "Die Projekte werden erst nach der Markteinführung von externen Analysten bewertet.",
      "B": "Die Projekte werden nach jeder Phase zusammengeführt und gemeinsam in den Markt eingeführt",
      "C": "Externe Gutachter legen am Ende jeder Phase das Budget für das Gesamtprojekt verbindlich fest",
      "D": "Das Management entscheidet anhand von Kriterien über Weiterführung, Änderung oder Stopp eines Projekts."
    },
    "answer": "D",
    "explanation": "Gates sind Entscheidungspunkte zwischen Phasen. So werden Ressourcen auf aussichtsreiche Ideen konzentriert.",
    "id": 414
  },
  {
    "domain": "innovationsmanagement",
    "question": "Das 6-3-5-Brainwriting wird mit 6 Teilnehmern durchgeführt, die in jeder Runde 3 Ideen notieren, in einer Startrunde plus 5 Weitergaben. Wie viele Ideen entstehen höchstens?",
    "options": {
      "A": "108 Ideen",
      "B": "180 Ideen",
      "C": "90 Ideen",
      "D": "30 Ideen"
    },
    "answer": "A",
    "explanation": "Sechs Personen schreiben in sechs Runden je drei Ideen, also 6 mal 3 mal 6 gleich 108. Wer nur fünf Runden rechnet, kommt auf 90. Es gibt eine Startrunde und fünf Weitergaben, daher sechs Runden.",
    "id": 415
  },
  {
    "domain": "innovationsmanagement",
    "question": "Welches Verfahren kombiniert systematisch Merkmale und deren Ausprägungen zu neuen Lösungsmöglichkeiten?",
    "options": {
      "A": "Die Break-even-Analyse",
      "B": "Die Portfolio-Matrix nach Boston",
      "C": "Der Morphologische Kasten",
      "D": "Die ABC-Analyse"
    },
    "answer": "C",
    "explanation": "Im morphologischen Kasten werden Merkmale und mögliche Ausprägungen in einer Matrix kombiniert, um neue Lösungen zu finden.",
    "id": 416
  },
  {
    "domain": "innovationsmanagement",
    "question": "Ein Shop betrachtet bestehende Services nach den Fragen Ersetzen, Kombinieren, Anpassen, Verändern, Anders nutzen, Eliminieren und Umkehren. Welche Kreativitätstechnik wird verwendet?",
    "options": {
      "A": "Pareto-Analyse",
      "B": "SCAMPER",
      "C": "Delphi-Methode",
      "D": "Walt-Disney-Methode"
    },
    "answer": "B",
    "explanation": "SCAMPER ist eine Checkliste mit Anregungsfragen für Veränderungen. Die Walt-Disney-Methode arbeitet mit Rollen, Delphi mit Expertenbefragungen.",
    "id": 417
  },
  {
    "domain": "innovationsmanagement",
    "question": "Der Innovationsumsatzanteil eines Händlers beträgt 15 Prozent. Der Gesamtumsatz liegt bei 12 Millionen Euro. Wie viel Umsatz stammt aus neuen Produkten und Services?",
    "options": {
      "A": "1,5 Millionen Euro",
      "B": "1,8 Millionen Euro",
      "C": "10,2 Millionen Euro",
      "D": "0,18 Millionen Euro"
    },
    "answer": "B",
    "explanation": "15 Prozent von 12 Millionen Euro sind 1,8 Millionen Euro. 10,2 Millionen Euro ist der Umsatz mit bestehenden Angeboten.",
    "id": 418
  },
  {
    "domain": "innovationsmanagement",
    "question": "Welcher Anteil der Käufer gehört nach Rogers zu den Innovatoren, welcher zu den frühen Anwendern?",
    "options": {
      "A": "Innovatoren etwa 2,5 Prozent, frühe Anwender etwa 13,5 Prozent",
      "B": "Innovatoren etwa 50 Prozent, frühe Anwender etwa 25 Prozent",
      "C": "Innovatoren etwa 16 Prozent, frühe Anwender etwa 34 Prozent",
      "D": "Innovatoren etwa 34 Prozent, frühe Anwender etwa 2,5 Prozent"
    },
    "answer": "A",
    "explanation": "Das Diffusionsmodell nennt 2,5 Prozent Innovatoren, 13,5 Prozent frühe Anwender, je 34 Prozent frühe und späte Mehrheit und 16 Prozent Nachzügler.",
    "id": 419
  },
  {
    "domain": "innovationsmanagement",
    "question": "Nach der Technologie-S-Kurve verläuft die Leistungsfähigkeit einer Technologie über den Aufwand:",
    "options": {
      "A": "Gleichmäßig linear ansteigend, ohne dass sich der Verlauf im Zeitablauf ändert",
      "B": "Zuerst steil ansteigend, danach fallend bis zum Ende der Nutzung, ohne dass eine neue Technologie wirkt",
      "C": "Zuerst langsam, dann steil ansteigend, zuletzt abflachend, bis eine neue Technologie übernimmt",
      "D": "Unabhängig vom eingesetzten Aufwand bleibt die Leistung konstant auf demselben Niveau"
    },
    "answer": "C",
    "explanation": "Die S-Kurve zeigt Sättigung: Spätere Verbesserungen kosten immer mehr Aufwand, ein Technologiewechsel wird interessanter.",
    "id": 420
  },
  {
    "domain": "innovationsmanagement",
    "question": "Im Kano-Modell wird ein Merkmal, dessen Fehlen den Kunden verärgert, das aber beim Vorhandensein nicht zusätzlich begeistert, bezeichnet als:",
    "options": {
      "A": "Unerhebliches Merkmal",
      "B": "Begeisterungsmerkmal",
      "C": "Leistungsmerkmal",
      "D": "Basismerkmal"
    },
    "answer": "D",
    "explanation": "Basismerkmale werden vorausgesetzt, etwa sichere Zahlung. Begeisterungsmerkmale überraschen positiv, Leistungsmerkmale steigern die Zufriedenheit proportional.",
    "id": 421
  },
  {
    "domain": "innovationsmanagement",
    "question": "Welche Aussage zur Business Model Canvas ist richtig?",
    "options": {
      "A": "Sie dient der Planung von Werbebudgets in den einzelnen Absatzkanälen eines Shops.",
      "B": "Sie gliedert ein Geschäftsmodell in neun Bausteine, darunter Kundensegmente, Wertangebot und Kanäle.",
      "C": "Sie besteht aus sieben Bausteinen, ersetzt den gesetzlichen Jahresabschluss und wird dem Finanzamt vorgelegt.",
      "D": "Sie wird in großen Konzernen mit mehr als tausend Beschäftigten und eigener Strategieabteilung eingesetzt."
    },
    "answer": "B",
    "explanation": "Die Canvas gliedert ein Geschäftsmodell in neun Felder, von Kundensegmenten über Wertangebot bis Kostenstruktur und Erlösströme.",
    "id": 422
  },
  {
    "domain": "innovationsmanagement",
    "question": "Wie lange kann ein Patent in Deutschland längstens geschützt sein?",
    "options": {
      "A": "10 Jahre ab Anmeldung",
      "B": "5 Jahre ab Erteilung",
      "C": "20 Jahre ab Anmeldung",
      "D": "30 Jahre ab Anmeldung"
    },
    "answer": "C",
    "explanation": "Das Patent hat eine Höchstlaufzeit von 20 Jahren ab dem Tag nach der Anmeldung, gegen Zahlung jährlicher Gebühren. Das Gebrauchsmuster läuft höchstens 10 Jahre.",
    "id": 423
  },
  {
    "domain": "innovationsmanagement",
    "question": "Welche Schutzrechtsart hat in Deutschland eine maximale Laufzeit von 10 Jahren?",
    "options": {
      "A": "Das Gebrauchsmuster",
      "B": "Das Urheberrecht",
      "C": "Das eingetragene Design",
      "D": "Das Patent"
    },
    "answer": "A",
    "explanation": "Das Gebrauchsmuster, auch kleines Patent genannt, schützt technische Erfindungen höchstens 10 Jahre. Das Design kann bis zu 25 Jahre geschützt werden.",
    "id": 424
  },
  {
    "domain": "innovationsmanagement",
    "question": "Wofür wird ein Proof of Concept (PoC) in einem Innovationsprojekt genutzt?",
    "options": {
      "A": "Er legt fest, welche Patente und Marken das Unternehmen für das Produkt anmelden muss.",
      "B": "Er belegt nach dem Verkaufsstart, dass die Zielgruppe das Produkt langfristig akzeptiert.",
      "C": "Er ersetzt den Businessplan und die Wirtschaftlichkeitsrechnung des Vorhabens.",
      "D": "Er zeigt im kleinen Rahmen, dass eine Idee technisch und fachlich funktionieren kann."
    },
    "answer": "D",
    "explanation": "Ein PoC prüft die Machbarkeit mit geringem Aufwand und verringert Risiken vor größeren Investitionen.",
    "id": 425
  },
  {
    "domain": "innovationsmanagement",
    "question": "Ein Händler testet eine neue Same-Day-Lieferung zunächst nur in einer Stadt. Was ist der Hauptzweck dieses Pilotprojekts?",
    "options": {
      "A": "Erfahrungen sammeln und Risiken begrenzen, bevor das Angebot breit eingeführt wird",
      "B": "Die Lieferkosten für alle Städte verbindlich festzulegen, bevor Erfahrungswerte vorliegen",
      "C": "Den Kundenkreis langfristig auf eine Stadt zu begrenzen und andere Regionen auszuschließen",
      "D": "Die Werbeausgaben im ersten Jahr zu erhöhen, damit der Dienst bekannter wird"
    },
    "answer": "A",
    "explanation": "Pilotprojekte sind begrenzte Praxistests. Sie liefern Daten und Lernerfahrung bei überschaubarem Risiko.",
    "id": 426
  },
  {
    "domain": "innovationsmanagement",
    "question": "Welche Innovation beschreibt Headless Commerce?",
    "options": {
      "A": "Ein Shopsystem, das ganz ohne eine hinterlegte Produktdatenbank und ohne Schnittstellen betrieben werden kann",
      "B": "Die Trennung von Frontend und Backend, sodass mehrere Kanäle per Schnittstelle bedient werden",
      "C": "Die Verlagerung des gesamten Shops in ein Marktplatzsystem, in dem der Betreiber Design und Ablauf vorgibt",
      "D": "Ein Verfahren, bei dem die Produktdaten in der mobilen App, aber nicht im Browser angezeigt werden"
    },
    "answer": "B",
    "explanation": "Bei Headless Commerce liegt die Geschäftslogik im Backend, das Frontend wird per API angebunden und kann flexibel gestaltet werden.",
    "id": 427
  },
  {
    "domain": "innovationsmanagement",
    "question": "Kundinnen sehen eine Möbelkollektion per Smartphone-Kamera maßstabsgetreu im eigenen Wohnzimmer. Welche Technologie wird genutzt?",
    "options": {
      "A": "Blockchain",
      "B": "Virtual Reality",
      "C": "Augmented Reality",
      "D": "3D-Druck"
    },
    "answer": "C",
    "explanation": "Augmented Reality blendet digitale Objekte in die reale Umgebung ein. Das senkt Unsicherheit beim Kauf und kann Retouren verringern.",
    "id": 428
  },
  {
    "domain": "innovationsmanagement",
    "question": "Welches Risiko besteht beim Einsatz generativer KI für Produkttexte im Shop?",
    "options": {
      "A": "Die Texte sind urheberrechtlich geschützt und dürfen deshalb im Shop nicht genutzt werden.",
      "B": "Die Haftung für Inhalte geht auf den Anbieter der KI über, nicht auf den Händler, sodass die Prüfung entfällt.",
      "C": "Texte dürfen im Onlinehandel rechtlich nicht maschinell erstellt werden, auch nicht mit Prüfung.",
      "D": "Falsche oder irreführende Aussagen können entstehen, die der Händler selbst verantworten muss."
    },
    "answer": "D",
    "explanation": "Der Händler bleibt für Werbeaussagen und Produktangaben verantwortlich und muss Ergebnisse prüfen. Ein Verbot oder eine automatische Haftungsverlagerung gibt es nicht.",
    "id": 429
  },
  {
    "domain": "innovationsmanagement",
    "question": "Was bezeichnet das Not-invented-here-Syndrom als Innovationsbarriere?",
    "options": {
      "A": "Die Ablehnung von Ideen, nur weil sie nicht aus dem eigenen Haus stammen",
      "B": "Die Zurückhaltung von Ideen, weil Beschäftigte dafür keine Prämie erwarten dürfen",
      "C": "Die Weigerung eines Unternehmens, neue Erfindungen als Patent anzumelden",
      "D": "Die Angst vor starken Preissenkungen der Wettbewerber im eigenen Marktsegment"
    },
    "answer": "A",
    "explanation": "Das Syndrom führt dazu, dass externe Anregungen übersehen werden, und behindert Open Innovation.",
    "id": 430
  },
  {
    "domain": "innovationsmanagement",
    "question": "Wozu dient die Lead-User-Methode?",
    "options": {
      "A": "Anwender mit den meisten Bestellungen erhalten Vorteile in einem Bonusprogramm.",
      "B": "Besonders fortschrittliche Anwender werden früh einbezogen, weil sie Bedürfnisse vorwegnehmen.",
      "C": "Die Anwender mit den höchsten Umsätzen werden bevorzugt und zuerst mit Ware beliefert.",
      "D": "Die Anwender werden im Unternehmen zu Vertriebsmitarbeitern für neue Produkte ausgebildet."
    },
    "answer": "B",
    "explanation": "Lead User nutzen Produkte intensiv, haben früh Bedarf und liefern oft Lösungsideen für den späteren Massenmarkt.",
    "id": 431
  },
  {
    "domain": "innovationsmanagement",
    "question": "Warum wird bei Innovationsvorhaben häufig ein Innovationscontrolling eingesetzt?",
    "options": {
      "A": "Es sammelt und bewertet Kundenbeschwerden und leitet daraus neue Produktideen ab.",
      "B": "Es ist für die Anmeldung und Verwaltung von Patenten, Marken und Designs im Unternehmen zuständig.",
      "C": "Es berechnet die Steuerlast des Unternehmens für neue Produkte und Services.",
      "D": "Es bewertet Chancen, Kosten und Risiken und unterstützt Entscheidungen über Fortführung oder Abbruch."
    },
    "answer": "D",
    "explanation": "Innovationscontrolling steuert Ressourcen und Risiken. Es ist kein Ideengenerator, kein Beschwerdemanagement und keine Steuerberechnung.",
    "id": 432
  },
  {
    "domain": "innovationsmanagement",
    "question": "Was zeigt die Kennzahl Time-to-Market?",
    "options": {
      "A": "Die Zeit von der Bestellung bis zum Eingang der Zahlung beim Händler",
      "B": "Die Zeit zwischen der Bestellung eines Kunden und der Lieferung",
      "C": "Die Zeit von der Idee bis zur Markteinführung eines Produkts oder Services",
      "D": "Die Zeit von der Markteinführung bis zum Erreichen der Gewinnschwelle"
    },
    "answer": "C",
    "explanation": "Time-to-Market misst die Entwicklungsgeschwindigkeit und ist im schnellen E-Commerce ein Wettbewerbsfaktor.",
    "id": 433
  },
  {
    "domain": "innovationsmanagement",
    "question": "Beim Social Commerce wird der Kaufabschluss:",
    "options": {
      "A": "direkt in sozialen Netzwerken oder Apps ermöglicht, ohne den Shop zu verlassen",
      "B": "auf der Shop-Website nach einer Weiterleitung aus einem Werbebanner mit Rabattcode",
      "C": "über eine Preissuchmaschine, die den Kunden zur Bestellung beim Händler weiterleitet",
      "D": "per Newsletter, in dem Kunden einen Gutscheincode für den späteren Einkauf erhalten"
    },
    "answer": "A",
    "explanation": "Social Commerce verbindet Inhalte, Community und Kaufabwicklung in sozialen Plattformen.",
    "id": 434
  },
  {
    "domain": "innovationsmanagement",
    "question": "Ein bestehendes Produkt wird durch Cross-Selling mit Zubehör zu einem Paket ergänzt. Welche Innovationsart ist dies im Kern?",
    "options": {
      "A": "Grundlegender Technologiesprung am gesamten Markt",
      "B": "Inkrementelle Produkt- und Angebotsinnovation",
      "C": "Soziale Innovation im Umfeld der Kundschaft",
      "D": "Radikale Geschäftsmodellinnovation im Markt"
    },
    "answer": "B",
    "explanation": "Die Kombination bestehender Produkte verbessert das Angebot schrittweise. Der Markt oder die Technologie werden nicht grundlegend verändert.",
    "id": 435
  },
  {
    "domain": "innovationsmanagement",
    "question": "Welche Aussage zur Blue-Ocean-Strategie trifft zu?",
    "options": {
      "A": "Sie konzentriert sich auf Preiskämpfe in überfüllten Märkten mit vielen Anbietern.",
      "B": "Sie setzt auf niedrigere Preise als die Konkurrenz, um Marktanteile zu gewinnen.",
      "C": "Sie richtet sich an Marktführer, die ihr Angebot weltweit standardisieren wollen.",
      "D": "Sie sucht neue, wettbewerbsarme Märkte, statt im umkämpften Markt zu konkurrieren."
    },
    "answer": "D",
    "explanation": "Blue Ocean bedeutet, durch Neudefinition des Angebots unbesetzten Markt zu schaffen. Der Gegenbegriff Red Ocean beschreibt umkämpfte Märkte.",
    "id": 436
  },
  {
    "domain": "innovationsmanagement",
    "question": "Wie lange kann eine eingetragene Marke in Deutschland zunächst geschützt werden, und was ist danach möglich?",
    "options": {
      "A": "5 Jahre, danach einmalig für weitere 5 Jahre verlängerbar",
      "B": "20 Jahre, danach ist eine Verlängerung der Eintragung nicht mehr möglich",
      "C": "10 Jahre, anschließend unbegrenzt in 10-Jahres-Schritten verlängerbar",
      "D": "30 Jahre, danach erlischt der Schutz ohne Möglichkeit zur Verlängerung"
    },
    "answer": "C",
    "explanation": "Die Schutzdauer einer Marke beträgt 10 Jahre ab Anmeldung. Sie lässt sich gegen Gebühr beliebig oft um jeweils 10 Jahre verlängern.",
    "id": 437
  },
  {
    "domain": "innovationsmanagement",
    "question": "Warum sollten bei einer Innovation, die ein bestehendes Produkt ersetzt, mögliche Kannibalisierungseffekte betrachtet werden?",
    "options": {
      "A": "Weil neue Angebote Umsätze bestehender Produkte verdrängen können und der Nettoeffekt zählt",
      "B": "Weil Kannibalisierung bei Lebensmitteln und anderen Verbrauchsgütern auftritt, bei Technik dagegen nicht",
      "C": "Weil Kannibalisierung vor allem Lagerkosten erhöht, den Umsatz der Produkte aber nicht berührt",
      "D": "Weil Kannibalisierung bei Preissenkungen auftritt, bei neuen Produkten im Sortiment aber nicht"
    },
    "answer": "A",
    "explanation": "Wenn ein neues Produkt vor allem eigene Kunden abzieht, ist der Zusatzumsatz gering. Daher wird der Nettoumsatz bewertet.",
    "id": 438
  },
  {
    "domain": "innovationsmanagement",
    "question": "Ein Händler sammelt Verbesserungsvorschläge seiner Beschäftigten und prämiert die besten. Wie heißt dieses Instrument?",
    "options": {
      "A": "Mitarbeiterbefragung zur Arbeitszufriedenheit im Betrieb",
      "B": "Qualitätszirkel in Kleingruppen zur Prozessverbesserung",
      "C": "Beschwerdemanagement für Kundenreklamationen",
      "D": "Betriebliches Vorschlagswesen bzw. Ideenmanagement"
    },
    "answer": "D",
    "explanation": "Ideenmanagement fördert Vorschläge der Belegschaft und bewertet sie systematisch. Eine Prämie ist üblich, aber nicht zwingend.",
    "id": 439
  },
  {
    "domain": "innovationsmanagement",
    "question": "Welche Voraussetzung ist für erfolgreiche Innovationen in einem Unternehmen besonders wichtig?",
    "options": {
      "A": "Ein festes Innovationsbudget, das jedes Jahr gleich bleibt und nicht angepasst wird",
      "B": "Eine strenge Hierarchie, in der Ideen von der Geschäftsführung freigegeben werden müssen",
      "C": "Eine Fehlerkultur, in der Experimentieren und Scheitern als Lernchance gelten",
      "D": "Ein gleichbleibender Ablauf, damit alle Beschäftigten ihre Routinen sicher beherrschen"
    },
    "answer": "C",
    "explanation": "Innovation braucht Offenheit für Versuche. Wo Fehler bestraft werden, entstehen kaum neue Ideen.",
    "id": 440
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Onlineshop zeigt einen Artikel mit Preis 49,90 Euro auf der Produktseite. Ein Kunde legt ihn in den Warenkorb und klickt auf den Bestellbutton. Wie ist die rechtliche Einordnung der Produktdarstellung im Shop?",
    "options": {
      "A": "Sie ist eine Annahmeerklärung, die der Kunde lediglich bestätigt.",
      "B": "Sie ist bereits ein verbindliches Angebot an die Besucher des Shops.",
      "C": "Sie ist eine Einladung an Kunden, selbst ein Kaufangebot abzugeben.",
      "D": "Sie ist ein Vorvertrag, der den Kunden zur Bestellung verpflichtet."
    },
    "answer": "C",
    "explanation": "Die Produktpräsentation ist nach üblicher Auslegung nur eine invitatio ad offerendum. Das Angebot gibt erst der Kunde mit der Bestellung ab. Ein bindendes Angebot an alle Besucher würde den Händler bei begrenztem Lagerbestand in Lieferpflichten bringen.",
    "id": 441
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Nach der Bestellung erhält die Kundin sofort eine automatische E-Mail mit dem Text: 'Wir haben Ihre Bestellung erhalten.' Wann kommt der Kaufvertrag im Regelfall zustande, wenn der Händler nichts anderes festlegt?",
    "options": {
      "A": "Mit dem Eingang der automatischen Eingangsbestätigung im Postfach der Kundin, noch vor jeder Prüfung.",
      "B": "Mit der ausdrücklichen Annahme durch Auftragsbestätigung oder durch den Versand der Ware.",
      "C": "Mit dem Klick der Kundin auf den Button zum Abschluss der Bestellung.",
      "D": "Mit dem Ablauf der gesetzlichen Widerrufsfrist von vierzehn Tagen."
    },
    "answer": "B",
    "explanation": "Die automatische Eingangsbestätigung dokumentiert nur den Zugang der Bestellung (Pflicht nach § 312i BGB). Der Vertrag entsteht erst, wenn der Händler das Angebot annimmt, etwa durch Auftragsbestätigung oder Lieferung. Die Widerrufsfrist betrifft nur das spätere Lösen vom bereits geschlossenen Vertrag.",
    "id": 442
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welche Pflicht trifft einen Händler beim Abschluss eines entgeltlichen Verbrauchervertrags im Shop nach § 312j BGB (Button-Lösung)?",
    "options": {
      "A": "Der Bestellbutton muss eindeutig beschriftet sein, etwa mit 'zahlungspflichtig bestellen'.",
      "B": "Der Kunde muss vor dem Bestellen ein Kundenkonto mit Passwort anlegen.",
      "C": "Der Kaufpreis darf erst nach Ablauf der Widerrufsfrist angezeigt werden.",
      "D": "Die AGB müssen vor dem Bestellen in einem eigenen Fenster bestätigt werden."
    },
    "answer": "A",
    "explanation": "Nach § 312j BGB muss der Button gut lesbar mit 'zahlungspflichtig bestellen' oder einer gleichwertigen eindeutigen Formulierung beschriftet sein. Fehlt das, kommt der Vertrag nicht zustande. Kundenkonto, AGB-Fenster oder Schriftform verlangt das Gesetz dafür nicht.",
    "id": 443
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler bietet einen Artikel an, der laut Lagerverwaltung nur zweimal vorrätig ist, und erhält fünf Bestellungen innerhalb einer Stunde. Welche Gestaltung des Prozesses vermeidet das Risiko, mehr Verträge zu schließen als Ware vorhanden ist?",
    "options": {
      "A": "Die Annahme erfolgt erst nach Bestandsprüfung durch eine ausdrückliche Auftragsbestätigung.",
      "B": "Der Shop schließt zunächst alle fünf Verträge und bittet später einzelne Kunden um Stornierung.",
      "C": "Die Bestellungen werden ohne Prüfung des Bestands per Sammelmail bestätigt.",
      "D": "Die Widerrufsfrist wird in den AGB auf drei Tage verkürzt, um Stornierungen zu vermeiden."
    },
    "answer": "A",
    "explanation": "Wenn der Vertrag erst durch eine bewusste Annahme nach Bestandsprüfung entsteht, kann der Händler Überverkäufe vermeiden. Eine Sammelbestätigung würde alle fünf Verträge schließen. Die gesetzliche Widerrufsfrist lässt sich in den AGB nicht zulasten von Verbrauchern verkürzen.",
    "id": 444
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Onlinehändler will einen neuen Retourenprozess einführen. Zuerst werden alle Teilschritte vom Paketeingang bis zur Gutschrift aufgenommen und grafisch dargestellt. Wie nennt man diesen Arbeitsschritt im Prozessmanagement?",
    "options": {
      "A": "Kapazitätsabgleich mit anschließender Bilanzierung der Retourenkosten.",
      "B": "Prozessoptimierung mit anschließender Einführung von Kennzahlen für die Prozessqualität.",
      "C": "Wertanalyse mit anschließender Sortimentsbereinigung nach ABC-Kriterien.",
      "D": "Prozessaufnahme mit anschließender Prozessmodellierung, zum Beispiel als Swimlane-Diagramm."
    },
    "answer": "D",
    "explanation": "Die Ist-Aufnahme und grafische Modellierung (Flussdiagramm, Swimlane, EPK, BPMN) macht Schnittstellen, Wartezeiten und Zuständigkeiten sichtbar. Sie ist Grundlage jeder Prozessverbesserung. Die anderen Begriffe gehören zu Kostenrechnung oder Sortimentspolitik.",
    "id": 445
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Im Rahmen einer Risikobewertung für den Versandprozess schätzt ein Team: Eintrittswahrscheinlichkeit eines Paketverlusts 4 Prozent, durchschnittlicher Schaden 120 Euro. Wie hoch ist der erwartete Schaden je Sendung?",
    "options": {
      "A": "30,00 Euro, also 120 Euro geteilt durch 4.",
      "B": "4,80 Euro, also 0,04 mal 120 Euro.",
      "C": "0,48 Euro, also 0,004 mal 120 Euro.",
      "D": "124,00 Euro, also 120 Euro plus 4 Euro."
    },
    "answer": "B",
    "explanation": "Das Risiko ergibt sich als Produkt aus Eintrittswahrscheinlichkeit und Schadenshöhe: 0,04 mal 120 Euro gleich 4,80 Euro. Eine Division oder Addition bildet den Erwartungswert nicht ab. Ein Faktor 0,004 ergibt sich nur bei falscher Umrechnung der Prozentzahl.",
    "id": 446
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welche Aussage zum PDCA-Zyklus im Qualitätsmanagement eines Onlinehändlers ist zutreffend?",
    "options": {
      "A": "Die Phase Check bezeichnet die erstmalige Auswahl der Lieferanten für den späteren Prozess im Einkauf.",
      "B": "Die Prüfung erfolgt vor der Planung, damit Maßnahmen gleich eingeführt werden können.",
      "C": "Die Phase Act steht am Anfang und legt die Prozessziele erstmals fest.",
      "D": "Nach der Umsetzung einer Maßnahme folgt die Überprüfung, bevor sie dauerhaft eingeführt wird."
    },
    "answer": "D",
    "explanation": "PDCA steht für Plan, Do, Check, Act: planen, umsetzen, prüfen, dann standardisieren oder nachsteuern. Der Zyklus ist auf kontinuierliche Verbesserung ausgelegt und wird wiederholt. Act ist die letzte Phase, nicht die erste.",
    "id": 447
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler möchte nachweisen, dass sein Unternehmen ein Qualitätsmanagementsystem betreibt, und lässt es zertifizieren. Auf welche internationale Norm bezieht sich das üblicherweise?",
    "options": {
      "A": "ISO 45001 für Arbeitsschutzmanagementsysteme.",
      "B": "ISO 9001 für Qualitätsmanagementsysteme.",
      "C": "ISO 27001 für die Verschlüsselung von Zahlungsdaten.",
      "D": "ISO 14001 für Umweltmanagementsysteme."
    },
    "answer": "B",
    "explanation": "ISO 9001 regelt Anforderungen an ein Qualitätsmanagementsystem. ISO 14001 betrifft den Umweltschutz, ISO 27001 die Informationssicherheit und ISO 45001 den Arbeitsschutz.",
    "id": 448
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Shop will seine Umweltbilanz verbessern und strukturiert dafür Verpackungs- und Versandprozesse. Welches System passt zum Nachweis eines systematischen Umweltmanagements?",
    "options": {
      "A": "Ein Qualitätsmanagementsystem nach ISO 9001.",
      "B": "Eine ABC-Analyse der Kundenumsätze im Warenwirtschaftssystem.",
      "C": "Ein Umweltmanagementsystem nach ISO 14001 oder EMAS.",
      "D": "Eine Balanced Scorecard mit rein finanziellen Kennzahlen."
    },
    "answer": "C",
    "explanation": "ISO 14001 und das europäische EMAS sind anerkannte Systeme für betriebliches Umweltmanagement. Qualitätsmanagement, rein finanzielle Scorecards und ABC-Analysen messen keine Umweltwirkung der Prozesse.",
    "id": 449
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler wählt zwischen Eigenlagerung und Dropshipping. Welcher Vorteil gehört typischerweise zum Dropshipping?",
    "options": {
      "A": "Die Marge je Artikel ist regelmäßig höher als beim Direkteinkauf in Mengen.",
      "B": "Der Händler kontrolliert Verpackung und Versandqualität selbst und kann Fehler rasch beheben.",
      "C": "Es entsteht keine eigene Lagerhaltung, daher bindet das Modell weniger Kapital.",
      "D": "Der Händler haftet nicht für Mängel, weil der Lieferant versendet."
    },
    "answer": "C",
    "explanation": "Beim Dropshipping versendet der Lieferant direkt an den Kunden, der Händler hält keinen Bestand und bindet weniger Kapital. Dafür hat er wenig Kontrolle über Qualität und Lieferzeit, und die Marge ist meist niedriger. Gegenüber dem Verbraucher bleibt der Händler Vertragspartner und haftet.",
    "id": 450
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welches Risiko bedeutet für einen Shop der Zahlungsart 'Kauf auf Rechnung' besonders?",
    "options": {
      "A": "Das Risiko, dass der Zahlungsdienstleister eine Gebühr von mehreren Prozent des Warenwerts berechnet.",
      "B": "Das Risiko, dass der Kunde die Ware nicht mehr widerrufen darf.",
      "C": "Das Zahlungsausfallrisiko, weil die Ware vor dem Zahlungseingang geliefert wird.",
      "D": "Das Risiko, dass der Kunde den Betrag zurückbucht, obwohl er bereits im Voraus bezahlt hat."
    },
    "answer": "C",
    "explanation": "Bei Rechnungskauf liefert der Händler in Vorleistung. Deshalb sind Bonitätsprüfung und Forderungsmanagement wichtig. Das Widerrufsrecht bleibt bestehen, und Gebühren hängen von der Zahlungsart ab.",
    "id": 451
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler sendet Ware an einen Verbraucher. Das Paket geht auf dem Transportweg verloren. Wer trägt nach § 475 Abs. 2 BGB beim Verbrauchsgüterkauf regelmäßig die Gefahr bis zur Ablieferung?",
    "options": {
      "A": "Der Verbraucher, sobald er den Kaufpreis an den Händler bezahlt hat.",
      "B": "Der Verbraucher, sobald das Paket das Lager des Händlers verlässt.",
      "C": "Das Transportunternehmen, ohne Rückgriff auf den Händler.",
      "D": "Der Verkäufer, bis die Ware beim Verbraucher abgeliefert wurde."
    },
    "answer": "D",
    "explanation": "Beim Verbrauchsgüterkauf geht die Gefahr beim Versendungskauf erst mit Übergabe an den Verbraucher über. Geht das Paket verloren, muss der Händler weiter leisten oder den Preis erstatten. Eine Ausnahme gilt nur, wenn der Verbraucher das Transportunternehmen selbst ausgesucht hat, ohne dass der Händler es zuvor benannt hatte.",
    "id": 452
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Eine Kundin widerruft ihre Bestellung wirksam am 3. März. Der Händler erhält die Erklärung am 4. März. Bis wann muss er die Zahlung grundsätzlich erstatten?",
    "options": {
      "A": "Spätestens vierzehn Tage nach Zugang des Widerrufs, also bis zum 18. März.",
      "B": "Erst nach Ablauf von vierzehn Tagen nach Eingang der Rücksendung.",
      "C": "Spätestens dreißig Tage nach Zugang des Widerrufs, also erst bis zum 3. April.",
      "D": "Sofort am selben Tag, weil das Gesetz keine Frist vorsieht."
    },
    "answer": "A",
    "explanation": "Nach § 357 BGB ist die Rückzahlung unverzüglich, spätestens vierzehn Tage nach Zugang des Widerrufs zu leisten. Der Händler darf die Rückzahlung bis zum Erhalt der Ware oder dem Nachweis der Rücksendung verweigern. Eine Frist von dreißig Tagen kennt das Widerrufsrecht nicht.",
    "id": 453
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welche Voraussetzung muss erfüllt sein, damit der Verbraucher die unmittelbaren Rücksendekosten bei einem Widerruf tragen muss?",
    "options": {
      "A": "Der Verbraucher hat die Zahlung per Kreditkarte geleistet.",
      "B": "Der Warenwert liegt über 40 Euro, was nach einer gesetzlichen Pflichtgrenze vorgeschrieben ist.",
      "C": "Die Ware wurde bereits länger als vierzehn Tage genutzt.",
      "D": "Der Händler hat ihn vor Vertragsschluss ordnungsgemäß darüber informiert."
    },
    "answer": "D",
    "explanation": "Nach § 357 Abs. 5 BGB trägt der Verbraucher die Rücksendekosten, wenn der Händler ihn zuvor darüber unterrichtet hat. Eine feste Wertgrenze von 40 Euro gibt es seit 2014 nicht mehr. Die Zahlungsart ist unerheblich.",
    "id": 454
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler verwendet für seine Verkaufsbedingungen eigene AGB. Was muss er beachten, damit sie Vertragsbestandteil werden?",
    "options": {
      "A": "Er muss sie im Impressum veröffentlichen, dann gelten sie auch ohne Hinweis im Bestellprozess.",
      "B": "Er muss sie nach Vertragsschluss per Post an den Kunden senden und archivieren.",
      "C": "Er muss sie auf Anfrage innerhalb von vierzehn Tagen nach Vertragsschluss per Post nachreichen.",
      "D": "Er muss sie vor Vertragsschluss zugänglich machen und der Kunde muss einbezogen werden."
    },
    "answer": "D",
    "explanation": "Nach § 305 Abs. 2 BGB werden AGB nur wirksam einbezogen, wenn der Verwender auf sie hinweist und die Möglichkeit zur Kenntnisnahme gibt. Im Onlineshop genügt ein deutlicher Hinweis mit abrufbarem Text vor der Bestellung. Ein Impressum genügt dafür nicht.",
    "id": 455
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Shop bietet ein kostenpflichtiges Abonnement an. Welche zusätzliche Pflicht gilt seit dem 1. Juli 2022 für Verträge, die online abgeschlossen werden können?",
    "options": {
      "A": "Der Händler muss die Laufzeit auf höchstens drei Monate begrenzen und verlängern lassen.",
      "B": "Der Händler muss eine Kündigungsschaltfläche bereitstellen, mit der Kunden direkt kündigen können.",
      "C": "Der Händler muss Abonnements nach spätestens einem Jahr beenden und neu anbieten.",
      "D": "Der Händler muss Kunden zwei Wochen vor jeder Verlängerung per Post schriftlich erinnern."
    },
    "answer": "B",
    "explanation": "§ 312k BGB verlangt für Dauerschuldverhältnisse mit Verbrauchern eine leicht auffindbare Kündigungsschaltfläche. Eine Erinnerung per Post oder starre Höchstlaufzeit von drei Monaten schreibt das Gesetz nicht vor.",
    "id": 456
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Onlinehändler untersucht seine Order-to-Cash-Kette. Welche Reihenfolge entspricht dem üblichen Ablauf?",
    "options": {
      "A": "Versand, Auftragsprüfung, Bestellung, Zahlungseingang, Rechnung, Kommissionierung.",
      "B": "Rechnung, Bestellung, Zahlungseingang, Versand, Kommissionierung, Auftragsprüfung.",
      "C": "Zahlungseingang, Kommissionierung, Bestellung, Rechnung, Auftragsprüfung, Versand.",
      "D": "Bestellung, Auftragsprüfung, Kommissionierung, Versand, Rechnung, Zahlungseingang."
    },
    "answer": "D",
    "explanation": "Order-to-Cash beginnt mit dem Auftrag und endet mit dem Zahlungseingang. Zuerst folgen Prüfung des Auftrags und Zahlungsfreigabe, dann Kommissionierung, Versand und Rechnung. Die anderen Reihenfolgen sind logisch nicht möglich.",
    "id": 457
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Shop prüft, ob ein neuer Fulfillment-Dienstleister gegenüber dem Eigenversand wirtschaftlich ist. Er vergleicht Kosten je Sendung. Welche Methode ist dafür passend?",
    "options": {
      "A": "Eine Personalbedarfsplanung mit Gegenüberstellung der Schichtmodelle im Lager.",
      "B": "Eine Konkurrenzanalyse nach den fünf Wettbewerbskräften für den gesamten Versandmarkt.",
      "C": "Eine SWOT-Analyse mit Gegenüberstellung der Stärken und Schwächen beider Varianten.",
      "D": "Eine Make-or-buy-Entscheidung mit Gegenüberstellung der Vollkosten beider Varianten."
    },
    "answer": "D",
    "explanation": "Bei der Entscheidung zwischen Eigenleistung und Fremdbezug werden die relevanten Kosten beider Alternativen verglichen, ergänzt um Qualität und Risiko. Die anderen Verfahren liefern keinen Kostenvergleich je Sendung.",
    "id": 458
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler vereinbart mit seinem Paketdienst ein Service Level Agreement (SLA). Was regelt ein SLA typischerweise?",
    "options": {
      "A": "Die Höhe der Umsatzsteuer auf Transportdienstleistungen im Inland und im EU-Ausland.",
      "B": "Die Verpackungsvorschriften für Retouren und den Mehrwegversand.",
      "C": "Messbare Leistungsmerkmale wie Laufzeiten, Zustellquoten und Folgen bei Verfehlung.",
      "D": "Die Zusammenstellung der Pakete nach Größe und Gewicht im Lager."
    },
    "answer": "C",
    "explanation": "Ein SLA legt messbare Leistungsstandards und Sanktionen fest, zum Beispiel Zustellung binnen 48 Stunden mit 98 Prozent Quote. Steuern, Verpackungsvorschriften und Lagerorganisation sind nicht Gegenstand eines SLA.",
    "id": 459
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welche Verpflichtung trifft einen Onlinehändler, der Versandverpackungen erstmals in Deutschland in Verkehr bringt, nach dem Verpackungsgesetz?",
    "options": {
      "A": "Er muss sich im Verpackungsregister LUCID registrieren und sich an einem dualen System beteiligen.",
      "B": "Er muss sich im Gewerberegister der Gemeinde eintragen lassen und Lizenzgebühren je Karton entrichten.",
      "C": "Er muss das Gewicht jeder Verpackung bei der Zollbehörde anmelden und jährlich bilanzieren.",
      "D": "Er muss alle Verpackungen vom Kunden kostenfrei zurücknehmen und anschließend selbst fachgerecht entsorgen lassen."
    },
    "answer": "A",
    "explanation": "Das Verpackungsgesetz verlangt Registrierung bei der Zentralen Stelle Verpackungsregister (LUCID) und Systembeteiligung für systembeteiligungspflichtige Verpackungen. Eine Rücknahme durch den Händler, Zollanmeldung oder Lizenzgebühren je Karton gibt es nicht.",
    "id": 460
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Team misst die Durchlaufzeit im Prozess 'Retourenabwicklung' und stellt fest, dass Pakete im Mittel drei Tage ungeöffnet liegen. Welchen Prozessmangel zeigt das an?",
    "options": {
      "A": "Eine Rüstzeit beim Wechsel des Artikels an der Packstation.",
      "B": "Eine Bearbeitungszeit, die für den Hauptarbeitsschritt anfällt.",
      "C": "Eine Transportzeit zwischen zwei Standorten im Lager.",
      "D": "Eine Liegezeit, also einen Engpass ohne Wertschöpfung."
    },
    "answer": "D",
    "explanation": "Liegezeiten sind Wartezeiten zwischen Prozessschritten und erzeugen keine Wertschöpfung. Sie zu verkürzen senkt Durchlaufzeit und Kapitalbindung. Rüstzeit, Bearbeitungszeit und Transportzeit beschreiben andere Sachverhalte.",
    "id": 461
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler führt in der Kommissionierung die Kanban-Methode ein. Was ist das Grundprinzip?",
    "options": {
      "A": "Nachschub wird nach Zahlungseingang des Endkunden angestoßen, nicht nach Verbrauch.",
      "B": "Nachschub wird nach tatsächlichem Verbrauch angestoßen, nicht nach einer Prognose.",
      "C": "Nachschub wird einmal jährlich nach einem festen Plan angestoßen, nicht nach Verbrauch.",
      "D": "Nachschub wird nach der größtmöglichen Menge je Lieferung angestoßen, um Mengenrabatte zu nutzen."
    },
    "answer": "B",
    "explanation": "Kanban ist ein Pull-System: Ein Signal, etwa eine leere Behälterkarte, löst Nachschub aus. So werden Bestände und Überproduktion gering gehalten. Feste Jahresplanung oder Maximalbestellungen widersprechen dem Prinzip.",
    "id": 462
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Shop bietet SEPA-Lastschrift an. Der Kunde widerspricht der Abbuchung nach fünf Wochen. Was gilt für den Händler als wesentliches Risiko?",
    "options": {
      "A": "Die Bank kann die Lastschrift zurückgeben, und der Händler trägt das Ausfallrisiko samt Gebühr.",
      "B": "Der Händler muss die Ware erst nach Ablauf der Widerspruchsfrist an den Kunden ausliefern.",
      "C": "Der Kunde verliert durch den Widerspruch sein gesetzliches Widerrufsrecht gegenüber dem Händler.",
      "D": "Die Bank trägt das Ausfallrisiko und ersetzt dem Händler den Betrag mitsamt der Gebühr."
    },
    "answer": "A",
    "explanation": "Bei SEPA-Lastschriften ist eine Rückgabe möglich, der Händler trägt Forderungsausfall und Rücklastschriftgebühren. Das Widerrufsrecht und die Lieferpflicht bleiben von der Zahlungsart unberührt.",
    "id": 463
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Im Prozess der Vertragsanbahnung fragt ein Shop vor Rechnungskauf Bonitätsdaten bei einer Auskunftei ab. Welche Rechtsgrundlage kommt nach der DSGVO am ehesten in Betracht?",
    "options": {
      "A": "Eine vorherige Genehmigung der Datenschutzbehörde für die einzelne Auskunftei-Abfrage, mit Hinweis im Impressum.",
      "B": "Die ausdrückliche Einwilligung des Kunden in Textform, eingeholt vor der Abfrage der Auskunftei.",
      "C": "Eine gesetzliche Pflicht des Händlers zur Auskunftseinholung nach dem Handelsgesetzbuch, mit Hinweis im Register.",
      "D": "Das berechtigte Interesse des Händlers an der Abwehr von Zahlungsausfällen, mit Hinweis in der Datenschutzerklärung."
    },
    "answer": "D",
    "explanation": "Bonitätsabfragen werden häufig auf berechtigtes Interesse nach Art. 6 Abs. 1 Buchst. f DSGVO gestützt, mit Transparenz gegenüber den Betroffenen. Eine Genehmigung der Behörde je Fall ist nicht vorgesehen, und das HGB verpflichtet nicht zur Auskunft.",
    "id": 464
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler kalkuliert ein Risiko aus Lieferverzug mit 10 Prozent Wahrscheinlichkeit und 2.500 Euro Schaden. Eine Maßnahme senkt die Wahrscheinlichkeit auf 4 Prozent und kostet 100 Euro. Lohnt sich die Maßnahme rechnerisch?",
    "options": {
      "A": "Ja, der erwartete Schaden sinkt um 150 Euro und übersteigt damit die Kosten.",
      "B": "Nein, der erwartete Schaden sinkt um 60 Euro und bleibt unter den Kosten.",
      "C": "Ja, aber erst, wenn der erwartete Schaden um mindestens 250 Euro sinkt.",
      "D": "Nein, der erwartete Schaden steigt um 150 Euro und liegt damit über den Kosten der Maßnahme."
    },
    "answer": "A",
    "explanation": "Vorher: 0,10 mal 2.500 gleich 250 Euro. Nachher: 0,04 mal 2.500 gleich 100 Euro. Die Ersparnis von 150 Euro liegt über den Kosten von 100 Euro, die Maßnahme ist also sinnvoll.",
    "id": 465
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welches Dokument sichert dem Händler den Nachweis, dass er Informationspflichten nach Art. 246a EGBGB erfüllt hat?",
    "options": {
      "A": "Die interne Lieferantenrechnung mit handschriftlichem Vermerk des Lagerleiters über den Wareneingang.",
      "B": "Die vor Vertragsschluss bereitgestellte Widerrufsbelehrung und Informationen, gesichert auf einem dauerhaften Datenträger.",
      "C": "Die Rückmeldung des Zahlungsdienstleisters über den Zahlungseingang mit Datum und Betrag je Bestellung.",
      "D": "Die Handelsregisterauszüge der letzten drei Geschäftsjahre samt aktueller Gesellschafterliste des Unternehmens."
    },
    "answer": "B",
    "explanation": "Der Händler muss dem Verbraucher die Informationen spätestens bei Vertragsschluss auf einem dauerhaften Datenträger (zum Beispiel per E-Mail) zur Verfügung stellen. Interne Belege oder Handelsregisterauszüge ersetzen das nicht.",
    "id": 466
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Onlinehändler beschließt, den Prozess der Bestandsführung zu automatisieren. Welche Kennzahl eignet sich, um später den Erfolg bei der Verfügbarkeit zu messen?",
    "options": {
      "A": "Die Eigenkapitalrentabilität des gesamten Unternehmens.",
      "B": "Die Lieferbereitschaft, also der Anteil sofort lieferbarer Aufträge.",
      "C": "Die durchschnittliche Retourenquote im Verhältnis zum Umsatz der Produktkategorie.",
      "D": "Die durchschnittliche Dauer bis zur Bearbeitung einer Kundenanfrage im Service."
    },
    "answer": "B",
    "explanation": "Die Lieferbereitschaft misst, wie viele Bestellungen sofort aus dem Lager bedient werden können. Sie bezieht sich direkt auf den Bestandsprozess. Eigenkapitalrentabilität, Retourenquote und Servicezeiten bilden andere Bereiche ab.",
    "id": 467
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Team entwirft den Prozess 'Neukundenbestellung' und legt fest, wer wann welchen Schritt verantwortet. Welche Darstellungsform zeigt Zuständigkeiten besonders klar?",
    "options": {
      "A": "Eine Portfolio-Matrix mit den Achsen Marktanteil und Marktwachstum für alle Geschäftsfelder.",
      "B": "Ein Swimlane-Diagramm mit je einer Bahn pro Abteilung oder Rolle.",
      "C": "Ein Ishikawa-Diagramm der Ursachen für Retouren.",
      "D": "Ein Histogramm der Bestellwerte nach Preisklassen."
    },
    "answer": "B",
    "explanation": "In einem Swimlane-Diagramm steht jede Rolle in einer eigenen Bahn, so werden Übergaben sichtbar. Das Histogramm zeigt Häufigkeiten, die Portfolio-Matrix strategische Positionen, das Ishikawa-Diagramm Fehlerursachen.",
    "id": 468
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welche Aussage zur Mängelhaftung im Onlinehandel gegenüber Verbrauchern trifft zu?",
    "options": {
      "A": "Die gesetzliche Verjährung der Mängelrechte beträgt bei neuen Sachen vierzehn Tage ab Bestelleingang.",
      "B": "Die gesetzliche Verjährung der Mängelrechte entfällt bei neuen Sachen, wenn per Paketdienst versendet wurde.",
      "C": "Die gesetzliche Verjährung der Mängelrechte beträgt bei neuen Sachen zwei Jahre ab Ablieferung.",
      "D": "Die gesetzliche Verjährung der Mängelrechte beträgt bei neuen Sachen zehn Jahre ab Vertragsschluss."
    },
    "answer": "C",
    "explanation": "Nach § 438 BGB verjähren Mängelansprüche bei beweglichen neuen Sachen in zwei Jahren ab Ablieferung. Vierzehn Tage betrifft das Widerrufsrecht, und der Versandweg hat auf die Haftung keinen Einfluss.",
    "id": 469
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Mitarbeiter findet im Prozess 'Wareneingang' regelmäßig Fehler bei der Mengenprüfung. Welche Maßnahme gehört zum kontinuierlichen Verbesserungsprozess?",
    "options": {
      "A": "Die Fehler als Einzelfälle behandeln und jeweils den betroffenen Lieferschein korrigieren.",
      "B": "Die Prüfung vom Wareneingang in den Versand verlagern und die Mengen dort kontrollieren.",
      "C": "Die Ursachen analysieren, Standard anpassen und die Wirkung nach der Umstellung messen.",
      "D": "Eine zusätzliche Kontrolle einführen, ohne die Fehlerursachen zu untersuchen oder die Wirkung zu messen."
    },
    "answer": "C",
    "explanation": "KVP bedeutet, Fehlerursachen zu analysieren, Abläufe zu verbessern und die Wirkung zu prüfen. Einzelkorrekturen, Verlagerung der Prüfung oder zusätzliche Kontrollen beseitigen Ursachen nicht.",
    "id": 470
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Shop expandiert nach Österreich und liefert dorthin. Welche Prozessanpassung ist für die Vertragsanbahnung wichtig?",
    "options": {
      "A": "Der Händler muss in Österreich eine Niederlassung gründen, bevor er Verbraucher beliefern darf.",
      "B": "Die deutsche Widerrufsbelehrung wird beibehalten, da das EU-Recht die Fristen einheitlich regelt.",
      "C": "Die deutsche Umsatzsteuer wird bei Lieferungen an Verbraucher in das EU-Ausland nicht mehr berechnet und nicht gemeldet.",
      "D": "Informationspflichten, Preisangaben und Widerrufsbelehrung müssen auch dem österreichischen Recht entsprechen."
    },
    "answer": "D",
    "explanation": "Bei Ausrichtung auf einen Mitgliedstaat gelten die zwingenden Verbraucherschutzvorschriften des Zielstaats. Das EU-Recht ist nur teilweise vereinheitlicht. Steuern entfallen im B2C-Geschäft nicht automatisch.",
    "id": 471
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welche Folge hat es, wenn der Händler den Verbraucher nicht ordnungsgemäß über das Widerrufsrecht belehrt?",
    "options": {
      "A": "Der Verbraucher erhält einen Anspruch auf Preisnachlass von zehn Prozent des Kaufpreises als Ausgleich.",
      "B": "Die Widerrufsfrist beginnt nicht, sie endet spätestens zwölf Monate und vierzehn Tage nach dem Fristbeginn.",
      "C": "Der Kaufvertrag ist von Anfang an nichtig, der Verbraucher kann die Ware behalten und muss nichts zahlen.",
      "D": "Die Widerrufsfrist beginnt mit der Belehrung, verkürzt sich aber auf sieben Tage nach der Lieferung der Ware."
    },
    "answer": "B",
    "explanation": "Ohne ordnungsgemäße Belehrung läuft die Frist nicht an und erlischt nach § 356 Abs. 3 BGB spätestens zwölf Monate und vierzehn Tage nach dem regulären Fristbeginn. Der Vertrag bleibt wirksam.",
    "id": 472
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Eine Händlerin bietet bestellte Ware auch zum Abholen im Laden an. Welche Gestaltung der Prozesskette ist dafür typisch?",
    "options": {
      "A": "Click and Collect, bei dem online bestellt und im stationären Geschäft abgeholt wird.",
      "B": "Showrooming, bei dem im Laden beraten und anschließend woanders online bestellt wird.",
      "C": "Ship from Store, bei dem der Laden die Bestellung per Paket an den Kunden versendet.",
      "D": "Dropshipping, bei dem der Lieferant die Ware direkt an den Kunden versendet."
    },
    "answer": "A",
    "explanation": "Click and Collect verbindet Onlinebestellung mit Abholung vor Ort und ist ein typischer Omnichannel-Prozess. Showrooming, Ship from Store und Dropshipping haben andere Bedeutung.",
    "id": 473
  },
  {
    "domain": "prozesse_vertrag",
    "question": "In der Prozessbewertung werden Kosten verglichen: Variante X kostet 3,20 Euro je Sendung bei 12.000 Sendungen im Jahr, Variante Y hat Fixkosten von 18.000 Euro und 1,60 Euro je Sendung. Welche Variante ist günstiger?",
    "options": {
      "A": "Variante Y, denn sie kostet 37.200 Euro gegenüber 38.400 Euro bei Variante X.",
      "B": "Beide sind gleich teuer, weil sich Fixkosten und variable Kosten ausgleichen.",
      "C": "Variante Y, denn sie kostet 19.200 Euro gegenüber 38.400 Euro bei Variante X.",
      "D": "Variante X, denn sie kostet 38.400 Euro gegenüber 40.000 Euro bei Variante Y."
    },
    "answer": "A",
    "explanation": "Variante X: 12.000 mal 3,20 gleich 38.400 Euro. Variante Y: 18.000 plus 12.000 mal 1,60 gleich 18.000 plus 19.200 gleich 37.200 Euro. Y ist um 1.200 Euro günstiger.",
    "id": 474
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler plant, ein neues Shopsystem einzuführen. Vor der Auswahl legt er fest, welche Funktionen zwingend, wünschenswert oder unnötig sind. Wie heißt das Dokument, das diese Anforderungen beschreibt?",
    "options": {
      "A": "Lastenheft, das die Anforderungen des Auftraggebers an die Lösung festhält.",
      "B": "Angebot, in dem der Dienstleister die Preise für die geplante Systemeinführung nennt.",
      "C": "Prozesshandbuch, das die Abläufe des laufenden Shopbetriebs schrittweise beschreibt.",
      "D": "Pflichtenheft, das der Dienstleister nach der Ausschreibung zur Umsetzung der Lösung erstellt."
    },
    "answer": "A",
    "explanation": "Das Lastenheft beschreibt, was der Auftraggeber will. Das Pflichtenheft entsteht danach beim Auftragnehmer und beschreibt, wie die Anforderungen umgesetzt werden. Angebot und Prozesshandbuch beschreiben nicht die Anforderungen des Auftraggebers.",
    "id": 475
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Shop berechnet Prozesskosten für die Bearbeitung einer Retoure. Pro Monat fallen 6.000 Euro Personalkosten für diesen Prozess an, bearbeitet werden 800 Retouren. Wie hoch ist der Prozesskostensatz je Retoure?",
    "options": {
      "A": "7,50 Euro je Retoure.",
      "B": "75,00 Euro je Retoure.",
      "C": "6,00 Euro je Retoure.",
      "D": "0,13 Euro je Retoure."
    },
    "answer": "A",
    "explanation": "Prozesskostensatz gleich Prozesskosten geteilt durch Prozessmenge: 6.000 durch 800 gleich 7,50 Euro. Die anderen Werte entstehen durch Rechen- oder Stellenfehler.",
    "id": 476
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welche Information muss der Händler im Bestellprozess nach der Preisangabenverordnung (PAngV) bei einem Verbraucherangebot angeben?",
    "options": {
      "A": "Den Preis ohne Versandkosten, die dem Kunden erst nach der Bestellung mitgeteilt werden.",
      "B": "Den Nettopreis, wobei die Umsatzsteuer erst auf der Rechnung ausgewiesen wird.",
      "C": "Den Listenpreis des Herstellers, auch wenn der Shop einen niedrigeren Preis verlangt.",
      "D": "Den Gesamtpreis einschließlich Umsatzsteuer und sonstiger Preisbestandteile."
    },
    "answer": "D",
    "explanation": "Gegenüber Verbrauchern sind Gesamtpreise anzugeben, also inklusive Umsatzsteuer. Versandkosten müssen nach § 6 PAngV zusätzlich genannt werden, bevor der Kunde bestellt. Nettopreise sind nur im B2B-Geschäft zulässig.",
    "id": 477
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Onlinehändler überlegt, einen Teil der Kundenbetreuung auszulagern. Welcher Nachteil ist mit Outsourcing typischerweise verbunden?",
    "options": {
      "A": "Wegfall der Haftung des Händlers gegenüber Kunden für Fehler des Dienstleisters.",
      "B": "Geringere direkte Kontrolle über Qualität und Kundenkontakt sowie Abhängigkeit vom Partner.",
      "C": "Höhere Lohnnebenkosten, weil die ausgelagerten Beschäftigten beim Händler angestellt bleiben.",
      "D": "Höhere Fixkosten, weil der Händler zusätzliche Mitarbeiter einstellen und Büroflächen anmieten muss."
    },
    "answer": "B",
    "explanation": "Outsourcing macht Kosten variabler, bringt aber Abhängigkeit und weniger Kontrolle. Die Haftung gegenüber Kunden bleibt beim Händler, und die Beschäftigten wechseln zum Dienstleister.",
    "id": 478
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Shop verwendet das Feld 'Kaufen' auf dem Button, weil das kürzer wirkt. Der Bestellvorgang führt aber direkt zu einer zahlungspflichtigen Bestellung. Welche Folge hat das nach § 312j Abs. 4 BGB?",
    "options": {
      "A": "Der Vertrag ist wirksam, der Händler muss aber ein Bußgeld an die zuständige Aufsichtsbehörde zahlen.",
      "B": "Der Vertrag kommt nicht zustande, wenn die Button-Beschriftung nicht eindeutig auf die Zahlungspflicht hinweist.",
      "C": "Der Vertrag ist wirksam, und der Kunde kann den Kaufpreis um die fehlende Kennzeichnung mindern.",
      "D": "Der Vertrag kommt bei Händlern mit Sitz in anderen EU-Staaten nicht zustande, bei deutschen schon."
    },
    "answer": "B",
    "explanation": "Wird die Pflicht zur eindeutigen Beschriftung verletzt, kommt der Vertrag nach § 312j Abs. 4 BGB nicht zustande. Es genügt also nicht, dass lediglich ein Bußgeld droht.",
    "id": 479
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Online-Marktplatz vermittelt Verkäufe von Drittanbietern. Wer ist bei einem Kauf auf dem Marktplatz regelmäßig Vertragspartner des Verbrauchers?",
    "options": {
      "A": "Der Paketdienst, der die Ware beim Kunden ausliefert und den Versand organisiert.",
      "B": "Der Betreiber des Marktplatzes, weil er die Plattform bereitstellt und zahlt.",
      "C": "Der Drittanbieter, der den Artikel auf dem Marktplatz eingestellt hat.",
      "D": "Der Zahlungsdienstleister, der das Geld vom Kunden einzieht und weiterleitet."
    },
    "answer": "C",
    "explanation": "Auf Marktplätzen schließt der Kunde den Kaufvertrag in der Regel mit dem Anbieter. Der Betreiber ist Vermittler, es sei denn, er tritt ausdrücklich selbst als Verkäufer auf.",
    "id": 480
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler will die Lieferzeit im Prozess verkürzen und analysiert die Wartezeit zwischen Zahlungseingang und Versand. Mit welchem Werkzeug lassen sich Ursachen von Verzögerungen systematisch sammeln?",
    "options": {
      "A": "Mit einer Lebenszyklusanalyse der Produkte im Sortiment.",
      "B": "Mit einer SWOT-Analyse der Wettbewerber im Ausland.",
      "C": "Mit einer Break-even-Analyse für das gesamte Sortiment.",
      "D": "Mit einem Ursache-Wirkungs-Diagramm nach Ishikawa."
    },
    "answer": "D",
    "explanation": "Das Ishikawa-Diagramm ordnet mögliche Ursachen nach Kategorien wie Mensch, Maschine, Methode und Material. Break-even, SWOT und Lebenszyklus beantworten andere Fragen.",
    "id": 481
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler bietet einen individuell nach Kundenwunsch gravierten Schlüsselanhänger an. Kann der Kunde diesen Kauf widerrufen?",
    "options": {
      "A": "Nein, das Widerrufsrecht entfällt bei Waren, die nach Kundenspezifikation angefertigt werden.",
      "B": "Ja, das Widerrufsrecht besteht bei Waren, die der Händler nach Kundenwunsch bearbeitet und graviert hat.",
      "C": "Nein, weil Schmuckwaren nach den Regeln des Fernabsatzes nicht zurückgegeben werden dürfen.",
      "D": "Ja, jedoch verkürzt sich die Frist bei gravierten Waren auf drei Tage nach der Bestellung."
    },
    "answer": "A",
    "explanation": "§ 312g Abs. 2 BGB nimmt Waren aus, die nach Kundenspezifikation angefertigt werden oder eindeutig auf persönliche Bedürfnisse zugeschnitten sind. Eine Ausnahme für Schmuck als Produktgruppe gibt es nicht.",
    "id": 482
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Bei einem Streaming-Abonnement beginnt der Dienst auf ausdrücklichen Wunsch des Kunden schon am ersten Tag. Welche Folge hat das für ein späteres Widerrufsrecht?",
    "options": {
      "A": "Der Widerruf ist ausgeschlossen, solange der Dienst läuft.",
      "B": "Der Kunde muss den Widerruf schriftlich per Einschreiben erklären, sonst ist er unwirksam.",
      "C": "Bei Widerruf muss der Kunde Wertersatz für die bis dahin erbrachte Leistung zahlen.",
      "D": "Der Händler muss die volle Summe zurückzahlen, ohne Abzug."
    },
    "answer": "C",
    "explanation": "Wer verlangt, dass die Leistung vor Ablauf der Widerrufsfrist beginnt, schuldet bei Widerruf einen anteiligen Wertersatz nach § 357a BGB. Ein Ausschluss besteht nur bei vollständig erbrachter Leistung mit Zustimmung und Kenntnis.",
    "id": 483
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Wie wirkt sich die Mehrwertsteuer im Rechnungsprozess aus: Ein Artikel kostet netto 80 Euro, der Steuersatz beträgt 19 Prozent. Wie hoch ist der Bruttopreis?",
    "options": {
      "A": "96,00 Euro.",
      "B": "99,00 Euro.",
      "C": "64,80 Euro.",
      "D": "95,20 Euro."
    },
    "answer": "D",
    "explanation": "Bruttopreis gleich Nettopreis mal 1,19: 80 mal 1,19 gleich 95,20 Euro. Die anderen Werte ergeben sich aus falschen Rechenwegen.",
    "id": 484
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler führt für Rückläufer eine Wareneingangsprüfung ein. Welche Aufgabe gehört in diesen Prozess?",
    "options": {
      "A": "Zustand prüfen, Ware freigeben oder aussondern und Gutschrift auslösen.",
      "B": "Ware sofort wieder einlagern und die Gutschrift ohne Prüfung auslösen.",
      "C": "Den Zustand prüfen, die Ware aber unabhängig vom Ergebnis zurück an den Lieferanten senden.",
      "D": "Die Ware entsorgen und den Preis nach Rücksprache mit dem Hersteller erstatten."
    },
    "answer": "A",
    "explanation": "Nach der Prüfung wird entschieden, ob die Ware wieder verkaufsfähig ist, aufgearbeitet oder entsorgt wird, und die Erstattung ausgelöst. Ungeprüfte Gutschriften und Wiedereinlagerung bergen Qualitätsrisiken.",
    "id": 485
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Onlineshop hat einen Kunden, der nach Lieferung behauptet, die Ware nie erhalten zu haben. Wer trägt beim Versendungskauf an Verbraucher die Beweislast für die Ablieferung?",
    "options": {
      "A": "Der Händler muss die erfolgte Ablieferung beweisen.",
      "B": "Der Paketdienst muss gegenüber dem Verbraucher haften.",
      "C": "Der Verbraucher muss den Nichterhalt eindeutig belegen.",
      "D": "Beide Parteien teilen die Beweislast zu gleichen Teilen."
    },
    "answer": "A",
    "explanation": "Der Händler trägt das Transportrisiko bis zur Ablieferung und muss den Zugang beweisen, etwa durch Sendungsverfolgung mit Quittung. Eine Teilung der Beweislast sieht das Gesetz nicht vor.",
    "id": 486
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welche Kennzahl beschreibt den Anteil der Bestellungen, die ohne Nachbearbeitung durch alle Prozessschritte laufen?",
    "options": {
      "A": "Die Eigenkapitalquote laut Bilanz am Ende des Geschäftsjahres im Unternehmen.",
      "B": "Der Anteil der Neukunden am Gesamtumsatz im betrachteten Geschäftsjahr des Shops.",
      "C": "Die durchschnittliche Zahl der Seitenaufrufe pro Besuch im Onlineshop.",
      "D": "Die First-Pass-Yield-Rate beziehungsweise Prozessdurchlaufquote ohne Nacharbeit."
    },
    "answer": "D",
    "explanation": "Die First-Pass-Yield misst den Anteil fehlerfreier Durchläufe. Eigenkapitalquote, Seitenaufrufe und Neukundenanteil beschreiben andere Größen.",
    "id": 487
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler will Lieferantenausfälle absichern. Welche Maßnahme senkt das Beschaffungsrisiko am direktesten?",
    "options": {
      "A": "Eine Vorauszahlung der Bestellungen des Folgejahres an den bisherigen Lieferanten.",
      "B": "Ein Wechsel auf den günstigsten Lieferanten bei jeder einzelnen Bestellung.",
      "C": "Ein zweiter Lieferant für kritische Artikel und ein Sicherheitsbestand.",
      "D": "Eine Erhöhung der Werbeausgaben im Suchmaschinenmarketing, um mehr Nachfrage zu erzeugen."
    },
    "answer": "C",
    "explanation": "Mehrfachlieferanten und Sicherheitsbestände verringern die Abhängigkeit von einem Anbieter. Vorauszahlungen, ständige Lieferantenwechsel und Werbebudget senken das Ausfallrisiko nicht.",
    "id": 488
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Eine Shopbetreiberin gestaltet ihre Datenschutzerklärung als Teil der Vertragsanbahnung. Wann müssen Betroffene nach Art. 13 DSGVO informiert werden?",
    "options": {
      "A": "Erst auf schriftliche Anfrage des Kunden, die er per Post an den Shop richtet.",
      "B": "Erst nach Ablauf der Widerrufsfrist.",
      "C": "Bei der Erhebung der personenbezogenen Daten.",
      "D": "Erst nach Zahlungseingang auf dem Konto."
    },
    "answer": "C",
    "explanation": "Die Informationspflicht nach Art. 13 DSGVO gilt zum Zeitpunkt der Erhebung, im Shop also vor oder beim Bestellvorgang. Spätere Informationen genügen nicht.",
    "id": 489
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler bestätigt eine Bestellung per E-Mail und stellt fest, dass der Preis auf der Produktseite durch einen Systemfehler 4,90 statt 49,00 Euro betrug. Was kommt nach dem BGB in Betracht?",
    "options": {
      "A": "Eine Anfechtung wegen Erklärungsirrtums, die unverzüglich erklärt werden muss.",
      "B": "Eine Preisanpassung durch das Shopsystem, die dem Kunden erst nach der Lieferung mitgeteilt wird.",
      "C": "Ein Widerruf des Händlers, den er innerhalb von vierzehn Tagen erklären darf.",
      "D": "Eine Kündigung des Händlers, die den Vertrag rückwirkend aufhebt."
    },
    "answer": "A",
    "explanation": "Ein Irrtum bei der Erklärung kann nach § 119 BGB angefochten werden. Die Anfechtung muss unverzüglich erfolgen, und der Händler kann zum Schadensersatz verpflichtet sein. Ein einseitiges Widerrufsrecht des Händlers besteht nicht.",
    "id": 490
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welcher Prozess gehört zum Bereich der Reverse Logistics?",
    "options": {
      "A": "Die Belieferung der Kunden mit Neuware vom Zentrallager.",
      "B": "Die Rücknahme, Prüfung und Wiederaufbereitung von Retouren.",
      "C": "Die Zusammenführung von Teillieferungen im Zentrallager.",
      "D": "Die Auswahl der günstigsten Frachtführer für Ausgangssendungen."
    },
    "answer": "B",
    "explanation": "Reverse Logistics umfasst Warenrückfluss: Retoure, Prüfung, Wiederverkauf, Reparatur oder Entsorgung. Neuwarenversand, Bündelung von Teillieferungen und Frachtführerwahl gehören nicht dazu.",
    "id": 491
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler dokumentiert seine Prozesse nach einer Norm und verbessert sie regelmäßig. Welche Rolle hat das interne Audit dabei?",
    "options": {
      "A": "Es zertifiziert das Unternehmen selbst und stellt das Zertifikat nach Abschluss aus.",
      "B": "Es setzt die Prozessziele fest und gibt sie der Geschäftsführung verbindlich vor.",
      "C": "Es übernimmt die gesetzliche Betriebsprüfung durch das Finanzamt anstelle der Behörde.",
      "D": "Es prüft, ob Abläufe den Vorgaben entsprechen, und liefert Hinweise für Verbesserungen."
    },
    "answer": "D",
    "explanation": "Interne Audits sind ein Instrument des Qualitätsmanagements zur Überprüfung der Prozesse. Sie ersetzen weder die Betriebsprüfung noch eine Zertifizierung durch externe Stellen.",
    "id": 492
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Shop verkauft Elektrogeräte und muss Rücknahmepflichten beachten. Welches Gesetz regelt die Rücknahme und Entsorgung von Altgeräten?",
    "options": {
      "A": "Das Verpackungsgesetz (VerpackG) für Versandverpackungen.",
      "B": "Das Elektro- und Elektronikgerätegesetz (ElektroG).",
      "C": "Das Batteriegesetz (BattG) für Altbatterien und Akkus.",
      "D": "Die Produktsicherheitsverordnung der EU (GPSR)."
    },
    "answer": "B",
    "explanation": "Das ElektroG regelt Registrierung, Rücknahme und Entsorgung von Elektroaltgeräten. Die anderen genannten Gesetze betreffen andere Themen.",
    "id": 493
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Team plant die Kapazität im Versand für die Vorweihnachtszeit. Im Normalbetrieb werden 500 Pakete pro Tag mit 4 Mitarbeitern versendet. Wie viele Mitarbeiter braucht es bei 1.250 Paketen pro Tag bei gleicher Leistung je Person?",
    "options": {
      "A": "8 Mitarbeiter.",
      "B": "10 Mitarbeiter.",
      "C": "12,5 Mitarbeiter.",
      "D": "5 Mitarbeiter."
    },
    "answer": "B",
    "explanation": "Je Mitarbeiter werden 125 Pakete täglich versendet (500 durch 4). Für 1.250 Pakete sind 10 Mitarbeiter nötig. Fünf oder acht Mitarbeiter reichen rechnerisch nicht.",
    "id": 494
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welche Aussage zum Vertragsschluss per E-Mail außerhalb des Shops ist richtig?",
    "options": {
      "A": "Ein E-Mail-Vertrag wird erst wirksam, wenn der Händler die Bestellung in Textform bestätigt und der Kunde zurückschreibt.",
      "B": "Bei E-Mail-Bestellungen gelten die Verbraucherschutzvorschriften des Fernabsatzes nicht, weil der Händler keinen Webshop betreibt.",
      "C": "Auch bei Bestellung per E-Mail gelten Fernabsatzvorschriften, sofern der Vertrag ausschließlich über Fernkommunikationsmittel zustande kommt.",
      "D": "E-Mail-Verträge sind ohne eigenhändige Unterschrift des Verbrauchers nach dem Bürgerlichen Gesetzbuch unwirksam."
    },
    "answer": "C",
    "explanation": "Fernabsatzverträge entstehen ausschließlich über Fernkommunikationsmittel wie E-Mail oder Telefon. Die Formfreiheit im Kaufrecht erlaubt formlose Verträge.",
    "id": 495
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Eine Händlerin will die Prozessqualität im Kundenservice messen. Welche Kennzahl ist dafür geeignet?",
    "options": {
      "A": "Die durchschnittliche Lagerdauer der Ware bis zum Verkauf.",
      "B": "Die Zahl der Neukunden im Verhältnis zu den Werbeausgaben.",
      "C": "Der Anteil der Kunden, die einen Newsletter abonniert haben.",
      "D": "Die durchschnittliche Bearbeitungszeit bis zur ersten Antwort."
    },
    "answer": "D",
    "explanation": "Die Zeit bis zur ersten Antwort zeigt Servicequalität direkt. Lagerdauer, Neukundenzahl und Newsletter-Anteil sagen darüber nichts aus.",
    "id": 496
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Händler stellt auf Bestellbestätigung per E-Mail um. Welche Angabe muss der Kunde nach § 312i BGB unverzüglich erhalten?",
    "options": {
      "A": "Eine Bestätigung des Zugangs der Bestellung auf elektronischem Weg.",
      "B": "Eine verbindliche Zusage des Liefertermins mit Konventionalstrafe bei Verzug.",
      "C": "Eine Rechnung mit ausgewiesener Umsatzsteuer vor dem Versand der Ware.",
      "D": "Eine Widerrufsbelehrung in Papierform per Post vor Vertragsschluss."
    },
    "answer": "A",
    "explanation": "Nach § 312i Abs. 1 Nr. 3 BGB muss der Eingang der Bestellung unverzüglich auf elektronischem Weg bestätigt werden. Die anderen Angaben sind nicht vorgesehen.",
    "id": 497
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welche Aufgabe gehört zur Gestaltung eines Bestellprozesses, der Verbraucher vor Fehleingaben schützen soll?",
    "options": {
      "A": "Die Möglichkeit, Eingabefehler vor Abgabe der Bestellung zu erkennen und zu berichtigen.",
      "B": "Eine Rückfrage per Telefon bei jeder Bestellung, bevor der Vertrag zustande kommt.",
      "C": "Eine Bestätigung der Eingaben erst nach dem Versand der Ware per E-Mail.",
      "D": "Die Sperrung der Änderungsfunktion für Adressdaten nach der Anmeldung des Kunden."
    },
    "answer": "A",
    "explanation": "§ 312i BGB verlangt angemessene technische Mittel zur Erkennung und Berichtigung von Eingabefehlern vor Bestellabgabe. Telefonrückfragen, späte Bestätigungen oder Sperrungen sind nicht gefordert.",
    "id": 498
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Online-Händler will die Kosten pro Auftrag senken und analysiert, welche Prozessschritte keinen Kundennutzen stiften. Wie bezeichnet man solche Schritte im Lean Management?",
    "options": {
      "A": "Kernkompetenz, die an einen Dienstleister ausgelagert werden soll.",
      "B": "Verschwendung (Muda), die reduziert oder beseitigt werden soll.",
      "C": "Engpass, der bei der Verbesserung zuerst behandelt werden soll.",
      "D": "Wertschöpfung, die ausgebaut werden soll, weil sie dem Kunden Nutzen bringt."
    },
    "answer": "B",
    "explanation": "Im Lean-Ansatz sind Tätigkeiten ohne Kundennutzen Verschwendung. Sie werden verringert, damit Prozesse schlanker und günstiger werden.",
    "id": 499
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Eine Marke will neue Vertriebswege erschließen und prüft Prozessanforderungen für den Direktvertrieb über einen eigenen Shop. Welche Aufgabe kommt neu auf das Unternehmen zu?",
    "options": {
      "A": "Die Übernahme der Lagerhaltung durch die bisherigen Großhändler des Unternehmens.",
      "B": "Die Auslagerung der Kundenansprache an den bisherigen Handelspartner.",
      "C": "Der Aufbau eigener Prozesse für Zahlungsabwicklung, Versand und Retouren.",
      "D": "Der Verzicht auf Retourenprozesse, weil Direktkunden keine Rückgaberechte haben."
    },
    "answer": "C",
    "explanation": "Beim Direktvertrieb übernimmt die Marke Aufgaben des Händlers selbst. Das erfordert Prozesse für Zahlung, Lagerung, Versand und Retourenabwicklung.",
    "id": 500
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Bei einer Prozessanalyse zeigt sich, dass ein Schritt 12 Minuten dauert und alle anderen Schritte je 5 Minuten. Der Prozess hat fünf Schritte hintereinander. Welche Gesamtdurchlaufzeit ergibt sich, und welcher Schritt ist der Engpass?",
    "options": {
      "A": "17 Minuten Durchlaufzeit, der 12-Minuten-Schritt ist der Engpass.",
      "B": "37 Minuten Durchlaufzeit, der 12-Minuten-Schritt ist der Engpass.",
      "C": "32 Minuten Durchlaufzeit, der 12-Minuten-Schritt ist der Engpass.",
      "D": "32 Minuten Durchlaufzeit, einer der 5-Minuten-Schritte ist der Engpass."
    },
    "answer": "C",
    "explanation": "Vier Schritte mal 5 Minuten plus ein Schritt mit 12 Minuten ergibt 32 Minuten. Der längste Schritt bestimmt die Taktzeit und ist damit der Engpass.",
    "id": 501
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Ein Shopbetreiber überlegt, den Widerrufsbutton nach dem neuen EU-Recht umzusetzen. Welche Grundidee steht dahinter?",
    "options": {
      "A": "Der Widerruf soll künftig telefonisch beim Kundenservice des Händlers erklärt werden.",
      "B": "Verbraucher sollen den Widerruf online ebenso einfach erklären können wie die Bestellung.",
      "C": "Der Händler soll Widerrufe per Brief mit eigenhändiger Unterschrift entgegennehmen.",
      "D": "Die Widerrufsfrist soll bei Onlinebestellungen auf sieben Tage verkürzt werden."
    },
    "answer": "B",
    "explanation": "Die Regelung zielt auf einen leicht erreichbaren Widerrufsweg im Onlineshop. Ein Ausschluss oder eine Fristverkürzung ist nicht gewollt.",
    "id": 502
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welche Folge hat die Verwendung unwirksamer AGB-Klauseln im Shop?",
    "options": {
      "A": "Der gesamte Vertrag wird nichtig, und der Händler muss die gelieferte Ware zurücknehmen.",
      "B": "Der Händler muss die Klausel streichen und den betroffenen Kunden einen Rabatt gewähren.",
      "C": "Die Klauseln sind unwirksam, es gilt stattdessen die gesetzliche Regelung, und es drohen Abmahnungen.",
      "D": "Die Klauseln bleiben wirksam, sofern der Kunde ihnen nach Vertragsschluss nicht widerspricht."
    },
    "answer": "C",
    "explanation": "Unwirksame AGB-Klauseln entfallen nach § 306 BGB, und an ihre Stelle tritt das Gesetz. Wettbewerber können abmahnen. Schweigen des Kunden heilt die Unwirksamkeit nicht.",
    "id": 503
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welche Aufgabe hat die Prozessverantwortliche (Process Owner)?",
    "options": {
      "A": "Sie legt die Produktpreise des Sortiments fest und passt sie jährlich an die Konkurrenz an.",
      "B": "Sie führt die Buchhaltung des Unternehmens und erstellt den Jahresabschluss selbstständig.",
      "C": "Sie verantwortet Ziele, Leistung und Weiterentwicklung eines Prozesses von Anfang bis Ende.",
      "D": "Sie übernimmt für die Geschäftsführung die Personalentscheidungen im gesamten Unternehmen."
    },
    "answer": "C",
    "explanation": "Der Process Owner sorgt für Zielerreichung, Dokumentation und Verbesserung eines Prozesses über Abteilungsgrenzen hinweg.",
    "id": 504
  },
  {
    "domain": "prozesse_vertrag",
    "question": "Welche Prozessentscheidung gehört typischerweise zum Qualitätsmanagement beim Wareneingang?",
    "options": {
      "A": "Die Festlegung von Stichprobenumfang und Annahmekriterien für gelieferte Ware.",
      "B": "Die Auswahl des Zahlungsdienstleisters für Kundenbestellungen im Shop.",
      "C": "Die Planung der Versandrouten für die Auslieferung an die Endkunden.",
      "D": "Die Gestaltung der Produktseiten und der Produktfotos im Webshop."
    },
    "answer": "A",
    "explanation": "Wareneingangskontrollen arbeiten mit Stichproben und klaren Kriterien, damit Qualitätsmängel früh erkannt werden. Die anderen Aufgaben gehören nicht zum Wareneingang.",
    "id": 505
  },
  {
    "domain": "recht_ecommerce",
    "question": "Eine Kundin bestellt am 2. März 2026 Laufschuhe im Webshop. Das Paket wird am 10. März 2026 zugestellt, die Widerrufsbelehrung war korrekt. Wann endet die Widerrufsfrist?",
    "options": {
      "A": "Am 31. März 2026, weil die Frist einen vollen Monat beträgt.",
      "B": "Am 16. März 2026, weil die Frist mit der Bestellung beginnt.",
      "C": "Am 7. April 2026, weil die Frist 28 Tage nach Lieferung läuft.",
      "D": "Am 24. März 2026, weil die Frist mit Erhalt beginnt."
    },
    "answer": "D",
    "explanation": "Die Widerrufsfrist beträgt 14 Tage und beginnt beim Warenkauf nicht mit der Bestellung, sondern mit dem Erhalt der Ware. Vom 10. März an gerechnet endet sie am 24. März 2026. Eine Frist von einem Monat oder 28 Tagen sieht das Gesetz nicht vor.",
    "id": 506
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Kunde bestellt in einer einzigen Bestellung drei Gartenmöbel, die in drei getrennten Sendungen an verschiedenen Tagen geliefert werden. Wann beginnt die Widerrufsfrist für die gesamte Bestellung?",
    "options": {
      "A": "Mit dem Erhalt der ersten Teilsendung dieser Bestellung.",
      "B": "Für jede Teilsendung gesondert, ohne Bezug zur Gesamtbestellung.",
      "C": "Mit dem Erhalt der letzten Teilsendung dieser Bestellung.",
      "D": "Mit dem Tag der Rechnungsstellung durch den Händler."
    },
    "answer": "C",
    "explanation": "Bei mehreren Waren, die einheitlich bestellt und getrennt geliefert werden, beginnt die Frist erst mit dem Erhalt der letzten Ware. Der Händler kann den Beginn weder auf die erste Lieferung noch auf das Rechnungsdatum vorverlegen.",
    "id": 507
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Händler hat in seinem Shop nie über das Widerrufsrecht belehrt. Nach welcher Zeit erlischt das Widerrufsrecht des Verbrauchers spätestens bei einem Warenkauf?",
    "options": {
      "A": "Zwölf Monate und 14 Tage nach Erhalt der Ware.",
      "B": "Drei Jahre nach dem Ende des Kalenderjahres.",
      "C": "Genau 14 Tage nach dem Erhalt der Ware.",
      "D": "Sechs Monate nach dem Tag des Vertragsschlusses."
    },
    "answer": "A",
    "explanation": "Fehlt die Belehrung, beginnt die normale 14-Tage-Frist gar nicht zu laufen. Das Widerrufsrecht erlischt aber spätestens zwölf Monate und 14 Tage nach dem gesetzlich bestimmten Fristbeginn. Die dreijährige Regelverjährung ist hier nicht einschlägig.",
    "id": 508
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Verbraucher widerruft den Kauf eines Sofas fristgerecht. In der Widerrufsbelehrung stand klar, dass er die Kosten der Rücksendung trägt. Wer zahlt die Rücksendung?",
    "options": {
      "A": "Der Händler, weil er die Rücksendekosten nach dem Gesetz tragen muss.",
      "B": "Der Paketdienstleister, weil er den Transport durchführt.",
      "C": "Der Verbraucher, weil er vorab darüber informiert wurde.",
      "D": "Beide Parteien teilen die Kosten hälftig untereinander."
    },
    "answer": "C",
    "explanation": "Hat der Unternehmer den Verbraucher vor Vertragsschluss darauf hingewiesen, trägt der Verbraucher die unmittelbaren Kosten der Rücksendung. Fehlt dieser Hinweis, müsste der Händler sie tragen. Eine hälftige Teilung kennt das Gesetz nicht.",
    "id": 509
  },
  {
    "domain": "recht_ecommerce",
    "question": "Eine Kundin bestellt eine Jacke zum Standardversand für 4,90 Euro, wählt aber gegen 12,90 Euro den Expressversand. Sie widerruft. Welche Hinsendekosten muss der Händler erstatten?",
    "options": {
      "A": "Den Differenzbetrag von 8,00 Euro zwischen beiden Versandarten.",
      "B": "Keine Versandkosten, da sie bereits mit der Lieferung verbraucht sind.",
      "C": "Nur die Kosten der Standardlieferung, also 4,90 Euro.",
      "D": "Die vollen Versandkosten des gewählten Express, also 12,90 Euro."
    },
    "answer": "C",
    "explanation": "Der Händler erstattet die Hinsendekosten, aber nur bis zur Höhe der günstigsten Standardlieferung. Wählt der Verbraucher eine teurere Versandart, bleibt er auf den Mehrkosten sitzen. Ganz ohne Erstattung der Hinsendung bleibt er nicht.",
    "id": 510
  },
  {
    "domain": "recht_ecommerce",
    "question": "Der Widerruf eines Verbrauchers geht am 5. Mai beim Händler ein. Die Ware ist noch unterwegs zurück. Was gilt für die Rückzahlung des Kaufpreises?",
    "options": {
      "A": "Erst 30 Tage nach dem Eingang der zurückgesandten Ware beim Händler.",
      "B": "Als Gutschein, wenn der Händler dies in seinen AGB vorsieht.",
      "C": "Binnen 14 Tagen nach Zugang, wobei er bis zum Rückerhalt warten darf.",
      "D": "Am selben Tag, wobei er die Zahlung nicht bis zum Rückerhalt zurückhalten darf."
    },
    "answer": "C",
    "explanation": "Der Kaufpreis ist unverzüglich, spätestens 14 Tage nach Zugang des Widerrufs, zu erstatten. Bei Waren darf der Händler die Rückzahlung aber bis zum Rückerhalt oder bis zum Nachweis der Rücksendung zurückhalten. Ein Zwang zum Gutschein lässt sich per AGB nicht durchsetzen.",
    "id": 511
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop bietet T-Shirts an, die der Kunde mit einem selbst hochgeladenen Foto individuell bedrucken lässt. Was gilt für den Widerruf?",
    "options": {
      "A": "Der Kunde kann widerrufen, muss aber das Bedrucken zusätzlich bezahlen.",
      "B": "Ausgeschlossen, da die Ware nach Kundenspezifikation angefertigt wird.",
      "C": "Der Widerruf ist erlaubt, solange das Foto nicht verwendet wurde.",
      "D": "Das Widerrufsrecht besteht, die Frist beträgt bei Druckwaren sieben Tage."
    },
    "answer": "B",
    "explanation": "Waren, die nach Kundenspezifikation angefertigt werden oder eindeutig auf persönliche Bedürfnisse zugeschnitten sind, sind vom Widerrufsrecht ausgenommen. Eine verkürzte Frist oder eine Zusatzgebühr gibt es dafür nicht.",
    "id": 512
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Kunde bestellt versiegelte Austausch-Aufsteckbürsten für eine elektrische Zahnbürste, entfernt die Folie und will dann widerrufen. Wie ist die Lage?",
    "options": {
      "A": "Der Händler muss die Bürsten zurücknehmen und das Siegel ersetzen.",
      "B": "Das Recht erlischt, da das Siegel einer Hygieneware entfernt wurde.",
      "C": "Der Widerruf ist möglich, wenn die Bürsten defekt waren.",
      "D": "Der Widerruf bleibt möglich, da das Entsiegeln bei Ersatzteilen keine Rolle spielt."
    },
    "answer": "B",
    "explanation": "Versiegelte Waren, die aus Gründen des Gesundheitsschutzes oder der Hygiene nicht zur Rückgabe geeignet sind, sind nach Entsiegelung vom Widerruf ausgeschlossen. Ein Defekt wäre ein Fall der Gewährleistung, nicht des Widerrufs.",
    "id": 513
  },
  {
    "domain": "recht_ecommerce",
    "question": "Für welche der folgenden Online-Bestellungen ist das Widerrufsrecht des Verbrauchers ausgeschlossen?",
    "options": {
      "A": "Eine anprobierte Winterjacke aus dem Bekleidungsshop.",
      "B": "Frisch geschnittene Schnittblumen, die rasch verderben.",
      "C": "Ein Fahrradhelm, den der Kunde zu Hause geprüft hat.",
      "D": "Ein ausgepacktes Smartphone in einwandfreiem Zustand."
    },
    "answer": "B",
    "explanation": "Schnell verderbliche Waren oder solche mit rasch überschrittenem Verfallsdatum sind vom Widerrufsrecht ausgenommen. Kleidung, Elektronik und Schutzausrüstung können dagegen grundsätzlich widerrufen werden.",
    "id": 514
  },
  {
    "domain": "recht_ecommerce",
    "question": "Eine Kundin probiert ein bestelltes Kleid zu Hause an, trägt es kurz im Spiegel und sendet es dann widerrufen zurück. Der Händler will einen Abzug wegen der Anprobe machen. Ist das zulässig?",
    "options": {
      "A": "Ja, wenn die Kundin dabei das Etikett entfernt hat.",
      "B": "Nein, wenn der Händler das Kleid danach weiterverkaufen kann.",
      "C": "Nein, denn Prüfen wie im Laden verursacht keinen Wertverlust.",
      "D": "Ja, die Anprobe berechtigt zu einem pauschalen Abzug von 20 Prozent."
    },
    "answer": "C",
    "explanation": "Der Verbraucher darf die Ware prüfen, wie es im Laden möglich wäre. Ein Wertverlust, der darüber hinausgeht, kann Wertersatz auslösen, die bloße Anprobe aber nicht. Pauschale Abzüge sind nicht vorgesehen.",
    "id": 515
  },
  {
    "domain": "recht_ecommerce",
    "question": "Im Bestellprozess eines Shops steht auf dem letzten Schaltfeld nur 'Weiter'. Der Kunde klickt und erhält eine Bestellbestätigung. Welche Folge hat die fehlende Kennzeichnung?",
    "options": {
      "A": "Der Vertrag ist bei Zahlung per Vorkasse wegen der fehlenden Kennzeichnung unwirksam.",
      "B": "Der Vertrag ist gültig, der Händler zahlt aber ein Bußgeld an die Behörde.",
      "C": "Der Vertrag gilt, der Kunde erhält jedoch eine Widerrufsfrist von 30 Tagen.",
      "D": "Der Vertrag kommt wegen der fehlenden Kennzeichnung nicht zustande."
    },
    "answer": "D",
    "explanation": "Die Button-Lösung verlangt eine Beschriftung wie 'zahlungspflichtig bestellen'. Fehlt sie, kommt der Vertrag nach dem Gesetz nicht zustande. Eine längere Widerrufsfrist ist keine Rechtsfolge dieses Verstoßes.",
    "id": 516
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop versendet direkt nach der Bestellung automatisch die E-Mail 'Wir haben Ihre Bestellung erhalten'. Wie ist diese Nachricht rechtlich einzuordnen?",
    "options": {
      "A": "Als Widerrufsbelehrung, mit der die Widerrufsfrist zu laufen beginnt.",
      "B": "Als bloße Zugangsbestätigung ohne Annahme des Kaufangebots.",
      "C": "Als verbindliche Annahme, mit der der Kaufvertrag sofort entsteht.",
      "D": "Als Lieferbestätigung, die den Versand und den Zustelltermin garantiert."
    },
    "answer": "B",
    "explanation": "Der Händler muss den Eingang der Bestellung unverzüglich bestätigen. Diese automatische Eingangsmail ist in der Regel nur eine Zugangsbestätigung. Erst eine ausdrückliche Auftragsbestätigung oder der Versand nimmt das Angebot des Kunden an.",
    "id": 517
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop zeigt versehentlich ein Notebook für 19,90 statt 1.199,00 Euro. Ein Kunde bestellt, der Händler hat noch keine Annahme erklärt. Was gilt?",
    "options": {
      "A": "Der Händler ist an den Preis gebunden, da die Darstellung ein Angebot ist.",
      "B": "Der Händler muss das Notebook liefern, kann den Vertrag aber später anfechten.",
      "C": "Die Darstellung ist nur eine Einladung, der Händler kann ablehnen.",
      "D": "Der Vertrag besteht, der Händler darf aber den Preis nachträglich erhöhen."
    },
    "answer": "C",
    "explanation": "Die Darstellung im Shop ist eine Aufforderung zur Abgabe von Angeboten. Das Angebot gibt erst der Kunde mit seiner Bestellung ab, und der Händler entscheidet über die Annahme. Solange er nicht angenommen hat, besteht kein Vertrag.",
    "id": 518
  },
  {
    "domain": "recht_ecommerce",
    "question": "Welche Aussage beschreibt einen Fernabsatzvertrag richtig?",
    "options": {
      "A": "Der Vertrag liegt bei Lieferung ins Ausland vor, auch wenn er im Laden entsteht.",
      "B": "Der Vertrag setzt voraus, dass beide Parteien im Ausland sitzen.",
      "C": "Der Vertrag wird mit dem Händler persönlich im Ladengeschäft geschlossen.",
      "D": "Der Vertrag wird nur über Fernkommunikationsmittel geschlossen."
    },
    "answer": "D",
    "explanation": "Ein Fernabsatzvertrag liegt vor, wenn Unternehmer und Verbraucher nur Fernkommunikationsmittel wie Internet, E-Mail oder Telefon nutzen und das Vertriebssystem darauf ausgerichtet ist. Ein Auslandsbezug ist nicht nötig.",
    "id": 519
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein selbständiger Tischler bestellt für seine Werkstatt über einen Webshop eine Bandsäge. Besteht ein gesetzliches Widerrufsrecht für Verbraucher?",
    "options": {
      "A": "Nein, weil Maschinen nach dem Gesetz vom Widerruf ausgenommen sind.",
      "B": "Nein, er handelt überwiegend gewerblich und ist Unternehmer.",
      "C": "Ja, als natürliche Person hat er beim Fernabsatz ein Widerrufsrecht.",
      "D": "Ja, wenn der Kaufpreis der Säge mehr als 500 Euro beträgt."
    },
    "answer": "B",
    "explanation": "Das gesetzliche Widerrufsrecht schützt nur Verbraucher, also Personen, die überwiegend zu privaten Zwecken handeln. Wer für die Werkstatt kauft, ist Unternehmer. Einen Kaufpreis-Schwellenwert gibt es nicht.",
    "id": 520
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Händler verkauft ein gebrauchtes Tablet an eine Privatperson. Was ist bei der Verkürzung der Gewährleistungsfrist möglich?",
    "options": {
      "A": "Sie darf bei Gebrauchtware durch eine Klausel in den AGB ausgeschlossen werden.",
      "B": "Sie darf auf unter einem Jahr gekürzt werden, wenn sie in den AGB steht.",
      "C": "Auf ein Jahr verkürzbar, wenn der Käufer ausdrücklich informiert wird.",
      "D": "Auf sechs Monate verkürzbar, wenn der Händler dies in den AGB regelt."
    },
    "answer": "C",
    "explanation": "Beim Verbrauchsgüterkauf kann die Frist für gebrauchte Sachen auf ein Jahr verkürzt werden, aber nur bei ausdrücklicher gesonderter Vereinbarung. Ein kompletter Ausschluss ist gegenüber Verbrauchern unwirksam.",
    "id": 521
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Kunde meldet nach acht Monaten, dass sein Staubsauger nicht mehr saugt. Der Händler bestreitet den Mangel bei Übergabe. Wer muss was beweisen?",
    "options": {
      "A": "Der Händler muss beweisen, dass der Mangel anfangs nicht vorlag.",
      "B": "Der Kunde muss beweisen, dass der Mangel von Anfang an bestand.",
      "C": "Der Hersteller muss beweisen, dass er korrekt produziert hat.",
      "D": "Eine Beweislast besteht nicht, da die Frist abgelaufen ist."
    },
    "answer": "A",
    "explanation": "Zeigt sich ein Mangel innerhalb von zwölf Monaten, wird vermutet, dass er schon bei Übergabe bestand. Der Händler müsste das Gegenteil nachweisen. Danach läge die Beweislast wieder beim Kunden.",
    "id": 522
  },
  {
    "domain": "recht_ecommerce",
    "question": "Bei einem defekten Mixer verlangt der Kunde sofort sein Geld zurück und will vom Kaufvertrag zurücktreten. Wie reagiert der Händler rechtlich richtig?",
    "options": {
      "A": "Er lehnt ab, weil die Herstellergarantie für den Mangel zuständig ist.",
      "B": "Er bietet 10 Prozent Preisnachlass an, mehr stehe dem Kunden nicht zu.",
      "C": "Er zahlt sofort, denn der Käufer kann bei einem Mangel zurücktreten.",
      "D": "Er verweist auf den Vorrang der Nacherfüllung vor dem Rücktritt."
    },
    "answer": "D",
    "explanation": "Grundsätzlich hat der Käufer zunächst Anspruch auf Nacherfüllung, die er als Nachbesserung oder Neulieferung wählen kann. Rücktritt oder Minderung kommen erst nach fehlgeschlagener Nacherfüllung oder angemessener Frist in Betracht.",
    "id": 523
  },
  {
    "domain": "recht_ecommerce",
    "question": "Was unterscheidet die gesetzliche Gewährleistung von einer Herstellergarantie?",
    "options": {
      "A": "Gewährleistung ist gesetzlich, die Garantie ein freiwilliges Versprechen.",
      "B": "Die Garantie ersetzt bei Neuware die Gewährleistung gegenüber dem Händler.",
      "C": "Beide richten sich gegen den Hersteller und sind gleich geregelt.",
      "D": "Die Gewährleistung ist freiwillig, die Garantie gesetzlich vorgeschrieben."
    },
    "answer": "A",
    "explanation": "Mängelrechte gegen den Verkäufer entstehen kraft Gesetzes. Eine Garantie gibt zusätzlich meist der Hersteller freiwillig, und sie lässt die Gewährleistung unberührt.",
    "id": 524
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop zeigt einen Tischventilator netto für 84,00 Euro. Der Umsatzsteuersatz beträgt 19 Prozent. Welchen Preis muss er gegenüber Verbrauchern angeben?",
    "options": {
      "A": "89,88 Euro, weil der ermäßigte Satz gilt.",
      "B": "84,00 Euro, die Steuer nennt er in den AGB.",
      "C": "103,00 Euro, weil Versandkosten pauschal enthalten sind.",
      "D": "99,96 Euro als Gesamtpreis einschließlich Umsatzsteuer."
    },
    "answer": "D",
    "explanation": "Gegenüber Verbrauchern ist der Gesamtpreis inklusive Umsatzsteuer anzugeben. 84,00 Euro mal 1,19 ergibt 99,96 Euro. Der ermäßigte Satz von sieben Prozent gilt für Ventilatoren nicht.",
    "id": 525
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Waschmittel wird im 3,5-Liter-Kanister für 12,95 Euro verkauft. Welchen Grundpreis muss der Shop angeben?",
    "options": {
      "A": "3,26 Euro je Liter.",
      "B": "37,00 Euro je Liter.",
      "C": "4,63 Euro je Liter.",
      "D": "3,70 Euro je Liter."
    },
    "answer": "D",
    "explanation": "Der Grundpreis ist der Preis je Mengeneinheit. 12,95 Euro geteilt durch 3,5 Liter ergibt 3,70 Euro je Liter. Die anderen Werte entstehen durch Rechen- oder Stellenfehler.",
    "id": 526
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Händler wirbt für einen Kopfhörer: 'Jetzt 79 statt 99 Euro'. Welche Angabe muss er bei der Preisermäßigung zusätzlich machen?",
    "options": {
      "A": "Den Preis des günstigsten Mitbewerbers auf dem gesamten Markt.",
      "B": "Den niedrigsten Gesamtpreis der letzten 30 Tage vor der Ermäßigung.",
      "C": "Den Einkaufspreis, damit der Kunde die Marge nachvollziehen kann.",
      "D": "Den höchsten Preis, den er im gesamten Vorjahr verlangt hat."
    },
    "answer": "B",
    "explanation": "Wird mit einer Preissenkung geworben, ist der niedrigste Gesamtpreis der vorangegangenen 30 Tage anzugeben. Der Einkaufspreis oder ein Wettbewerberpreis spielt dafür keine Rolle.",
    "id": 527
  },
  {
    "domain": "recht_ecommerce",
    "question": "Welche Pflicht gilt für Versandkosten bei Preisangaben im Webshop?",
    "options": {
      "A": "Es muss angegeben werden, ob zusätzliche Liefer- und Versandkosten anfallen.",
      "B": "Versandkosten müssen dem Kunden auf Nachfrage per E-Mail mitgeteilt werden.",
      "C": "Versandkosten dürfen erst im Warenkorb des Kunden erstmals genannt werden.",
      "D": "Versandkosten müssen im Produktpreis enthalten sein und dürfen nicht gesondert genannt werden."
    },
    "answer": "A",
    "explanation": "Der Shop muss deutlich darauf hinweisen, dass die Umsatzsteuer enthalten ist und ob zusätzliche Fracht-, Liefer- oder Versandkosten entstehen. Eine Information erst im letzten Schritt oder nur auf Anfrage genügt nicht.",
    "id": 528
  },
  {
    "domain": "recht_ecommerce",
    "question": "Der Impressum-Link eines Shops steht in winziger grauer Schrift am Ende der Seite und führt erst über vier Zwischenseiten zu den Angaben. Warum ist das problematisch?",
    "options": {
      "A": "Das Impressum muss als PDF-Datei zum Download bereitgestellt werden.",
      "B": "Das Impressum muss auf der Startseite im Fließtext stehen.",
      "C": "Das Impressum ist für Händler mit über 50 Mitarbeitern Pflicht.",
      "D": "Das Impressum muss leicht erkennbar und ständig verfügbar sein."
    },
    "answer": "D",
    "explanation": "Die Anbieterkennzeichnung muss ohne langes Suchen auffindbar sein. Ein Weg über mehrere Zwischenseiten und eine kaum lesbare Verlinkung verfehlen diese Anforderung. Eine Mitarbeiterschwelle gibt es nicht.",
    "id": 529
  },
  {
    "domain": "recht_ecommerce",
    "question": "Welches Gesetz regelt seit Mai 2024 die Impressumspflicht für geschäftsmäßige Online-Angebote und hat das frühere Telemediengesetz ersetzt?",
    "options": {
      "A": "Das Digitale-Dienste-Gesetz (DDG).",
      "B": "Das Telekommunikationsgesetz (TKG).",
      "C": "Das Verpackungsgesetz (VerpackG).",
      "D": "Das Bundesdatenschutzgesetz (BDSG)."
    },
    "answer": "A",
    "explanation": "Das Digitale-Dienste-Gesetz hat im Mai 2024 das Telemediengesetz abgelöst und enthält die Pflicht zur Anbieterkennzeichnung. Die anderen Gesetze regeln Telekommunikation, Datenschutz und Verpackungen.",
    "id": 530
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop verlinkt weiterhin auf die frühere EU-Online-Streitbeilegungsplattform. Was ist dazu richtig?",
    "options": {
      "A": "Die Plattform ist eingestellt, der VSBG-Hinweis bleibt aber Pflicht.",
      "B": "Hinweise auf eine Verbraucherstreitbeilegung sind seit der Abschaltung unzulässig.",
      "C": "Der Link muss durch eine Telefonnummer der Verbraucherzentrale ersetzt werden.",
      "D": "Der Link ist weiter Pflicht, weil die Plattform im Betrieb bleibt."
    },
    "answer": "A",
    "explanation": "Die europäische Online-Streitbeilegungsplattform wurde im Juli 2025 abgeschaltet, ein Link darauf läuft ins Leere. Die Information nach dem Verbraucherstreitbeilegungsgesetz, ob der Händler teilnehmen will, bleibt davon unberührt.",
    "id": 531
  },
  {
    "domain": "recht_ecommerce",
    "question": "Die AGB eines Shops sind nur über einen kleinen Link in der Fußzeile erreichbar und werden im Bestellprozess nicht erwähnt. Welches Risiko besteht?",
    "options": {
      "A": "Die AGB sind für Kunden aus dem Ausland unwirksam.",
      "B": "Der Vertrag ist nichtig und muss neu geschlossen werden.",
      "C": "Die AGB werden womöglich nicht wirksam einbezogen.",
      "D": "Die AGB gelten, weil sie im Internet abrufbar sind."
    },
    "answer": "C",
    "explanation": "AGB werden nur Vertragsbestandteil, wenn der Kunde ausdrücklich auf sie hingewiesen wird und zumutbar Kenntnis nehmen kann. Ein versteckter Fußzeilen-Link reicht dafür oft nicht. Der Vertrag selbst bleibt aber gültig.",
    "id": 532
  },
  {
    "domain": "recht_ecommerce",
    "question": "In den AGB eines Shops steht, dass jede Bestellung automatisch ein zwölfmonatiges kostenpflichtiges Zeitschriftenabo auslöst. Wie ist das einzustufen?",
    "options": {
      "A": "Als wirksam, wenn der Preis in Fettdruck steht.",
      "B": "Als überraschende Klausel, die nicht Vertragsbestandteil wird.",
      "C": "Als wirksam, da der Kunde die AGB bestätigt hat.",
      "D": "Als zulässig, wenn der Shop eine Kündigungsfrist von 14 Tagen bietet."
    },
    "answer": "B",
    "explanation": "Klauseln, die so ungewöhnlich sind, dass der Kunde mit ihnen nicht rechnen muss, werden nicht Vertragsbestandteil. Eine Abo-Pflicht beim Einzelkauf ist ein typisches Beispiel. Fettdruck oder Kündigungsfrist heilen das nicht.",
    "id": 533
  },
  {
    "domain": "recht_ecommerce",
    "question": "Die AGB eines Shops enthalten den Satz: 'Die Gewährleistung für Verbraucher ist ausgeschlossen.' Wie bewertet man diese Klausel?",
    "options": {
      "A": "Sie ist unwirksam, weil sie Verbraucher unangemessen benachteiligt.",
      "B": "Sie ist unwirksam, wenn der Kunde ihr nach dem Kauf ausdrücklich widerspricht.",
      "C": "Sie ist wirksam, solange die Ware weniger als 50 Euro kostet.",
      "D": "Sie ist wirksam, wenn der Shop sie im Text fett hervorhebt."
    },
    "answer": "A",
    "explanation": "Mängelrechte des Verbrauchers lassen sich durch AGB nicht ausschließen. Die Klausel ist unwirksam, unabhängig von Hervorhebung oder Warenwert. Ein Widerspruch des Kunden ist dafür nicht nötig.",
    "id": 534
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop schickt einem Bestandskunden, der vor einem Jahr eine Gitarre gekauft hat, eine Werbemail für Gitarrensaiten. Welche Voraussetzungen erlauben dies ohne neue Einwilligung?",
    "options": {
      "A": "Adresse aus einem früheren Kauf, auch für fremde Waren des Partners, ohne Hinweis.",
      "B": "Pauschaler Hinweis in den AGB auf Werbezusendungen, Adresse aus dem Kauf, ohne Widerspruchshinweis.",
      "C": "Adresse aus dem öffentlichen Telefonbuch, eigene ähnliche Waren, kein Widerspruch.",
      "D": "Adresse aus dem Verkauf, eigene ähnliche Waren, kein Widerspruch, Widerspruchshinweis."
    },
    "answer": "D",
    "explanation": "Die Bestandskundenausnahme verlangt vier Dinge: Adresse aus einem Verkauf, Werbung für eigene ähnliche Waren, kein Widerspruch und ein klarer Hinweis auf das Widerspruchsrecht bei Erhebung und jeder Verwendung. Ein AGB-Hinweis reicht nicht.",
    "id": 535
  },
  {
    "domain": "recht_ecommerce",
    "question": "Warum setzen Händler beim Newsletter-Abo das Double-Opt-in-Verfahren ein?",
    "options": {
      "A": "Weil sie damit die Einwilligung des Empfängers nachweisen können.",
      "B": "Weil der Empfänger dadurch auf sein Widerrufsrecht verzichtet.",
      "C": "Weil Double-Opt-in die Pflicht zur Abmeldemöglichkeit ersetzt.",
      "D": "Weil damit jede weitere Einwilligung entbehrlich wird."
    },
    "answer": "A",
    "explanation": "Der Händler trägt die Beweislast für die Einwilligung. Die zweite Bestätigung über einen Link belegt, dass der Inhaber der Adresse zugestimmt hat. Eine Abmeldemöglichkeit bleibt trotzdem Pflicht.",
    "id": 536
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop zeigt einen Countdown 'Angebot endet in 02:00:00', der sich bei jedem Seitenaufruf neu auf zwei Stunden zurückstellt. Wie ist das wettbewerbsrechtlich zu bewerten?",
    "options": {
      "A": "Als zulässig, solange der Rabatt mindestens 10 Prozent beträgt.",
      "B": "Als zulässiges Marketing, weil Rabatte befristet sein dürfen.",
      "C": "Als irreführend, weil ein Zeitdruck vorgetäuscht wird.",
      "D": "Als zulässig, wenn der Countdown grün dargestellt wird."
    },
    "answer": "C",
    "explanation": "Eine scheinbar knappe Frist, die in Wahrheit nicht endet, täuscht über die Dauer des Angebots und ist irreführend. Höhe des Rabatts oder Farbgestaltung ändern daran nichts.",
    "id": 537
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Online-Händler schenkt einer Influencerin Produkte, damit sie diese in ihren Beiträgen zeigt. Was ist erforderlich?",
    "options": {
      "A": "Kennzeichnung ist bei Videobeiträgen nötig, bei Fotos nicht.",
      "B": "Der Beitrag muss als Werbung kenntlich gemacht werden.",
      "C": "Kennzeichnung ist bei Geldzahlung nötig, nicht bei Produkten.",
      "D": "Kennzeichnung ist ab 100.000 Followern der Influencerin nötig."
    },
    "answer": "B",
    "explanation": "Der kommerzielle Zweck muss erkennbar sein. Auch Sachleistungen und Gratisprodukte sind eine Gegenleistung. Es gibt keine Mindestfollowerzahl und keine Beschränkung auf bestimmte Beitragsformen.",
    "id": 538
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop zeigt Kundenbewertungen und behauptet, sie stammten von Käufern. Tatsächlich stammen zwanzig davon von Mitarbeitern. Wie ist das zu bewerten?",
    "options": {
      "A": "Als irreführend, da Bewertungen von echten Käufern stammen müssen.",
      "B": "Als zulässig, wenn die Mitarbeiter ihre Meinung ehrlich schreiben.",
      "C": "Als zulässig, solange die Sterne zu den Produkten passen.",
      "D": "Als zulässig, wenn weniger als die Hälfte betroffen ist."
    },
    "answer": "A",
    "explanation": "Wer Bewertungen als Kundenstimmen darstellt, muss sicherstellen, dass sie von tatsächlichen Käufern oder Nutzern stammen. Mitarbeiterbewertungen als Kundenbewertungen täuschen den Verbraucher unabhängig vom Anteil.",
    "id": 539
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Mitbewerber mahnt einen Shop wegen fehlender Grundpreisangabe ab und fordert eine Unterlassungserklärung. Was beseitigt die Wiederholungsgefahr?",
    "options": {
      "A": "Eine strafbewehrte Unterlassungserklärung mit Vertragsstrafe.",
      "B": "Eine einfache Zusage per E-Mail ohne Vertragsstrafe.",
      "C": "Eine einfache Entschuldigung per E-Mail an den Mitbewerber.",
      "D": "Die Korrektur der Angabe im Shop ohne Abgabe einer Erklärung."
    },
    "answer": "A",
    "explanation": "Die Wiederholungsgefahr entfällt in der Regel erst durch ein vertragsstrafebewehrtes Unterlassungsversprechen. Eine Entschuldigung, eine einfache Zusage oder die bloße Korrektur genügen dafür nicht.",
    "id": 540
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop bietet Kunden nur PayPal an und verlangt dafür 1,50 Euro Aufschlag. Welche Regel ist dabei zu beachten?",
    "options": {
      "A": "Aufschläge sind erlaubt, solange sie unter zwei Euro bleiben.",
      "B": "Aufschläge sind bei den angebotenen Zahlungsarten erlaubt.",
      "C": "Eine gängige unentgeltliche Zahlungsart ist anzubieten.",
      "D": "Ein Aufschlag ist bei Zahlung per Rechnung verboten."
    },
    "answer": "C",
    "explanation": "Der Unternehmer muss eine gängige kostenfreie Zahlungsart zur Verfügung stellen. Zusätzlich sind Aufschläge für Überweisung, Lastschrift und gängige Karten gesetzlich verboten. Eine Bagatellgrenze gibt es nicht.",
    "id": 541
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Händler bringt erstmals mit Ware befüllte Versandkartons in Deutschland in Umlauf. Welche Pflicht nach dem Verpackungsgesetz muss er vorher erfüllen?",
    "options": {
      "A": "Den Grünen Punkt auf den Versandkarton aufdrucken lassen.",
      "B": "Eine Genehmigung beim Gewerbeaufsichtsamt für Kartons einholen.",
      "C": "Nichts, da Versandverpackungen nicht unter das Gesetz fallen.",
      "D": "Registrierung im Verpackungsregister und Systembeteiligung."
    },
    "answer": "D",
    "explanation": "Wer mit Ware befüllte Verpackungen an Endverbraucher liefert, muss sich bei der Zentralen Stelle Verpackungsregister registrieren und die Verpackungen bei einem System beteiligen. Der Grüne Punkt allein reicht nicht.",
    "id": 542
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Händler importiert Wasserkocher aus einem Drittland und verkauft sie erstmals in Deutschland. Welche Pflicht trifft ihn nach dem ElektroG?",
    "options": {
      "A": "Er muss jedes Gerät mit einem Prüfzeichen der Kammer versehen lassen.",
      "B": "Er muss einen Entsorgungsvertrag mit der Kommune für jedes Gerät schließen.",
      "C": "Registrierung bei der Stiftung Elektro-Altgeräte Register.",
      "D": "Er muss die Geräte beim Umweltamt jährlich zur Prüfung vorführen."
    },
    "answer": "C",
    "explanation": "Wer Elektrogeräte erstmals in Deutschland in Verkehr bringt, gilt als Hersteller im Sinne des Gesetzes und muss sich registrieren lassen. Prüfzeichen, Entsorgungsverträge oder Vorführungen ersetzen das nicht.",
    "id": 543
  },
  {
    "domain": "recht_ecommerce",
    "question": "Seit dem 28. Juni 2025 gilt das Barrierefreiheitsstärkungsgesetz auch für Webshops. Welcher Betreiber ist als Kleinstunternehmen für Dienstleistungen ausgenommen?",
    "options": {
      "A": "Ein Shop mit 12 Beschäftigten und 800.000 Euro Jahresumsatz.",
      "B": "Ein Shop mit 8 Beschäftigten und 3,2 Millionen Euro Umsatz und Bilanzsumme.",
      "C": "Ein Shop mit 6 Beschäftigten und 1,4 Millionen Euro Jahresumsatz.",
      "D": "Ein Shop mit 20 Beschäftigten und 1 Million Euro Umsatz."
    },
    "answer": "C",
    "explanation": "Kleinstunternehmen haben weniger als zehn Beschäftigte und höchstens zwei Millionen Euro Jahresumsatz oder Bilanzsumme. Nur der Shop mit sechs Beschäftigten erfüllt beide Grenzen.",
    "id": 544
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Verbraucher widerruft, schickt die Ware aber erst nach drei Wochen zurück. Welche Rücksendefrist gilt?",
    "options": {
      "A": "Unverzüglich, spätestens binnen 14 Tagen nach Erklärung des Widerrufs.",
      "B": "Die Ware muss innerhalb eines Monats nach der Rechnung zurück sein.",
      "C": "Die Ware muss innerhalb von 48 Stunden beim Händler zurück sein.",
      "D": "Eine Frist besteht nicht, die Ware kann nach Belieben zurückgesandt werden."
    },
    "answer": "A",
    "explanation": "Nach dem Widerruf muss der Verbraucher die Ware unverzüglich und spätestens binnen 14 Tagen zurücksenden. Eine zu späte Rücksendung kann den Händler zur Verweigerung der Rückzahlung berechtigen.",
    "id": 545
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Kunde schickt ein Paket kommentarlos an den Händler zurück, ohne den Widerruf zu erklären. Wie ist das rechtlich zu werten?",
    "options": {
      "A": "Die bloße Rücksendung ohne Erklärung ist kein wirksamer Widerruf.",
      "B": "Die Rücksendung begründet sofort einen Anspruch auf Schadensersatz.",
      "C": "Die Rücksendung gilt ohne weitere Erklärung als wirksamer Widerruf.",
      "D": "Die Rücksendung gilt als Annahmeverweigerung, sodass der Kaufvertrag entfällt."
    },
    "answer": "A",
    "explanation": "Der Widerruf muss gegenüber dem Händler erklärt werden, formfrei etwa per E-Mail, Brief oder Telefon. Ein Paket ohne jede Erklärung genügt dafür nicht mehr, der Händler sollte beim Kunden nachfragen.",
    "id": 546
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop verlangt in seinen AGB, dass ein Widerruf ausschließlich auf einem bestimmten Papierformular per Brief erklärt werden darf. Was gilt?",
    "options": {
      "A": "Das ist wirksam, wenn das Formular kostenlos beigelegt wurde.",
      "B": "Unwirksam, weil der Widerruf formfrei erklärt werden kann.",
      "C": "Das ist wirksam bei Bestellungen über 200 Euro.",
      "D": "Das ist wirksam, weil Händler die Form frei bestimmen dürfen."
    },
    "answer": "B",
    "explanation": "Der Verbraucher kann den Widerruf per E-Mail, Telefon oder Brief erklären. Das Muster-Widerrufsformular dürfen Kunden nutzen, müssen es aber nicht. Abweichende Regeln zu ihrem Nachteil sind unwirksam.",
    "id": 547
  },
  {
    "domain": "recht_ecommerce",
    "question": "Eine Kundin bucht am 4. Juni einen Online-Kurs mit Zugang über einen Download-Link. Ab wann läuft die 14-tägige Widerrufsfrist bei einem Dienstleistungsvertrag?",
    "options": {
      "A": "Ab dem Tag, an dem die Rechnung bezahlt wird.",
      "B": "Ab dem ersten Download der Kursdateien.",
      "C": "Ab dem Vertragsschluss am 4. Juni.",
      "D": "Ab dem Tag des ersten Kursbesuchs im Juli."
    },
    "answer": "C",
    "explanation": "Bei Dienstleistungsverträgen beginnt die Widerrufsfrist mit dem Vertragsschluss, nicht erst mit der Nutzung oder Zahlung. Voraussetzung ist eine ordnungsgemäße Belehrung.",
    "id": 548
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Kunde lädt ein E-Book herunter, nachdem er ausdrücklich zugestimmt hat, dass die Ausführung vor Ablauf der Widerrufsfrist beginnt, und seinen Rechteverlust bestätigt hat. Was gilt?",
    "options": {
      "A": "Das Widerrufsrecht erlischt mit dem Beginn der Ausführung.",
      "B": "Das Widerrufsrecht erlischt, sobald der Kunde das E-Book liest.",
      "C": "Das Widerrufsrecht erlischt sechs Monate nach dem Download.",
      "D": "Das Widerrufsrecht bleibt unverändert 14 Tage bestehen."
    },
    "answer": "A",
    "explanation": "Bei digitalen Inhalten ohne Datenträger erlischt das Widerrufsrecht, wenn der Händler mit der Ausführung beginnt, der Kunde ausdrücklich zugestimmt hat und sein Rechteverlust bestätigt wurde. Das Lesen ist nicht Voraussetzung.",
    "id": 549
  },
  {
    "domain": "recht_ecommerce",
    "question": "Zwischen zwei Unternehmen ist eine Rechnung über 2.400 Euro netto offen. Die Rechnung ist seit zwei Monaten überfällig. Welcher Verzugszinssatz gilt im B2B-Verkehr grundsätzlich?",
    "options": {
      "A": "Fünf Prozentpunkte über dem Basiszinssatz ohne weitere Pauschale.",
      "B": "Neun Prozentpunkte über dem Basiszinssatz plus 40 Euro Pauschale.",
      "C": "Ein fester Zinssatz von 12 Prozent ohne Bezug zum Basiszinssatz.",
      "D": "Zwei Prozentpunkte über dem Basiszinssatz mit 20 Euro Pauschale."
    },
    "answer": "B",
    "explanation": "Bei Entgeltforderungen zwischen Unternehmern beträgt der Verzugszins neun Prozentpunkte über dem Basiszinssatz, dazu kommt eine Pauschale von 40 Euro. Fünf Punkte gelten bei Verbrauchern als Schuldner.",
    "id": 550
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Händler liefert Ware auf Rechnung und möchte sich bis zur vollständigen Bezahlung das Eigentum sichern. Welche Vereinbarung ist dafür üblich?",
    "options": {
      "A": "Ein Gefahrübergang, der die Ware sofort dem Käufer überträgt.",
      "B": "Ein Eigentumsvorbehalt bis zur vollständigen Zahlung.",
      "C": "Ein Widerrufsvorbehalt, der jede Zahlung rückgängig macht.",
      "D": "Ein Gewährleistungsausschluss für die gesamte Lieferung."
    },
    "answer": "B",
    "explanation": "Mit einem Eigentumsvorbehalt bleibt die Ware Eigentum des Verkäufers, bis der Kaufpreis vollständig bezahlt ist. Gefahrübergang und Gewährleistungsausschluss regeln etwas anderes.",
    "id": 551
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Paket an einen Verbraucher geht auf dem Transportweg verloren. Wer trägt die Gefahr beim Versendungskauf?",
    "options": {
      "A": "Der Paketdienst, weil er die Ware während des Transports besitzt.",
      "B": "Der Verbraucher, weil die Gefahr mit Abgabe an den Spediteur übergeht.",
      "C": "Beide tragen je die Hälfte der Kosten des Verlusts.",
      "D": "Der Händler, denn die Gefahr geht erst bei Übergabe über."
    },
    "answer": "D",
    "explanation": "Beim Verbrauchsgüterkauf geht die Gefahr des zufälligen Untergangs erst mit Übergabe an den Käufer über. Der Händler muss deshalb neu liefern oder den Kaufpreis erstatten, auch wenn er den Spediteur ausgewählt hat.",
    "id": 552
  },
  {
    "domain": "recht_ecommerce",
    "question": "Welche Anforderung gilt für die Bestätigung eines Fernabsatzvertrags?",
    "options": {
      "A": "Der Vertrag muss dem Verbraucher in Papierform per Einschreiben zugestellt werden.",
      "B": "Es genügt ein Hinweis auf der Website, dass der Vertrag gespeichert wurde.",
      "C": "Die Bestätigung ist bei Verträgen über 500 Euro Kaufpreis vorgeschrieben.",
      "D": "Er muss den Vertragsinhalt auf einem dauerhaften Datenträger zusenden."
    },
    "answer": "D",
    "explanation": "Der Unternehmer muss dem Verbraucher den Vertragsinhalt auf einem dauerhaften Datenträger zur Verfügung stellen, in der Regel per E-Mail. Papierform per Einschreiben, ein Webhinweis oder eine Wertgrenze sind nicht vorgesehen.",
    "id": 553
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop ruft Verbraucher ohne vorherige Einwilligung an, um ihnen ein Küchenmesser-Set anzubieten. Wie ist das wettbewerbsrechtlich einzuordnen?",
    "options": {
      "A": "Als zulässig, wenn die Rufnummer unterdrückt wird.",
      "B": "Als unzumutbare Belästigung, da die vorherige Einwilligung fehlt.",
      "C": "Als zulässig, wenn der Verbraucher früher einmal etwas gekauft hat.",
      "D": "Als zulässig, wenn der Anruf unter drei Minuten dauert."
    },
    "answer": "B",
    "explanation": "Telefonwerbung gegenüber Verbrauchern ist ohne vorherige ausdrückliche Einwilligung unzulässig. Dauer, Rufnummernunterdrückung oder ein früherer Kauf ändern daran nichts, die Rufnummernunterdrückung ist sogar zusätzlich verboten.",
    "id": 554
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Händler schreibt in seiner Werbung: 'Unser Mixer ist leiser als das Modell von Marke X', und belegt das mit einem Messprotokoll. Ist das erlaubt?",
    "options": {
      "A": "Ja, wenn der Vergleich ohne Zahlen und Messwerte formuliert wird.",
      "B": "Nein, die Nennung einer fremden Marke in der Werbung ist verboten.",
      "C": "Ja, sofern sie sachlich, überprüfbar und nicht herabsetzend ist.",
      "D": "Nein, vergleichende Werbung ist mit Einwilligung des Wettbewerbers erlaubt."
    },
    "answer": "C",
    "explanation": "Vergleichende Werbung ist zulässig, wenn sie sich auf wesentliche, nachprüfbare Eigenschaften bezieht und den Mitbewerber nicht herabsetzt. Eine Einwilligung des Wettbewerbers ist nicht nötig.",
    "id": 555
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop übernimmt ohne Erlaubnis professionelle Produktfotos von der Herstellerwebsite. Welche Folge ist möglich?",
    "options": {
      "A": "Die Pflicht, den Herstellernamen im Impressum des Shops zu nennen.",
      "B": "Keine Folge, da Bilder im Internet frei verfügbar sind.",
      "C": "Eine Pflicht, das Bild nach einem Jahr zu löschen.",
      "D": "Eine Urheberrechtsverletzung mit Anspruch auf Unterlassung."
    },
    "answer": "D",
    "explanation": "Produktfotos sind regelmäßig urheberrechtlich geschützt. Wer sie ohne Lizenz nutzt, muss mit Abmahnung, Unterlassung und Schadensersatz rechnen. Die Nennung im Impressum heilt den Verstoß nicht.",
    "id": 556
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Händler verkauft Spielzeug eines Herstellers aus einem Drittland ohne Sitz in der EU. Was verlangt die EU-Produktsicherheitsverordnung?",
    "options": {
      "A": "Es muss eine verantwortliche Person in der EU angegeben werden.",
      "B": "Es genügt eine Postfachadresse des Herstellers im Drittland.",
      "C": "Der Händler muss das Spielzeug beim Zoll zertifizieren lassen.",
      "D": "Der Händler darf das Spielzeug im Fernabsatz nicht verkaufen."
    },
    "answer": "A",
    "explanation": "Seit Dezember 2024 muss für Produkte eine in der EU ansässige verantwortliche Person bestehen und genannt sein. Ein Verkauf im Fernabsatz ist weiter möglich, und ein Postfach im Drittland genügt nicht.",
    "id": 557
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop bietet ein Strickkleid an, nennt aber die Materialzusammensetzung nicht. Welche Regel wird verletzt?",
    "options": {
      "A": "Die Angabe des Wollherstellers samt Anschrift.",
      "B": "Die Pflicht zur Angabe der Faserzusammensetzung.",
      "C": "Die Pflicht zur Angabe des Energieverbrauchs pro Waschgang.",
      "D": "Die Pflicht zur Angabe des Herkunftslandes der Wolle."
    },
    "answer": "B",
    "explanation": "Textilerzeugnisse müssen mit ihrer Faserzusammensetzung gekennzeichnet werden, auch im Online-Angebot. Herkunftsland, Energieverbrauch und Wollhersteller sind dabei nicht gefragt.",
    "id": 558
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Online-Supermarkt verkauft vorverpackte Lebensmittel. Welche Pflichtangabe darf nach der Lebensmittelinformationsverordnung erst bei Lieferung erscheinen?",
    "options": {
      "A": "Die Zutatenliste einschließlich der Allergene.",
      "B": "Das Mindesthaltbarkeitsdatum.",
      "C": "Die Bezeichnung des Lebensmittels.",
      "D": "Die Nährwertdeklaration der Packung."
    },
    "answer": "B",
    "explanation": "Die meisten Pflichtangaben müssen vor dem Kauf online verfügbar sein. Nur das Mindesthaltbarkeits- oder Verbrauchsdatum darf erst bei Lieferung angegeben werden, nicht Zutaten, Allergene oder Nährwerte.",
    "id": 559
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop verkauft Waschmaschinen und nennt nur Preis und Maße. Was fehlt nach der EU-Energieverbrauchskennzeichnung?",
    "options": {
      "A": "Das Energielabel in unmittelbarer Nähe des Preises.",
      "B": "Ein deutlicher Hinweis auf die Herstellergarantie.",
      "C": "Eine Verlinkung auf die Webseite des Verbraucherschutzes.",
      "D": "Eine Angabe zum Stromanbieter des jeweiligen Käufers."
    },
    "answer": "A",
    "explanation": "Für Haushaltsgeräte mit Energielabel muss das Label im Online-Angebot in der Nähe der Preisangabe angezeigt werden. Das Label ist unabhängig von Garantiehinweisen oder Verlinkungen.",
    "id": 560
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Online-Händler verkauft Weinflaschen. Welche Maßnahme ist beim Jugendschutz erforderlich?",
    "options": {
      "A": "Eine Eingabe des Geburtsdatums ohne jede Prüfung.",
      "B": "Eine Prüfung der Volljährigkeit erst bei der Zahlung per Kreditkarte.",
      "C": "Altersverifikation beim Kauf und Lieferung nur an Volljährige.",
      "D": "Ein Hinweis in den AGB, dass Minderjährige nicht bestellen dürfen."
    },
    "answer": "C",
    "explanation": "Alkohol darf nicht an Minderjährige abgegeben werden. Der Händler muss die Altersverifikation sicherstellen, etwa durch Ausweis- oder Identprüfung bei Lieferung. Ein bloßes AGB-Verbot oder ein ungeprüftes Datum reicht nicht.",
    "id": 561
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Kleinunternehmer im Sinne des Umsatzsteuergesetzes betreibt einen Webshop. Welche Grenzen gelten seit 2025 für die Anwendung der Kleinunternehmerregelung?",
    "options": {
      "A": "Vorjahresumsatz bis 22.000 Euro und laufender Umsatz bis 50.000 Euro.",
      "B": "Vorjahresumsatz bis 5.000 Euro und laufender Umsatz bis 10.000 Euro.",
      "C": "Vorjahresumsatz bis 25.000 Euro und laufender Umsatz bis 100.000 Euro.",
      "D": "Vorjahresumsatz bis 100.000 Euro und laufender Umsatz bis 250.000 Euro."
    },
    "answer": "C",
    "explanation": "Seit 2025 gilt für Kleinunternehmer ein Vorjahresumsatz von höchstens 25.000 Euro und ein laufender Umsatz von höchstens 100.000 Euro. Die anderen Beträge sind frühere oder erfundene Grenzen.",
    "id": 562
  },
  {
    "domain": "recht_ecommerce",
    "question": "Seit dem 1. Januar 2025 müssen inländische Unternehmen im B2B-Bereich E-Rechnungen empfangen können. Was ist eine E-Rechnung im Sinne des Gesetzes?",
    "options": {
      "A": "Eine eingescannte Papierrechnung als einfache Bilddatei.",
      "B": "Ein als PDF-Anhang per E-Mail versandtes Rechnungsbild.",
      "C": "Ein strukturierter elektronischer Datensatz wie XRechnung.",
      "D": "Eine Rechnung, die per Telefax an den Empfänger übermittelt wird."
    },
    "answer": "C",
    "explanation": "Eine E-Rechnung ist ein maschinenlesbarer strukturierter Datensatz nach europäischer Norm. Ein reines PDF, ein Scan oder ein Fax sind keine E-Rechnung, sondern sonstige Rechnungen.",
    "id": 563
  },
  {
    "domain": "recht_ecommerce",
    "question": "Wie lange sind Buchungsbelege und Rechnungen nach dem aktuellen Recht grundsätzlich aufzubewahren?",
    "options": {
      "A": "Zwölf Jahre.",
      "B": "Drei Jahre.",
      "C": "Zehn Jahre.",
      "D": "Acht Jahre."
    },
    "answer": "D",
    "explanation": "Seit der Änderung durch das Bürokratieentlastungsgesetz gilt für Buchungsbelege eine Aufbewahrungsfrist von acht Jahren. Zuvor galten zehn Jahre. Handelsbriefe werden sechs Jahre aufbewahrt.",
    "id": 564
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Händler verweigert einem Kunden aus Österreich ohne Grund den Zugang zum deutschen Shop und leitet ihn automatisch auf die österreichische Seite um. Was verlangt die Geoblocking-Verordnung?",
    "options": {
      "A": "Die Weiterleitung ist erlaubt, wenn der Händler sie in den AGB ankündigt.",
      "B": "Die Weiterleitung ist bei Verbrauchern verboten, bei Unternehmern erlaubt.",
      "C": "Die Weiterleitung ist erlaubt, wenn die Zielseite dieselben Preise zeigt.",
      "D": "Eine Weiterleitung braucht die ausdrückliche Zustimmung des Kunden."
    },
    "answer": "D",
    "explanation": "Der Händler darf den Zugang zur Online-Schnittstelle nicht sperren oder beschränken. Eine Weiterleitung auf eine andere Länderversion braucht die ausdrückliche Zustimmung des Kunden. Eine Pflicht zur Lieferung in alle EU-Länder besteht aber nicht.",
    "id": 565
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein deutscher Shop vereinbart in seinen AGB deutsches Recht. Ein Verbraucher aus Frankreich bestellt. Welche Folge hat das?",
    "options": {
      "A": "Das Recht wird nach dem Standort des Servers des Händlers bestimmt.",
      "B": "Er behält die zwingenden Verbraucherrechte seines Wohnsitzstaates.",
      "C": "Der Verbraucher verliert die Rechte nach dem französischen Verbraucherrecht.",
      "D": "Das deutsche Recht gilt für den Vertrag, die Rechtswahl wird beachtet."
    },
    "answer": "B",
    "explanation": "Nach der Rom-I-Verordnung darf eine Rechtswahl dem Verbraucher den Schutz seines gewöhnlichen Aufenthaltsstaates nicht entziehen, wenn der Händler dort sein Angebot ausrichtet. Der Serverstandort ist unerheblich.",
    "id": 566
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Händler stellt am 15. Mai 2024 eine Rechnung, die der Kunde nie bezahlt. Wann verjährt die Forderung nach der Regelverjährung?",
    "options": {
      "A": "Mit Ablauf des 31. Dezember 2027.",
      "B": "Mit Ablauf des 31. Dezember 2026.",
      "C": "Mit Ablauf des 15. Mai 2027.",
      "D": "Mit Ablauf des 15. Mai 2034."
    },
    "answer": "A",
    "explanation": "Die Regelverjährung beträgt drei Jahre und beginnt mit dem Schluss des Jahres, in dem der Anspruch entstanden ist. Das ist Ende 2024, die Verjährung tritt also Ende 2027 ein.",
    "id": 567
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop verkauft Mehrweg-Getränkekästen mit Pfand. Wie muss das Pfand in der Preisangabe behandelt werden?",
    "options": {
      "A": "Das Pfand darf erst bei Rücksendung mitgeteilt werden.",
      "B": "Das Pfand ist neben dem Preis gesondert auszuweisen.",
      "C": "Das Pfand muss im Kleingedruckten der AGB stehen.",
      "D": "Das Pfand ist in den Preis einzurechnen und nicht zu nennen."
    },
    "answer": "B",
    "explanation": "Bei Waren mit Pfand ist der Pfandbetrag neben dem Preis anzugeben und nicht in den Gesamtpreis einzurechnen. Im Kleingedruckten oder nachträglich genügt das nicht.",
    "id": 568
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Händler wird von einem Kunden wegen eines Mangels in Anspruch genommen. Er möchte den Schaden beim Lieferanten geltend machen. Welches Recht steht ihm zu?",
    "options": {
      "A": "Ein Anspruch gegen den Hersteller auf Erstattung des Kaufpreises.",
      "B": "Das Recht, den Kunden an den Paketdienst zu verweisen.",
      "C": "Der Lieferantenregress, also der Rückgriff beim Lieferanten.",
      "D": "Ein Rücktrittsrecht von allen Verträgen mit dem Lieferanten."
    },
    "answer": "C",
    "explanation": "Der Händler, der als Letzter in der Kette Mängelrechte des Verbrauchers erfüllt hat, kann beim Lieferanten Rückgriff nehmen. Das ist der Lieferantenregress. Widerruf und Paketdienst sind hier ohne Bedeutung.",
    "id": 569
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop berechnet für Neukunden anhand von Daten automatisch individuell höhere Preise. Was ist vor dem Vertragsschluss erforderlich?",
    "options": {
      "A": "Die Preise dürfen nicht nach Nutzerdaten unterschieden werden.",
      "B": "Er muss auf die Personalisierung des Preises hinweisen.",
      "C": "Er muss die Preise bei der Behörde zur Genehmigung vorlegen.",
      "D": "Es ist nichts erforderlich, individuelle Preise sind frei erlaubt."
    },
    "answer": "B",
    "explanation": "Wird ein Preis auf Grundlage einer automatisierten Entscheidungsfindung personalisiert, muss der Verbraucher darauf hingewiesen werden. Ein Verbot personalisierter Preise besteht nicht, aber Transparenz ist Pflicht.",
    "id": 570
  },
  {
    "domain": "recht_ecommerce",
    "question": "In den AGB eines Shops steht, dass ein Verbraucher auf sein Widerrufsrecht schon bei Bestellung verzichtet. Was gilt?",
    "options": {
      "A": "Die Klausel ist wirksam, wenn die Ware unter 100 Euro kostet.",
      "B": "Die Klausel ist wirksam, wenn der Kunde zustimmt.",
      "C": "Die Klausel ist wirksam, wenn der Shop dafür 5 Prozent Rabatt gibt.",
      "D": "Die Klausel ist unwirksam, da sie zwingendes Recht umgeht."
    },
    "answer": "D",
    "explanation": "Die Vorschriften über das Widerrufsrecht sind zwingend. Abweichungen zum Nachteil des Verbrauchers sind unwirksam, auch wenn er scheinbar zustimmt oder dafür einen Rabatt erhält.",
    "id": 571
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Großhändler liefert an einen Einzelhändler Ware mit einem offensichtlichen Mangel. Der Einzelhändler meldet den Mangel erst nach drei Wochen. Welche Obliegenheit hat er verletzt?",
    "options": {
      "A": "Die Pflicht zur Zahlung einer Vertragsstrafe bei Mängeln.",
      "B": "Die Pflicht zur Abgabe eines Widerrufs binnen 14 Tagen.",
      "C": "Die kaufmännische Untersuchungs- und Rügepflicht.",
      "D": "Die Pflicht zur Einholung eines Gutachtens vor Lieferung."
    },
    "answer": "C",
    "explanation": "Beim beiderseitigen Handelskauf müssen Kaufleute die Ware unverzüglich untersuchen und offensichtliche Mängel unverzüglich rügen. Versäumen sie das, gilt die Ware als genehmigt. Ein Widerruf kommt nur Verbrauchern zu.",
    "id": 572
  },
  {
    "domain": "recht_ecommerce",
    "question": "Im Bestellformular eines Shops ist bereits ein Kästchen für eine kostenpflichtige Garantieverlängerung vorangekreuzt. Was ist die Rechtsfolge?",
    "options": {
      "A": "Die Zusatzleistung gilt, da der Kunde nicht widersprach.",
      "B": "Die Zusatzleistung gilt, wenn der Preis klein gedruckt war.",
      "C": "Die Zusatzleistung wird nicht Vertragsbestandteil.",
      "D": "Die Zusatzleistung gilt für Unternehmer als Käufer."
    },
    "answer": "C",
    "explanation": "Zusätzliche entgeltliche Leistungen setzen eine ausdrückliche Zustimmung voraus. Voreingestellte Häkchen genügen nicht, der Kunde kann zudem das Geld für die Leistung zurückverlangen.",
    "id": 573
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop betreibt eine Service-Hotline für Fragen zu bestehenden Verträgen. Was gilt für die Kosten eines Anrufs?",
    "options": {
      "A": "Der Anrufer darf höchstens den Grundtarif zahlen.",
      "B": "Die Kosten werden vom Shop bestimmt und stehen in den AGB.",
      "C": "Der Shop darf einen Aufschlag von 0,99 Euro je Minute nehmen.",
      "D": "Hotlines für Bestandskunden müssen kostenlos sein."
    },
    "answer": "A",
    "explanation": "Für Rückfragen zu bestehenden Verträgen darf kein überhöhtes Entgelt verlangt werden. Zulässig ist nur der Grundtarif des Telefonanbieters. Eine komplett kostenlose Hotline ist nicht verlangt.",
    "id": 574
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein 15-jähriger Schüler bestellt ohne Wissen seiner Eltern Sneaker für 120 Euro per Rechnung. Wie ist der Vertrag zu bewerten?",
    "options": {
      "A": "Er ist schwebend unwirksam bis zur Genehmigung der Eltern.",
      "B": "Er ist von Anfang an nichtig und kann nicht genehmigt werden.",
      "C": "Er ist wirksam, sobald der Schüler etwas Taschengeld besitzt.",
      "D": "Er ist sofort wirksam, da der Schüler bestellen durfte."
    },
    "answer": "A",
    "explanation": "Ein beschränkt Geschäftsfähiger braucht für einen Kaufvertrag die Einwilligung oder spätere Genehmigung der gesetzlichen Vertreter. Bis dahin ist der Vertrag schwebend unwirksam. Auch Taschengeld erfasst nur sofort bezahlte Geschäfte.",
    "id": 575
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Händler tippt bei einer Preisangabe versehentlich 9,90 statt 99,00 Euro. Ein Kunde bestellt, der Händler hat bereits die Annahme erklärt. Welche Möglichkeit bleibt?",
    "options": {
      "A": "Keine, der Vertrag ist endgültig und unwiderruflich.",
      "B": "Die Anfechtung wegen Irrtums, verbunden mit Schadensersatz.",
      "C": "Der Rücktritt wegen Wegfalls der Geschäftsgrundlage.",
      "D": "Die einseitige Preisberichtigung per E-Mail an den Kunden."
    },
    "answer": "B",
    "explanation": "Ein Tippfehler ist ein Erklärungsirrtum, der zur Anfechtung berechtigt, und zwar unverzüglich. Wer anficht, haftet aber auf den Vertrauensschaden. Eine einseitige Preisberichtigung oder ein Rücktritt ist nicht vorgesehen.",
    "id": 576
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop bietet ein Abo für Kaffeekapseln an. Welche Funktion muss der Shop seit 2022 bereitstellen?",
    "options": {
      "A": "Eine Kündigungsschaltfläche für Dauerschuldverhältnisse.",
      "B": "Eine Pflicht, Abos per Postbrief kündbar zu machen, ohne Online-Zugang.",
      "C": "Eine Telefonnummer, unter der gekündigt werden kann.",
      "D": "Eine Gebühr für vorzeitige Kündigung von 10 Euro."
    },
    "answer": "A",
    "explanation": "Wer Verbrauchern Verträge im Internet anbietet, die auf Dauer angelegt sind, muss eine leicht zugängliche Kündigungsschaltfläche bereitstellen. Eine Gebühr oder Briefform als Hürde widerspricht dem Zweck.",
    "id": 577
  },
  {
    "domain": "recht_ecommerce",
    "question": "In den AGB eines Kaffee-Abos steht: 'Der Vertrag verlängert sich automatisch um jeweils zwölf Monate.' Wie ist die Klausel zu beurteilen?",
    "options": {
      "A": "Sie ist wirksam, wenn die Verlängerung in Fettdruck steht.",
      "B": "Sie ist wirksam, weil Vertragsfreiheit unbegrenzt gilt.",
      "C": "Sie ist wirksam, wenn der Kunde 3 Monate vorher kündigen kann.",
      "D": "Sie ist unwirksam, denn die Verlängerung darf nur unbefristet sein."
    },
    "answer": "D",
    "explanation": "Bei Verbraucherverträgen darf sich ein Dauerschuldverhältnis stillschweigend nur auf unbestimmte Zeit verlängern, wenn der Kunde mit höchstens einem Monat Frist kündigen kann. Eine feste Verlängerung um zwölf Monate ist unwirksam.",
    "id": 578
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Dropshipping-Shop verkauft Ware, die der Großhändler direkt an den Kunden schickt. Der Kunde widerruft. Wer ist Vertragspartner und gegenüber dem Kunden verantwortlich?",
    "options": {
      "A": "Der Großhändler, weil er die Ware selbst versendet und an den Kunden liefert.",
      "B": "Der Hersteller der Ware, weil er den Artikel produziert hat.",
      "C": "Der Marktplatzbetreiber, auf dem der Shop seine Artikel einstellt.",
      "D": "Der Shopbetreiber, der Widerruf und Gewährleistung erfüllen muss."
    },
    "answer": "D",
    "explanation": "Der Kaufvertrag besteht zwischen Kunde und Shopbetreiber. Der Betreiber muss Widerruf und Mängelrechte erfüllen und kann sich intern beim Großhändler schadlos halten.",
    "id": 579
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Händler verstößt gegen die Pflicht zur Grundpreisangabe. Warum kann das auch wettbewerbsrechtlich relevant sein?",
    "options": {
      "A": "Weil ein Rechtsbruch gegen eine Marktverhaltensregel unlauter ist.",
      "B": "Weil Verbraucher klagen dürfen, Mitbewerber aber keinen Anspruch haben.",
      "C": "Weil Preisangaben zum Markenrecht gehören und Mitbewerber nicht schützen.",
      "D": "Weil Grundpreise Empfehlungen des Handelsverbandes sind."
    },
    "answer": "A",
    "explanation": "Die Preisangabenpflichten sind Regeln für das Marktverhalten. Ein Verstoß ist nach dem UWG als Rechtsbruch unlauter und kann von Mitbewerbern verfolgt werden.",
    "id": 580
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Shop bewirbt eine Kaffeemaschine als 'Sonderangebot', hat aber nur zwei Stück auf Lager, die nach einer Stunde ausverkauft sind. Welches Problem besteht?",
    "options": {
      "A": "Eine unzulässige Preisspaltung, wenn der Preis im Laden niedriger ist.",
      "B": "Ein unzulässiges Lockangebot, wenn der Vorrat unangemessen knapp ist.",
      "C": "Ein Verstoß gegen die Pflicht zur Angabe des Grundpreises.",
      "D": "Es liegt kein Problem vor, wenn der angegebene Preis stimmt."
    },
    "answer": "B",
    "explanation": "Wer mit Angeboten wirbt, muss einen angemessenen Vorrat bereithalten oder auf die Knappheit hinweisen. Ist die Ware nach kurzer Zeit weg und fehlt ein Hinweis, ist das irreführend.",
    "id": 581
  },
  {
    "domain": "recht_ecommerce",
    "question": "Welche Information muss ein Händler dem Verbraucher vor Abgabe der Vertragserklärung zur Lieferung geben?",
    "options": {
      "A": "Die Anzahl der bisherigen Lieferungen des Händlers.",
      "B": "Die Höhe der Marge des Händlers für diese Ware.",
      "C": "Den Namen des Fahrers, der die Ware ausliefert.",
      "D": "Den Termin, bis zu dem er liefert oder leistet."
    },
    "answer": "D",
    "explanation": "Zu den vorvertraglichen Pflichtinformationen gehört der Zeitpunkt, bis zu dem die Ware geliefert wird. Interne Informationen wie Lieferzahlen, Margen oder Fahrernamen gehören nicht dazu.",
    "id": 582
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Händler hat die Widerrufsbelehrung nicht erteilt, holt sie aber vier Monate nach der Lieferung per E-Mail nach. Was gilt jetzt für die Widerrufsfrist?",
    "options": {
      "A": "Die Frist beginnt rückwirkend mit der Lieferung.",
      "B": "Die Frist ist endgültig abgelaufen, weil vier Monate vergangen sind.",
      "C": "Die Frist beträgt nun ein weiteres Jahr ab der Nachholung.",
      "D": "Die 14-Tage-Frist beginnt mit dem Zugang der nachgeholten Belehrung."
    },
    "answer": "D",
    "explanation": "Wird die Belehrung innerhalb der zwölf Monate und 14 Tage nachgeholt, beginnt die normale 14-Tage-Frist erst mit der Nachholung. Das Widerrufsrecht lebt dadurch für diesen Zeitraum wieder auf.",
    "id": 583
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Kunde zahlt per Kreditkarte und widerruft. Der Händler möchte lieber einen Gutschein erstatten. Was gilt für die Rückzahlung?",
    "options": {
      "A": "Der Händler darf zwischen Gutschein und Bargeld nach eigener Wahl entscheiden.",
      "B": "Die Rückzahlung erfolgt per Banküberweisung, sofern der Händler eine Kontonummer erhält.",
      "C": "Die Rückzahlung erfolgt nach einem Monat in bar, sofern der Händler dies wünscht.",
      "D": "Mit demselben Zahlungsmittel, sofern der Kunde nicht anders zustimmt."
    },
    "answer": "D",
    "explanation": "Der Händler muss dasselbe Zahlungsmittel verwenden, mit dem der Verbraucher bezahlt hat. Eine andere Form ist nur zulässig, wenn der Kunde ausdrücklich zustimmt und ihm keine Entgelte entstehen.",
    "id": 584
  },
  {
    "domain": "recht_ecommerce",
    "question": "Ein Lieferant schickt einem Händler nach einem Telefonat ein Schreiben, das den mündlich besprochenen Vertrag zusammenfasst, jedoch einen Preis von 14 statt 12 Euro nennt. Der Händler schweigt. Was kann gelten?",
    "options": {
      "A": "Der Vertrag entsteht erst durch schriftliche Gegenzeichnung des Händlers.",
      "B": "Schweigen kann ohne unverzüglichen Widerspruch als Zustimmung gelten.",
      "C": "Schweigen bedeutet unter Kaufleuten die Ablehnung des Inhalts.",
      "D": "Das Schreiben hat keine rechtliche Bedeutung für den vereinbarten Preis."
    },
    "answer": "B",
    "explanation": "Unter Kaufleuten gilt Schweigen auf ein Bestätigungsschreiben nach einer Verhandlung als Zustimmung zum Inhalt, wenn der Empfänger nicht unverzüglich widerspricht. Ohne Widerspruch kann der Preis von 14 Euro Vertragsinhalt werden.",
    "id": 585
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ein Onlineshop speichert Name, Lieferadresse und Bestellhistorie seiner Kunden. Auf welche Rechtsgrundlage kann er die Speicherung für die Auftragsabwicklung stützen?",
    "options": {
      "A": "Auf ein öffentliches Interesse an der Bestellabwicklung",
      "B": "Auf die ausdrückliche Einwilligung, die für jede Bestellung neu nötig wäre",
      "C": "Auf die Erfüllung des Vertrags mit der betroffenen Person",
      "D": "Auf das Recht des Händlers, die Daten an Partnerfirmen weiterzugeben"
    },
    "answer": "C",
    "explanation": "Daten, die zur Vertragserfüllung erforderlich sind, dürfen nach der DSGVO auf Grundlage des Vertrags verarbeitet werden. Für diesen Zweck braucht es keine Einwilligung, und Werbezwecke sind davon nicht gedeckt.",
    "id": 586
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welcher Grundsatz der DSGVO verlangt, nur so viele Daten zu erheben, wie für den Zweck erforderlich sind?",
    "options": {
      "A": "Richtigkeit",
      "B": "Datenminimierung",
      "C": "Integrität und Vertraulichkeit",
      "D": "Speicherbegrenzung"
    },
    "answer": "B",
    "explanation": "Datenminimierung bedeutet, auf das notwendige Maß zu beschränken. Speicherbegrenzung betrifft die Dauer, Integrität die Sicherheit, Richtigkeit die Aktualität.",
    "id": 587
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ein Shop erhebt beim Newsletter-Formular auch Geburtsdatum und Telefonnummer, obwohl nur eine E-Mail-Adresse nötig ist. Gegen welchen Grundsatz verstößt er?",
    "options": {
      "A": "Gegen das Recht auf Datenübertragbarkeit",
      "B": "Gegen die Pflicht zur Verschlüsselung",
      "C": "Gegen die Meldepflicht bei Datenpannen",
      "D": "Gegen die Datenminimierung"
    },
    "answer": "D",
    "explanation": "Nicht erforderliche Angaben dürfen nicht verpflichtend erhoben werden. Verschlüsselung, Übertragbarkeit und Meldepflicht betreffen andere Punkte.",
    "id": 588
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Innerhalb welcher Frist muss der Verantwortliche grundsätzlich auf ein Auskunftsverlangen einer betroffenen Person antworten?",
    "options": {
      "A": "Innerhalb von zwei Jahren",
      "B": "Innerhalb von sechs Monaten",
      "C": "Unverzüglich, spätestens innerhalb eines Monats",
      "D": "Innerhalb von 72 Stunden nach Eingang des Antrags"
    },
    "answer": "C",
    "explanation": "Nach der DSGVO gilt grundsätzlich eine Frist von einem Monat, die bei Komplexität verlängert werden kann. Die 72 Stunden gelten für Pannenmeldungen.",
    "id": 589
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Innerhalb welcher Frist ist eine Datenschutzverletzung mit Risiko für Betroffene grundsätzlich der Aufsichtsbehörde zu melden?",
    "options": {
      "A": "Möglichst binnen 72 Stunden nach Bekanntwerden",
      "B": "Innerhalb eines Monats nach Bekanntwerden der Panne",
      "C": "Innerhalb von sechs Wochen nach Bekanntwerden",
      "D": "Erst nach Aufforderung durch die Behörde im Verfahren"
    },
    "answer": "A",
    "explanation": "Die Meldepflicht sieht möglichst 72 Stunden ab Kenntnis vor. Ein Monat gilt für Auskunftsanträge.",
    "id": 590
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ein Mitarbeiter verliert einen unverschlüsselten Laptop mit Kundendaten. Was ist zuerst zu tun?",
    "options": {
      "A": "Den Vorfall intern melden und das Risiko für die Betroffenen bewerten",
      "B": "Den Laptop abschreiben und den Vorfall erst im Jahresbericht erwähnen",
      "C": "Allen Kunden anbieten, ihre Daten zu löschen",
      "D": "Zunächst abwarten, ob der Laptop wieder auftaucht, und erst nach Monaten reagieren"
    },
    "answer": "A",
    "explanation": "Der Vorfall muss dokumentiert und bewertet werden, um Meldepflichten an Behörde und Betroffene prüfen zu können. Abwarten, Abschreiben oder Verschweigen ist unzulässig.",
    "id": 591
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Wann müssen Betroffene selbst über eine Datenpanne informiert werden?",
    "options": {
      "A": "Wenn die Aufsichtsbehörde dies im Einzelfall schriftlich anordnet und begründet",
      "B": "Wenn voraussichtlich ein geringes Risiko für ihre Rechte und Freiheiten besteht",
      "C": "Wenn die Presse über den Vorfall berichtet und Betroffene nachfragen",
      "D": "Wenn voraussichtlich ein hohes Risiko für ihre Rechte und Freiheiten besteht"
    },
    "answer": "D",
    "explanation": "Die Benachrichtigung der Betroffenen ist bei hohem Risiko erforderlich. Bei geringem Risiko genügt in der Regel die Dokumentation.",
    "id": 592
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ab wie vielen Personen, die ständig mit automatisierter Verarbeitung personenbezogener Daten beschäftigt sind, muss ein Unternehmen in Deutschland nach dem BDSG regelmäßig einen Datenschutzbeauftragten benennen?",
    "options": {
      "A": "Ab 20 Personen",
      "B": "Ab 5 Personen",
      "C": "Ab 250 Personen",
      "D": "Ab 50 Personen"
    },
    "answer": "A",
    "explanation": "Das Bundesdatenschutzgesetz nennt die Schwelle von 20 Personen. Unabhängig davon kann die Pflicht aus der Art der Verarbeitung folgen, etwa bei Datenschutz-Folgenabschätzungen.",
    "id": 593
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welche Aufgabe hat ein Datenschutzbeauftragter?",
    "options": {
      "A": "Er darf Weisungen zur Art seiner Aufgabenerfüllung erhalten",
      "B": "Er entscheidet über Zwecke und Mittel der Datenverarbeitung im Unternehmen.",
      "C": "Er überwacht und berät zur Einhaltung der Datenschutzvorschriften",
      "D": "Er setzt die technischen Schutzmaßnahmen selbst um und gibt sie der IT vor"
    },
    "answer": "C",
    "explanation": "Der Datenschutzbeauftragte berät und überwacht, ist aber bei der Aufgabenerfüllung weisungsfrei. Über Zwecke und Mittel entscheidet der Verantwortliche.",
    "id": 594
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welches Dokument müssen viele Unternehmen führen, um ihre Verarbeitungstätigkeiten zu dokumentieren?",
    "options": {
      "A": "Das Lieferantenverzeichnis",
      "B": "Das Anlagenverzeichnis der Bilanz mit allen Verarbeitungen",
      "C": "Das Verzeichnis von Verarbeitungstätigkeiten",
      "D": "Das Löschkonzept des Unternehmens"
    },
    "answer": "C",
    "explanation": "Das Verzeichnis nach der DSGVO listet Zwecke, Kategorien, Empfänger und Fristen auf. Bilanz oder Löschkonzept haben einen anderen Zweck.",
    "id": 595
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ein Shop nutzt einen externen Anbieter, der im Auftrag Newsletter versendet. Was ist rechtlich nötig?",
    "options": {
      "A": "Ein Kaufvertrag über die Software",
      "B": "Kein Vertrag bei Sitz in Deutschland",
      "C": "Eine mündliche Absprache mit dem Anbieter",
      "D": "Ein Vertrag zur Auftragsverarbeitung"
    },
    "answer": "D",
    "explanation": "Wer personenbezogene Daten im Auftrag verarbeiten lässt, braucht einen Vertrag nach der DSGVO mit festen Mindestinhalten. Der Standort allein ersetzt ihn nicht.",
    "id": 596
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Wann ist eine Datenschutz-Folgenabschätzung typischerweise erforderlich?",
    "options": {
      "A": "Wenn die Verarbeitung voraussichtlich ein hohes Risiko für die Betroffenen mit sich bringt",
      "B": "Beim Versand einer einzelnen Rechnung an einen Kunden im Inland oder einer Mahnung",
      "C": "Bei Verarbeitung personenbezogener Daten in Papierakten ohne digitale Kopie im Betrieb des Händlers",
      "D": "Bei Unternehmen mit mehr als 1.000 Beschäftigten und einem Umsatz über 50 Millionen Euro"
    },
    "answer": "A",
    "explanation": "Beispiele sind umfangreiches Profiling oder die Verarbeitung sensibler Daten. Größe des Unternehmens oder einzelne Rechnungen sind kein Maßstab.",
    "id": 597
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welches Recht erlaubt es Betroffenen, ihre Daten in einem strukturierten, gängigen Format zu erhalten und zu einem anderen Anbieter mitzunehmen?",
    "options": {
      "A": "Das Recht auf Widerspruch",
      "B": "Das Recht auf Datenübertragbarkeit",
      "C": "Das Recht auf Vergessenwerden",
      "D": "Das Recht auf Berichtigung und Ergänzung"
    },
    "answer": "B",
    "explanation": "Die Datenübertragbarkeit betrifft bereitgestellte Daten, die auf Einwilligung oder Vertrag beruhen. Berichtigung, Löschung und Widerspruch sind eigene Rechte.",
    "id": 598
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Eine Kundin verlangt die Löschung ihres Kundenkontos. Der Shop muss aber Rechnungen noch aufbewahren. Wie ist richtig vorzugehen?",
    "options": {
      "A": "Das Konto und die Rechnungen löschen, die Daten der Bestellungen aber noch ein Jahr aufbewahren",
      "B": "Die Löschung des Kontos ablehnen und die Daten unverändert im Kundenkonto weiter nutzen",
      "C": "Das Konto löschen, die steuerlich nötigen Daten aber gesperrt für die gesetzliche Frist aufbewahren",
      "D": "Das Konto sperren und die Daten für Werbung weiter nutzen, ohne die Kundin zu informieren"
    },
    "answer": "C",
    "explanation": "Gesetzliche Aufbewahrungspflichten gehen vor, die Daten werden aber nur noch dafür genutzt und gesperrt. Der Rest ist zu löschen, und die Kundin ist zu informieren.",
    "id": 599
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Wie lange sind Buchungsbelege nach den aktuellen steuerrechtlichen Vorschriften in Deutschland aufzubewahren?",
    "options": {
      "A": "Acht Jahre",
      "B": "Drei Jahre",
      "C": "Zehn Jahre und drei Monate",
      "D": "Zwei Jahre"
    },
    "answer": "A",
    "explanation": "Seit der Verkürzung durch das Bürokratieentlastungsgesetz gilt für Buchungsbelege eine Frist von acht Jahren, für Handels- und Geschäftsbriefe sechs Jahre.",
    "id": 600
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Wie lange sind Handels- und Geschäftsbriefe, zum Beispiel Angebote und Auftragsbestätigungen, nach dem Handelsrecht aufzubewahren?",
    "options": {
      "A": "Zehn Jahre",
      "B": "Sechs Jahre",
      "C": "Acht Jahre",
      "D": "Drei Jahre"
    },
    "answer": "B",
    "explanation": "Für Handels- und Geschäftsbriefe gilt eine Frist von sechs Jahren, für Buchungsbelege acht Jahre.",
    "id": 601
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welches Kriterium zeigt, dass eine Einwilligung im Sinne der DSGVO wirksam ist?",
    "options": {
      "A": "Sie wird durch Weitersurfen auf der Seite angenommen und gilt für künftige Zwecke",
      "B": "Sie ist in den allgemeinen Geschäftsbedingungen in einer Klausel enthalten",
      "C": "Sie ist freiwillig, informiert, eindeutig und für den bestimmten Fall erteilt",
      "D": "Sie wird durch ein vorangekreuztes Kästchen im Formular erklärt"
    },
    "answer": "C",
    "explanation": "Wirksam ist nur eine aktive, informierte Erklärung. Schweigen, versteckte Klauseln und vorangekreuzte Kästchen genügen nicht.",
    "id": 602
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welche Aussage zum Widerruf einer Einwilligung ist richtig?",
    "options": {
      "A": "Sie kann jederzeit mit Wirkung für die Zukunft widerrufen werden, und der Widerruf muss so leicht sein wie die Erteilung",
      "B": "Sie kann einmal im Jahr mit Wirkung für die Zukunft widerrufen werden, und der Widerruf muss schriftlich begründet sein",
      "C": "Sie kann mit Wirkung für die Zukunft widerrufen werden, wenn der Widerruf per Einschreiben erfolgt",
      "D": "Sie kann mit Wirkung für die Zukunft widerrufen werden, jedoch erst nach Ablauf von zwei Jahren"
    },
    "answer": "A",
    "explanation": "Die DSGVO schreibt einen jederzeitigen Widerruf vor, der nicht schwerer sein darf als die Einwilligung. Die frühere Verarbeitung bleibt rechtmäßig.",
    "id": 603
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ein Shop macht die Bestellung nur möglich, wenn der Kunde zusätzlich dem Newsletter zustimmt. Was gilt?",
    "options": {
      "A": "Das verstößt gegen das Kopplungsverbot, die Einwilligung ist nicht freiwillig",
      "B": "Das ist erlaubt, wenn der Newsletter kostenlos ist und der Kunde ihn später abbestellen kann",
      "C": "Das ist erlaubt, wenn die Zustimmung zum Newsletter im Bestellformular deutlich hervorgehoben wird",
      "D": "Das ist erlaubt, wenn der Newsletter Informationen zu den bestellten Produkten enthält"
    },
    "answer": "A",
    "explanation": "Die Erfüllung eines Vertrags darf nicht von einer nicht erforderlichen Einwilligung abhängig gemacht werden. Größe oder Kosten ändern das nicht.",
    "id": 604
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welcher Datentyp fällt nach der DSGVO unter besondere Kategorien personenbezogener Daten?",
    "options": {
      "A": "Bankverbindungen",
      "B": "Gesundheitsdaten",
      "C": "Lieferadressen",
      "D": "E-Mail-Adressen von Kunden"
    },
    "answer": "B",
    "explanation": "Gesundheitsdaten gehören zu den besonders geschützten Daten, ebenso Herkunft, religiöse Überzeugung, Gewerkschaftszugehörigkeit oder biometrische Daten.",
    "id": 605
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ist eine IP-Adresse ein personenbezogenes Datum?",
    "options": {
      "A": "Nein, weil sie eine technische Zahlenfolge ohne Bezug zu einer Person ist",
      "B": "Ja, wenn sie mit vertretbarem Aufwand einer Person zugeordnet werden kann",
      "C": "Ja, wenn sie von einer Behörde zur Datenverarbeitung verwendet wird",
      "D": "Nein, weil sie als Zahl keine Rückschlüsse auf Personen zulässt"
    },
    "answer": "B",
    "explanation": "Nach der Rechtsprechung des Europäischen Gerichtshofs kann auch eine dynamische IP-Adresse personenbezogen sein. Das Merkmal ist die Bestimmbarkeit der Person.",
    "id": 606
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welche Pflicht ergibt sich aus Artikel 13 DSGVO bei der Datenerhebung beim Kunden?",
    "options": {
      "A": "Informationspflichten, etwa über Zwecke, Rechtsgrundlage, Speicherdauer und Rechte",
      "B": "Pflicht zur Meldung der Datenerhebung bei der Aufsichtsbehörde vor Beginn der Verarbeitung",
      "C": "Pflicht zur Einholung einer schriftlichen Zustimmung für die einzelne Datenerhebung",
      "D": "Pflicht zur Benennung eines Datenschutzbeauftragten bei der Datenerhebung"
    },
    "answer": "A",
    "explanation": "Betroffene sind bei der Erhebung transparent zu informieren, in der Regel über die Datenschutzerklärung. Die anderen Aussagen sind falsch.",
    "id": 607
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Wo hat ein Onlineshop die Datenschutzerklärung typischerweise zu platzieren?",
    "options": {
      "A": "Am Ende der AGB in einem eigenen Absatz zum Datenschutz des Shops",
      "B": "Auf Anfrage am Telefon oder per Brief an die Anschrift des Betreibers",
      "C": "In einem Anhang der Bestellmail, der dem Kunden nach dem Kauf zugesendet wird",
      "D": "Leicht auffindbar, ständig verfügbar und von jeder Seite aus erreichbar"
    },
    "answer": "D",
    "explanation": "Die Informationen müssen leicht zugänglich sein, daher meist ein Link im Footer. Nur per Anfrage oder im Anhang genügt nicht.",
    "id": 608
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welche Maßnahme ist eine technische Maßnahme zum Datenschutz nach Artikel 32 DSGVO?",
    "options": {
      "A": "Die Schulung der Mitarbeitenden zum Datenschutz",
      "B": "Die schriftliche Dienstanweisung zum Datenschutz",
      "C": "Verschlüsselung der Datenübertragung per TLS",
      "D": "Die Führung eines Verarbeitungsverzeichnisses"
    },
    "answer": "C",
    "explanation": "Verschlüsselung gehört zu den technischen Maßnahmen, ebenso Zugriffskontrolle und Pseudonymisierung. Schulung, Dienstanweisung und Verzeichnis sind organisatorische Maßnahmen.",
    "id": 609
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welche Maßnahme ist eine organisatorische Maßnahme zum Datenschutz?",
    "options": {
      "A": "Der Einbau eines Serverschranks mit Schloss und Zutrittskontrolle zum Serverraum",
      "B": "Die Verschlüsselung der Festplatten und der Datensicherungen im Rechenzentrum",
      "C": "Die Schulung der Mitarbeitenden und die Regelung von Zugriffsrechten",
      "D": "Der Einsatz einer Firewall mit Intrusion-Prevention und Netzwerksegmentierung"
    },
    "answer": "C",
    "explanation": "Schulung und Berechtigungskonzepte sind organisatorisch. Firewall, Verschlüsselung und physischer Schutz sind technisch.",
    "id": 610
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Was bedeutet Pseudonymisierung?",
    "options": {
      "A": "Identifizierende Merkmale werden so ersetzt, dass eine Zuordnung nur mit getrennt gehaltenen Zusatzinformationen möglich ist",
      "B": "Die Daten werden so verändert, dass auch mit getrennt gehaltenen Zusatzinformationen keine Zuordnung mehr möglich ist",
      "C": "Die Daten werden an einen externen Dienstleister übermittelt, der sie für eigene Zwecke auswertet und weiterverkauft",
      "D": "Die Daten werden in Papierform ausgedruckt und in einem abgeschlossenen Archiv getrennt vom System aufbewahrt"
    },
    "answer": "A",
    "explanation": "Pseudonymisierte Daten bleiben personenbezogen, weil die Rückführung möglich ist. Echte Anonymisierung ist unumkehrbar.",
    "id": 611
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Was beschreibt der Grundsatz Privacy by Design?",
    "options": {
      "A": "Datenschutz wird erst nach einer Beschwerde geprüft und auf Verlangen der Behörde angepasst",
      "B": "Datenschutz wird durch die Kunden selbst bei der Nutzung der Systeme umgesetzt",
      "C": "Datenschutz wird bereits bei der Planung von Systemen und Prozessen berücksichtigt",
      "D": "Datenschutz gilt für Behörden und öffentliche Stellen bei der Planung ihrer Systeme"
    },
    "answer": "C",
    "explanation": "Artikel 25 DSGVO verlangt datenschutzfreundliche Gestaltung und Voreinstellungen. Ein nachträgliches Prüfen entspricht dem nicht.",
    "id": 612
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welche Aufgabe hat die Datenschutz-Aufsichtsbehörde?",
    "options": {
      "A": "Sie überwacht die Anwendung der DSGVO und kann Anordnungen und Bußgelder verhängen",
      "B": "Sie führt Datenschutzschulungen für die Beschäftigten der Unternehmen durch und stellt Zertifikate aus",
      "C": "Sie verwaltet die Einwilligungen der Kunden zentral und gibt sie den Unternehmen zur Nutzung frei",
      "D": "Sie meldet Datenpannen der Unternehmen an die Kunden und führt das Verarbeitungsverzeichnis"
    },
    "answer": "A",
    "explanation": "Aufsichtsbehörden prüfen Beschwerden, beraten und können Maßnahmen und Bußgelder verhängen. Die anderen Aufgaben liegen woanders.",
    "id": 613
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Wie hoch kann das höchste Bußgeldniveau nach der DSGVO bei schweren Verstößen ausfallen?",
    "options": {
      "A": "Bis zu 500.000 Euro oder 1 Prozent des weltweiten Jahresumsatzes, je nachdem, was höher ist",
      "B": "Bis zu 20 Millionen Euro oder 4 Prozent des weltweiten Jahresumsatzes, je nachdem, was höher ist",
      "C": "Bis zu 2 Millionen Euro oder 1 Prozent des Jahresgewinns, je nachdem, was niedriger ist",
      "D": "Bis zu 50.000 Euro pro Verstoß, ohne Bezug zum Umsatz des Unternehmens im Vorjahr"
    },
    "answer": "B",
    "explanation": "Für schwere Verstöße sieht Artikel 83 diese Obergrenze vor. Für leichtere Verstöße gelten bis zu 10 Millionen Euro oder 2 Prozent.",
    "id": 614
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welchen Zusammenhang hat der Europäische Gerichtshof 2020 mit dem Datentransfer in die USA hergestellt (Schrems II)?",
    "options": {
      "A": "Er erklärte das Safe-Harbor-Abkommen für ungültig",
      "B": "Er erklärte das frühere Privacy-Shield-Abkommen für ungültig",
      "C": "Er bestätigte das Privacy-Shield-Abkommen als ausreichende Grundlage",
      "D": "Er verbot Standardvertragsklauseln für Datentransfers in die USA"
    },
    "answer": "B",
    "explanation": "Die Entscheidung kippte den Angemessenheitsbeschluss Privacy Shield. Standardvertragsklauseln blieben unter Prüfpflichten möglich.",
    "id": 615
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Auf welcher Grundlage kann ein Drittlandtransfer in die USA derzeit unter anderem erfolgen?",
    "options": {
      "A": "Auf Basis einer Zusicherung des Anbieters in seinen eigenen Nutzungsbedingungen",
      "B": "Auf Basis einer Genehmigung der US-Behörden für den jeweiligen Datentransfer",
      "C": "Auf Basis des EU-US Data Privacy Framework für zertifizierte Empfänger",
      "D": "Auf Basis des früheren Safe-Harbor-Abkommens, das weiterhin gültig geblieben ist"
    },
    "answer": "C",
    "explanation": "Die Europäische Kommission hat 2023 einen Angemessenheitsbeschluss für zertifizierte US-Unternehmen erlassen. Safe Harbor ist seit Langem ungültig.",
    "id": 616
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Eine Shopbetreiberin bindet Google Fonts direkt von Google-Servern ein, ohne Einwilligung. Welches Risiko besteht?",
    "options": {
      "A": "Die Schriften werden langsamer ausgeliefert, was die Ladezeit der Seite deutlich verlängern kann",
      "B": "Die IP-Adresse der Besucher wird an einen Dritten übertragen, was datenschutzrechtlich problematisch sein kann",
      "C": "Es besteht ein urheberrechtliches Risiko, da die Schriften ohne Lizenz verwendet werden können",
      "D": "Kein Risiko, weil beim Laden von Schriften keine personenbezogenen Daten an Google übermittelt werden"
    },
    "answer": "B",
    "explanation": "Beim Laden externer Ressourcen wird die IP-Adresse übertragen. Lokal gehostete Schriften vermeiden das Problem.",
    "id": 617
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welcher Vorgang benötigt nach dem TDDDG grundsätzlich eine Einwilligung?",
    "options": {
      "A": "Das Laden einer Seite ohne Speicherung von Informationen im Endgerät des Nutzers beim Besuch",
      "B": "Das Speichern von Informationen im Endgerät, die für den Dienst nicht unbedingt erforderlich sind",
      "C": "Die Anzeige des Impressums und der Datenschutzerklärung im Fußbereich des Shops auf den Seiten",
      "D": "Das Setzen eines für die Funktion des Warenkorbs technisch erforderlichen Cookies"
    },
    "answer": "B",
    "explanation": "Der Paragraf zum Zugriff auf Endeinrichtungen verlangt Einwilligung außer bei unbedingt erforderlichen Speicherungen. Warenkorb-Cookies sind erforderlich.",
    "id": 618
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welche Gestaltung eines Cookie-Banners ist unzulässig?",
    "options": {
      "A": "Ein großer Zustimmen-Knopf, aber die Ablehnung nur über mehrere Klicks in Untermenüs",
      "B": "Ein Link zur Datenschutzerklärung und zum Impressum direkt im Banner, gut lesbar",
      "C": "Zwei gleichwertig gestaltete Knöpfe zum Akzeptieren und Ablehnen der Cookies",
      "D": "Eine Auswahl nach einzelnen Kategorien von Cookies mit kurzer Erläuterung je Zweck"
    },
    "answer": "A",
    "explanation": "Die Ablehnung muss gleich einfach möglich sein wie die Zustimmung. Gleichwertige Knöpfe und Kategorien sind zulässig.",
    "id": 619
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Wann liegt eine gemeinsame Verantwortlichkeit nach Artikel 26 DSGVO vor?",
    "options": {
      "A": "Wenn eine Stelle nach Weisung der anderen Stelle handelt und selbst nichts festlegt",
      "B": "Wenn ein Auftrag über Papierarchivierung an einen Dienstleister erteilt wird",
      "C": "Wenn Daten im eigenen Haus ohne Weitergabe an Dritte verarbeitet werden",
      "D": "Wenn mehrere Stellen gemeinsam über Zwecke und Mittel der Verarbeitung entscheiden"
    },
    "answer": "D",
    "explanation": "Bei gemeinsam festgelegten Zwecken und Mitteln ist eine Vereinbarung nötig. Reine Weisungsabhängigkeit kennzeichnet die Auftragsverarbeitung.",
    "id": 620
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ein Shop bindet ein Social-Plugin direkt ein, das Daten an den Betreiber des Netzwerks überträgt. Welche Lösung ist datenschutzfreundlicher?",
    "options": {
      "A": "Das Plugin laden und die Übertragung in der Datenschutzerklärung beschreiben",
      "B": "Das Plugin für Bestandskunden anzeigen, die bereits Bestellungen getätigt haben",
      "C": "Das Plugin laden und im Cookie-Banner eine Schaltfläche zum Zustimmen anbieten",
      "D": "Eine Zwei-Klick-Lösung, bei der Daten erst nach Aktivierung durch den Nutzer fließen"
    },
    "answer": "D",
    "explanation": "Eine bewusste Aktivierung verhindert die Übertragung vor Einwilligung. Verstecken oder sofortiges Laden ist problematisch.",
    "id": 621
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ein Kunde widerspricht der Verwendung seiner Daten für Direktwerbung. Wie ist das zu behandeln?",
    "options": {
      "A": "Die Werbung ist noch auf dem Postweg erlaubt",
      "B": "Der Widerspruch gilt bei E-Mail, nicht bei Briefwerbung",
      "C": "Die Werbenutzung ist unverzüglich einzustellen",
      "D": "Die Werbung darf noch bis zum Monatsende laufen"
    },
    "answer": "C",
    "explanation": "Der Widerspruch gegen Direktwerbung ist absolut und wirkt für alle Kanäle. Weitere Werbung wäre rechtswidrig.",
    "id": 622
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welche Pflicht hat ein Shop, wenn ein Gast ohne Kundenkonto bestellen möchte?",
    "options": {
      "A": "Er muss vor der Bestellung ein Kundenkonto anlegen lassen, damit die Daten langfristig vorliegen",
      "B": "Er muss die Bestelldaten des Gastes langfristig behalten, auch wenn keine Aufbewahrungspflicht besteht",
      "C": "Er sollte eine Bestellung ohne verpflichtende Kontoerstellung zulassen, wenn das Konto nicht erforderlich ist",
      "D": "Er darf Gäste erst beliefern, wenn sie Geburtsdatum und Telefonnummer im Bestellformular angegeben haben"
    },
    "answer": "C",
    "explanation": "Datenminimierung spricht dafür, ein Konto nicht zu erzwingen. Für die Abwicklung genügen die erforderlichen Bestelldaten.",
    "id": 623
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ein Händler lässt vor Zahlung auf Rechnung die Bonität über eine Auskunftei prüfen. Welche Rechtsgrundlage kommt typischerweise in Betracht?",
    "options": {
      "A": "Das berechtigte Interesse des Händlers an der Vermeidung von Zahlungsausfällen, unter Abwägung der Interessen",
      "B": "Das Hausrecht des Händlers in den Geschäftsräumen, ergänzt um die Zustimmung des Lieferanten",
      "C": "Keine Grundlage, weil eine Bonitätsprüfung vor dem Rechnungskauf nach der DSGVO verboten ist",
      "D": "Die schriftliche Zustimmung der Auskunftei zur Weitergabe der gespeicherten Daten an den Händler"
    },
    "answer": "A",
    "explanation": "Artikel 6 Absatz 1 Buchstabe f DSGVO erlaubt Verarbeitung bei berechtigtem Interesse nach Interessenabwägung. Informationspflichten bleiben bestehen.",
    "id": 624
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welche Rolle spielt der Grundsatz der Speicherbegrenzung für einen Shop?",
    "options": {
      "A": "Daten dürfen so lange gespeichert werden, wie das Unternehmen sie für eigene Auswertungen nutzen will",
      "B": "Daten sind nach dem Zweck zu behalten, die Löschung erfolgt erst nach Ablauf von zehn Jahren",
      "C": "Daten dürfen höchstens eine Woche gespeichert werden, danach sind sie ohne Prüfung des Zwecks zu löschen",
      "D": "Daten dürfen nur so lange gespeichert werden, wie es für den Zweck erforderlich ist, und danach sind sie zu löschen"
    },
    "answer": "D",
    "explanation": "Nach Wegfall des Zwecks und Ablauf gesetzlicher Fristen ist zu löschen. Ein Löschkonzept legt dies fest.",
    "id": 625
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welche Aussage zum Auskunftsrecht trifft zu?",
    "options": {
      "A": "Die Auskunft ist innerhalb von sechs Monaten zu erteilen",
      "B": "Es besteht für Kunden mit einem aktiven Kundenkonto",
      "C": "Für Kopien darf eine angemessene Gebühr verlangt werden",
      "D": "Die erste Kopie der Daten ist grundsätzlich kostenlos"
    },
    "answer": "D",
    "explanation": "Die erste Kopie ist unentgeltlich, offenkundig unbegründete oder exzessive Anträge können anders behandelt werden. Vor der Auskunft ist die Identität zu prüfen.",
    "id": 626
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Warum muss der Shop bei einer Auskunftsanfrage per E-Mail die Identität prüfen?",
    "options": {
      "A": "Damit der Shop prüfen kann, ob der Kunde ein Konto besitzt",
      "B": "Damit der Shop für die Prüfung eine Gebühr vom Kunden verlangen kann",
      "C": "Damit personenbezogene Daten nicht an Unbefugte herausgegeben werden",
      "D": "Damit der Shop die Anfrage wegen fehlender Zuständigkeit abweisen kann"
    },
    "answer": "C",
    "explanation": "Wird Auskunft an die falsche Person gegeben, liegt selbst eine Datenschutzverletzung vor. Die Prüfung dient dem Schutz.",
    "id": 627
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ab welchem Alter können Kinder nach der DSGVO selbst in die Datenverarbeitung bei Diensten der Informationsgesellschaft einwilligen, sofern ein Mitgliedstaat keine niedrigere Grenze festlegt?",
    "options": {
      "A": "Ab 14 Jahren",
      "B": "Ab 18 Jahren",
      "C": "Ab 12 Jahren, mit Zustimmung",
      "D": "Ab 16 Jahren"
    },
    "answer": "D",
    "explanation": "Die DSGVO nennt 16 Jahre als Regelalter und lässt eine Absenkung bis 13 durch die Mitgliedstaaten zu. Ein Shop sollte dies bei Minderjährigen beachten.",
    "id": 628
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Was ist Profiling im Sinne der DSGVO?",
    "options": {
      "A": "Das manuelle Erstellen von Lebensläufen für Bewerber durch die Personalabteilung des Shops",
      "B": "Eine automatisierte Verarbeitung, die persönliche Aspekte bewertet, etwa Vorlieben oder Verhalten",
      "C": "Der automatisierte Versand von Rechnungen und Mahnungen an die Kunden per E-Mail und Brief",
      "D": "Die Archivierung von Papierakten über Kunden nach Ablauf der Aufbewahrungsfristen"
    },
    "answer": "B",
    "explanation": "Profiling bewertet persönliche Merkmale automatisiert, zum Beispiel zur Vorhersage von Kaufinteressen.",
    "id": 629
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ein Shop teilt Kundendaten ohne Rechtsgrundlage mit einem Partner zu Werbezwecken. Welche Folge ist möglich?",
    "options": {
      "A": "Eine Verwarnung durch die Industrie- und Handelskammer und der Entzug der Gewerbeerlaubnis",
      "B": "Eine Steuernachzahlung beim Finanzamt und Schadensersatz an den Partner",
      "C": "Bußgeld der Aufsichtsbehörde und Schadensersatzansprüche der Betroffenen",
      "D": "Ein Ordnungsgeld des Registergerichts wegen unterlassener Eintragung im Handelsregister"
    },
    "answer": "C",
    "explanation": "Verstöße können zu Bußgeldern und zu Ansprüchen auf Schadensersatz nach Artikel 82 führen. Der Weitergebende bleibt selbst verantwortlich.",
    "id": 630
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Was gehört zu den Pflichten aus dem Grundsatz der Rechenschaftspflicht?",
    "options": {
      "A": "Der Verantwortliche muss die Einhaltung der Grundsätze nachweisen können",
      "B": "Betroffene müssen ihren Antrag zunächst selbst begründen und beweisen",
      "C": "Die Aufsichtsbehörde muss die Einhaltung für den Verantwortlichen nachweisen",
      "D": "Der Verantwortliche muss die Grundsätze erst nach einer Beschwerde einhalten"
    },
    "answer": "A",
    "explanation": "Nachweisbarkeit verlangt Dokumentation, zum Beispiel von Einwilligungen, Verzeichnissen und Schulungen.",
    "id": 631
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ein Mitarbeiter schickt Kundenlisten an seine private E-Mail-Adresse. Welcher Grundsatz ist vor allem betroffen?",
    "options": {
      "A": "Recht auf Datenübertragbarkeit",
      "B": "Zweckbindung und Werbung",
      "C": "Richtigkeit der Kundendaten",
      "D": "Integrität und Vertraulichkeit"
    },
    "answer": "D",
    "explanation": "Der Schutz vor unbefugter Verarbeitung und Verlust ist Kern der Integrität und Vertraulichkeit. Private Mailkonten sind unsicher.",
    "id": 632
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Wann liegt Anonymisierung vor?",
    "options": {
      "A": "Wenn die Daten auf Servern im Intranet des Unternehmens gespeichert sind",
      "B": "Wenn der Personenbezug so entfernt ist, dass niemand die Person mehr bestimmen kann",
      "C": "Wenn der Name durch eine Kundennummer ersetzt wird und die Zuordnungsliste im Haus bleibt",
      "D": "Wenn die Daten verschlüsselt werden, der Schlüssel beim Unternehmen bleibt"
    },
    "answer": "B",
    "explanation": "Anonymisierte Daten fallen nicht mehr unter die DSGVO. Ersetzen durch Kundennummer ist nur Pseudonymisierung.",
    "id": 633
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welche Rolle hat der Verantwortliche im Sinne der DSGVO?",
    "options": {
      "A": "Er entscheidet über Zwecke und Mittel der Verarbeitung personenbezogener Daten",
      "B": "Er ist die betroffene Person, deren Daten im Shop verarbeitet werden",
      "C": "Er führt Weisungen eines anderen aus und entscheidet nicht selbst über die Verarbeitung",
      "D": "Er überwacht als Aufsichtsbehörde die Einhaltung der Datenschutzvorschriften"
    },
    "answer": "A",
    "explanation": "Der Verantwortliche trägt die Pflichten der DSGVO. Wer nur nach Weisung handelt, ist Auftragsverarbeiter.",
    "id": 634
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welche Anforderung gilt für die Einbindung eines Analysewerkzeugs wie eines Webtrackers mit Nutzerprofilen?",
    "options": {
      "A": "Es ist erlaubt, wenn der Tracker kostenlos ist und der Anbieter Datenschutz schriftlich zusichert",
      "B": "Es ist vorab eine Einwilligung einzuholen, soweit nicht ausschließlich technisch erforderlich gespeichert wird",
      "C": "Es genügt ein Hinweis in der Datenschutzerklärung, der nach der Erstellung des Profils erfolgt",
      "D": "Es ist erlaubt, wenn der Anbieter in Europa sitzt und seine Server innerhalb der EU betreibt"
    },
    "answer": "B",
    "explanation": "Tracking mit Zugriff auf das Endgerät bedarf in der Regel der Einwilligung. Kosten und Sitz des Anbieters ändern das nicht.",
    "id": 635
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Welche Information muss bei einem Vertrag zur Auftragsverarbeitung unter anderem enthalten sein?",
    "options": {
      "A": "Der Name der Geschäftsführung und die Anschrift des Auftragnehmers im Handelsregister",
      "B": "Der Preis der Dienstleistung und die Laufzeit des Vertrags in Monaten",
      "C": "Die Wahl des Gerichtsstands und die Haftungshöchstgrenze des Auftragnehmers",
      "D": "Gegenstand, Dauer, Art und Zweck der Verarbeitung, Datenarten und Weisungsbindung"
    },
    "answer": "D",
    "explanation": "Artikel 28 listet Mindestinhalte, darunter Weisungsbindung, Vertraulichkeit und technische Maßnahmen.",
    "id": 636
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Eine Kundin verlangt Berichtigung ihrer falsch gespeicherten Adresse. Was ist zu tun?",
    "options": {
      "A": "Die alte Adresse zusätzlich zur neuen speichern",
      "B": "Die Adresse löschen und das Konto sperren",
      "C": "Die Adresse erst nach einem Monat ändern",
      "D": "Die unrichtige Adresse unverzüglich berichtigen"
    },
    "answer": "D",
    "explanation": "Das Recht auf Berichtigung ergibt sich aus der DSGVO und ist unverzüglich zu erfüllen.",
    "id": 637
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ein Onlineshop sendet interne Kundenlisten unverschlüsselt per Mail an einen Dienstleister. Welche Pflicht wird möglicherweise verletzt?",
    "options": {
      "A": "Die Pflicht zur Führung eines Impressums mit Angabe der vertretungsberechtigten Person",
      "B": "Die Pflicht zu angemessenen technischen und organisatorischen Maßnahmen zur Sicherheit der Verarbeitung",
      "C": "Die Pflicht zur Abgabe einer Gewinnerklärung beim Finanzamt und zur Aufbewahrung der Belege",
      "D": "Die Pflicht zur Zahlung der Umsatzsteuer und zur Abgabe der Steuererklärung des Unternehmens"
    },
    "answer": "B",
    "explanation": "Sicherheit verlangt etwa Transportverschlüsselung oder sichere Austauschwege. Die anderen Pflichten haben einen anderen Gegenstand.",
    "id": 638
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Ein Händler verwendet Bestelldaten, die er für den Versand erhoben hat, später für eine völlig andere Analyse. Welcher Grundsatz ist berührt?",
    "options": {
      "A": "Die Meldepflicht",
      "B": "Die Datenübertragbarkeit",
      "C": "Die Speicherbegrenzung",
      "D": "Die Zweckbindung"
    },
    "answer": "D",
    "explanation": "Daten dürfen grundsätzlich nur für festgelegte, eindeutige Zwecke verwendet werden. Eine Zweckänderung muss vereinbar sein oder neu begründet werden.",
    "id": 639
  },
  {
    "domain": "datenschutz_dsgvo",
    "question": "Wer kann nach der DSGVO Schadensersatz wegen eines Datenschutzverstoßes verlangen?",
    "options": {
      "A": "Unternehmen, die wegen des Verstoßes verklagt wurden, sowie deren Geschäftsführung persönlich",
      "B": "Jede Person, der durch den Verstoß ein materieller oder immaterieller Schaden entstanden ist",
      "C": "Personen, die über 18 Jahre alt sind und der Verarbeitung ausdrücklich zugestimmt haben",
      "D": "Die Aufsichtsbehörde, wenn sie im Verfahren einen Schaden des Staates feststellt"
    },
    "answer": "B",
    "explanation": "Artikel 82 gewährt Betroffenen einen Anspruch auch auf immateriellen Schadensersatz, wenn ein Schaden nachgewiesen ist.",
    "id": 640
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Outdoor-Shop bezieht eine Jacke zum Listeneinkaufspreis von 80,00 Euro. Der Lieferer gewährt 10 % Rabatt und 2 % Skonto, die Bezugskosten betragen 6,00 Euro je Stück. Wie hoch ist der Bezugspreis?",
    "options": {
      "A": "78,00 Euro",
      "B": "70,56 Euro",
      "C": "76,56 Euro",
      "D": "75,85 Euro"
    },
    "answer": "C",
    "explanation": "Vom Listenpreis werden zuerst Rabatt und dann Skonto abgezogen, danach kommen die Bezugskosten hinzu. Wer das Skonto vergisst, erhält einen zu hohen Wert, wer die Bezugskosten weglässt, einen zu niedrigen. Rabatt und Skonto dürfen nicht auf die Bezugskosten angewendet werden.",
    "id": 641
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Kalkulation im Webshop: Bezugspreis 40,00 Euro, Handlungskostenzuschlag 25 %, Gewinnzuschlag 10 %, Kundenskonto 2 %, Kundenrabatt 5 % (beide im Hundert), Umsatzsteuer 19 %. Welcher Bruttoverkaufspreis ergibt sich?",
    "options": {
      "A": "70,10 Euro",
      "B": "59,08 Euro",
      "C": "65,45 Euro",
      "D": "70,30 Euro"
    },
    "answer": "D",
    "explanation": "Die Vorwärtskalkulation führt vom Bezugspreis über Selbstkosten und Barverkaufspreis zum Zielverkaufspreis (Skonto im Hundert) und zum Listenverkaufspreis (Rabatt im Hundert). Erst am Ende wird die Umsatzsteuer aufgeschlagen. Der Nettopreis ohne Steuer oder ein Preis ohne Skonto und Rabatt wäre für den Shop zu niedrig.",
    "id": 642
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Mitbewerber verkauft einen Artikel für 59,50 Euro brutto (19 % USt). Ihr Shop kalkuliert mit 30 % Handlungskosten auf den Bezugspreis und 20 % Gewinn auf die Selbstkosten. Wie hoch darf der Bezugspreis höchstens sein?",
    "options": {
      "A": "25,00 Euro",
      "B": "33,33 Euro",
      "C": "41,67 Euro",
      "D": "32,05 Euro"
    },
    "answer": "D",
    "explanation": "Rückwärts wird zuerst die Umsatzsteuer herausgerechnet (59,50 geteilt durch 1,19 ergibt 50,00), dann durch 1,20 für den Gewinn und durch 1,30 für die Handlungskosten geteilt. Zuschläge beziehen sich auf die jeweilige Basis, deshalb darf man sie nicht einfach addieren oder subtrahieren.",
    "id": 643
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Händler bezieht einen Artikel zum Bezugspreis von 60,00 Euro und verkauft ihn netto für 90,00 Euro. Wie hoch ist die Handelsspanne?",
    "options": {
      "A": "66,7 %",
      "B": "50,0 %",
      "C": "25,0 %",
      "D": "33,3 %"
    },
    "answer": "D",
    "explanation": "Die Handelsspanne bezieht sich auf den Verkaufspreis: (90 minus 60) geteilt durch 90 ergibt 33,3 Prozent. Die 50 Prozent wären der Kalkulationszuschlag, der sich auf den Bezugspreis bezieht. Die anderen Werte entstehen durch vertauschte Bezugsgrößen.",
    "id": 644
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop kauft eine Powerbank für 24,00 Euro ein und verkauft sie netto für 30,00 Euro. Wie lautet der Kalkulationsfaktor?",
    "options": {
      "A": "1,25",
      "B": "0,80",
      "C": "1,20",
      "D": "6,00"
    },
    "answer": "A",
    "explanation": "Der Kalkulationsfaktor ist Verkaufspreis geteilt durch Bezugspreis, also 30 geteilt durch 24 gleich 1,25. Der Wert 0,80 ist der Kehrwert, also Bezugspreis geteilt durch Verkaufspreis. 1,20 entspräche einem Aufschlag von nur 20 Prozent.",
    "id": 645
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Onlinehändler rechnet mit einem Kalkulationszuschlag von 40 Prozent. Welche Handelsspanne entspricht das?",
    "options": {
      "A": "40,00 %",
      "B": "28,57 %",
      "C": "14,29 %",
      "D": "60,00 %"
    },
    "answer": "B",
    "explanation": "Handelsspanne gleich Zuschlag geteilt durch (100 plus Zuschlag): 40 geteilt durch 140 ergibt 28,57 Prozent. Die Spanne ist immer kleiner als der Zuschlag, weil sie auf den höheren Verkaufspreis bezogen wird.",
    "id": 646
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Die Handelsspanne eines Sortiments beträgt 20 Prozent. Welcher Kalkulationszuschlag gehört dazu?",
    "options": {
      "A": "25 %",
      "B": "20 %",
      "C": "16 %",
      "D": "80 %"
    },
    "answer": "A",
    "explanation": "Zuschlag gleich Spanne geteilt durch (100 minus Spanne): 20 geteilt durch 80 gleich 25 Prozent. Bei einem Einkaufspreis von 80 und einem Verkaufspreis von 100 steigt der Preis um 20 Euro, das sind 25 Prozent vom Einkauf und 20 Prozent vom Verkauf.",
    "id": 647
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Eine Rechnung ist innerhalb von 14 Tagen mit 3 % Skonto oder nach 45 Tagen netto zahlbar. Wie hoch ist der effektive Jahreszins des Skontos (360 Tage, Zinsfuß vom Barpreis)?",
    "options": {
      "A": "35,9 %",
      "B": "24,7 %",
      "C": "79,5 %",
      "D": "3,1 %"
    },
    "answer": "A",
    "explanation": "Die Skontofrist spart 3 Prozent auf den Barpreis von 97 Prozent, das sind 3 geteilt durch 97, also 3,09 Prozent. Der Kredit läuft nur für die Differenz zwischen Zahlungsziel und Skontofrist, also 31 Tage. Hochgerechnet auf 360 Tage ergibt sich 3,09 mal 360 geteilt durch 31, rund 35,9 Prozent. Mit 45 Tagen im Nenner kämen nur 24,7 Prozent heraus, mit 14 Tagen 79,5 Prozent, und 3,1 Prozent ist erst der Zinssatz für die 31 Tage.",
    "id": 648
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Eine Eingangsrechnung über 2.380,00 Euro brutto (19 % USt) wird unter Abzug von 2 % Skonto bezahlt. Wie hoch ist der Überweisungsbetrag?",
    "options": {
      "A": "2.340,00 Euro",
      "B": "2.332,40 Euro",
      "C": "2.427,60 Euro",
      "D": "1.960,00 Euro"
    },
    "answer": "B",
    "explanation": "Skonto mindert den gesamten Rechnungsbetrag, also auch die darin enthaltene Umsatzsteuer: 2.380 mal 0,98 ergibt 2.332,40 Euro. Wer nur vom Nettobetrag abzieht, überweist 7,60 Euro zu viel. Ein Aufschlag statt eines Abzugs wäre ohnehin verkehrt.",
    "id": 649
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Eine Eingangsrechnung weist einen Bruttobetrag von 238,00 Euro aus. Wie hoch ist die enthaltene Umsatzsteuer bei 19 Prozent?",
    "options": {
      "A": "38,00 Euro",
      "B": "200,00 Euro",
      "C": "45,22 Euro",
      "D": "45,00 Euro"
    },
    "answer": "A",
    "explanation": "Die Steuer steckt im Bruttobetrag: Netto gleich 238 geteilt durch 1,19 gleich 200 Euro, die Steuer beträgt damit 38 Euro. 45,22 Euro entstehen, wenn man 19 Prozent vom Bruttobetrag nimmt, was die Steuer überschätzt.",
    "id": 650
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop hat variable Stückkosten von 22,00 Euro und anteilige Fixkosten von 16,00 Euro je Stück. Wie hoch ist die kurzfristige Preisuntergrenze?",
    "options": {
      "A": "16,00 Euro",
      "B": "22,00 Euro",
      "C": "19,00 Euro",
      "D": "38,00 Euro"
    },
    "answer": "B",
    "explanation": "Kurzfristig müssen nur die variablen Kosten gedeckt werden, weil die Fixkosten ohnehin anfallen. Die Vollkosten von 38 Euro wären die langfristige Untergrenze.",
    "id": 651
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Der Marktpreis eines Artikels liegt netto bei 49,90 Euro. Der Shop will 15 % Gewinn auf die Selbstkosten und rechnet mit 25 % Handlungskosten auf den Bezugspreis. Welcher Bezugspreis ist maximal vertretbar (Differenzkalkulation)?",
    "options": {
      "A": "29,94 Euro",
      "B": "43,39 Euro",
      "C": "35,64 Euro",
      "D": "34,71 Euro"
    },
    "answer": "D",
    "explanation": "Bei der Differenzkalkulation startet man beim Marktpreis und rechnet rückwärts: durch 1,15 für den Gewinn, dann durch 1,25 für die Handlungskosten. Das ergibt etwa 34,71 Euro. Addierte Zuschläge von 40 Prozent verfälschen das Ergebnis.",
    "id": 652
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop erhält beim Einkauf von 5 Stück à 12,40 Euro einen Mengenrabatt von 8 %. Was kostet die Lieferung?",
    "options": {
      "A": "54,00 Euro",
      "B": "57,04 Euro",
      "C": "11,41 Euro",
      "D": "62,00 Euro"
    },
    "answer": "B",
    "explanation": "Gesamtpreis 5 mal 12,40 gleich 62,00 Euro, davon 8 Prozent Rabatt ergeben 57,04 Euro. Der Rabatt bezieht sich auf den gesamten Warenwert und nicht auf einen Einzelpreis oder einen festen Betrag.",
    "id": 653
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Welche Formel für die Handelsspanne ist korrekt?",
    "options": {
      "A": "(Bezugspreis minus Verkaufspreis) geteilt durch Verkaufspreis mal 100",
      "B": "(Verkaufspreis minus Bezugspreis) geteilt durch Bezugspreis mal 100",
      "C": "Bezugspreis geteilt durch Verkaufspreis mal 100",
      "D": "(Verkaufspreis minus Bezugspreis) geteilt durch Verkaufspreis mal 100"
    },
    "answer": "D",
    "explanation": "Die Handelsspanne misst den Rohaufschlag in Prozent des Verkaufspreises. Bezieht man den Aufschlag auf den Bezugspreis, erhält man den Kalkulationszuschlag.",
    "id": 654
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop verkauft einen Rucksack für 29,90 Euro netto. Die variablen Stückkosten (Wareneinsatz, Versand, Zahlungsgebühr) betragen 18,40 Euro. Wie hoch ist der Deckungsbeitrag je Stück?",
    "options": {
      "A": "18,40 Euro",
      "B": "1,63 Euro",
      "C": "11,50 Euro",
      "D": "29,90 Euro"
    },
    "answer": "C",
    "explanation": "Der Stückdeckungsbeitrag ist Nettopreis minus variable Stückkosten, hier 11,50 Euro. Er deckt die Fixkosten und liefert danach den Gewinn.",
    "id": 655
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Der Stückdeckungsbeitrag beträgt 11,50 Euro, im Monat werden 1.200 Stück verkauft, die Fixkosten liegen bei 9.800 Euro. Wie hoch ist der Monatsgewinn?",
    "options": {
      "A": "5.800,00 Euro",
      "B": "4.000,00 Euro",
      "C": "13.800,00 Euro",
      "D": "23.600,00 Euro"
    },
    "answer": "B",
    "explanation": "Gesamtdeckungsbeitrag 13.800 Euro minus Fixkosten 9.800 Euro ergibt einen Gewinn von 4.000 Euro. Die Fixkosten dürfen nicht addiert werden.",
    "id": 656
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop hat Fixkosten von 24.000 Euro im Jahr. Ein Produkt wird für 45,00 Euro netto verkauft, die variablen Kosten liegen bei 30,00 Euro. Ab welcher Menge wird die Gewinnschwelle erreicht?",
    "options": {
      "A": "1.600 Stück",
      "B": "5.333 Stück",
      "C": "3.200 Stück",
      "D": "2.400 Stück"
    },
    "answer": "A",
    "explanation": "Break-even-Menge gleich Fixkosten geteilt durch Stückdeckungsbeitrag: 24.000 geteilt durch 15 gleich 1.600 Stück. Teilt man nur durch den Preis, wird der Beitrag zur Deckung überschätzt.",
    "id": 657
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Händler hat 18.000 Euro Fixkosten und eine Deckungsbeitragsquote von 40 Prozent. Bei welchem Umsatz liegt die Gewinnschwelle?",
    "options": {
      "A": "25.200 Euro",
      "B": "45.000 Euro",
      "C": "30.000 Euro",
      "D": "7.200 Euro"
    },
    "answer": "B",
    "explanation": "Break-even-Umsatz gleich Fixkosten geteilt durch Deckungsbeitragsquote: 18.000 geteilt durch 0,40 gleich 45.000 Euro. Bei diesem Umsatz decken 40 Prozent davon genau die Fixkosten.",
    "id": 658
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Die Planmenge liegt bei 2.000 Stück, die Break-even-Menge bei 1.600 Stück. Wie groß ist der Sicherheitsabstand in Prozent der Planmenge?",
    "options": {
      "A": "40 %",
      "B": "20 %",
      "C": "25 %",
      "D": "80 %"
    },
    "answer": "B",
    "explanation": "Sicherheitsabstand gleich (Planmenge minus Break-even-Menge) geteilt durch Planmenge: 400 geteilt durch 2.000 gleich 20 Prozent. 25 Prozent entstünden bei Bezug auf die Break-even-Menge.",
    "id": 659
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop hat freie Lagerkapazität. Ein B2B-Kunde bietet 500 Stück zu je 21,00 Euro an, die variablen Stückkosten liegen bei 18,00 Euro, die Fixkosten bleiben unverändert. Welche Aussage trifft zu?",
    "options": {
      "A": "Der Auftrag bringt etwas, wenn dafür zusätzliche Fixkosten entstehen.",
      "B": "Der Auftrag ist abzulehnen, weil der Preis unter den Vollkosten liegt.",
      "C": "Der Auftrag erhöht den Gewinn um 1.500 Euro und kann angenommen werden.",
      "D": "Der Auftrag steigert den Gewinn um 10.500 Euro und kann angenommen werden."
    },
    "answer": "C",
    "explanation": "Bei freier Kapazität zählt nur der zusätzliche Deckungsbeitrag: 500 mal 3 Euro gleich 1.500 Euro. Die Fixkosten fallen ohnehin an, daher ist ein Preis über den variablen Kosten annehmbar.",
    "id": 660
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Produkt A hat einen Stückdeckungsbeitrag von 12 Euro und braucht 3 Minuten Packzeit, Produkt B hat 15 Euro bei 5 Minuten. Die Packstation ist der Engpass. Welches Produkt sollte bevorzugt werden?",
    "options": {
      "A": "Produkt B mit 15,00 Euro Deckungsbeitrag je Stück",
      "B": "Produkt B mit 3,00 Euro Deckungsbeitrag je Packminute",
      "C": "Produkt A mit 4,00 Euro Deckungsbeitrag je Packminute",
      "D": "Beide sind gleichwertig, da die Summe gleich bleibt"
    },
    "answer": "C",
    "explanation": "Bei einem Engpass entscheidet der Deckungsbeitrag je Engpasseinheit: A erzielt 4 Euro je Minute, B nur 3 Euro. Der höhere Stückbeitrag von B führt in die Irre.",
    "id": 661
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Fixkosten 30.000 Euro, gewünschter Gewinn 12.000 Euro, Stückdeckungsbeitrag 14 Euro. Wie viele Stück müssen für den Zielgewinn abgesetzt werden?",
    "options": {
      "A": "3.000 Stück",
      "B": "2.143 Stück",
      "C": "3.857 Stück",
      "D": "857 Stück"
    },
    "answer": "A",
    "explanation": "Benötigt wird ein Gesamtdeckungsbeitrag von 42.000 Euro (Fixkosten plus Gewinn). 42.000 geteilt durch 14 ergibt 3.000 Stück. Ohne den Zielgewinn lägen die 2.143 Stück nur an der Gewinnschwelle.",
    "id": 662
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Preis 50 Euro, variable Kosten 30 Euro, Fixkosten 20.000 Euro. Der Preis wird um 10 Prozent gesenkt, die variablen Kosten bleiben gleich. Wie viele Stück sind nun mindestens zur Kostendeckung nötig?",
    "options": {
      "A": "1.100 Stück",
      "B": "1.500 Stück",
      "C": "1.334 Stück",
      "D": "1.000 Stück"
    },
    "answer": "C",
    "explanation": "Neuer Preis 45 Euro, neuer Stückdeckungsbeitrag 15 Euro. 20.000 geteilt durch 15 ergibt 1.333,3, aufgerundet 1.334 Stück. Vorher lag die Schwelle bei 1.000 Stück, die Preissenkung hebt sie um ein Drittel.",
    "id": 663
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Artikel kostet netto 80 Euro bei variablen Kosten von 52 Euro. Wie hoch ist die Deckungsbeitragsquote?",
    "options": {
      "A": "28 %",
      "B": "35 %",
      "C": "54 %",
      "D": "65 %"
    },
    "answer": "B",
    "explanation": "Quote gleich Deckungsbeitrag geteilt durch Nettoumsatz: 28 geteilt durch 80 gleich 35 Prozent. 65 Prozent wäre der Anteil der variablen Kosten am Preis.",
    "id": 664
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Die Fixkosten steigen um 6.000 Euro, der Stückdeckungsbeitrag liegt bei 12 Euro. Um wie viele Stück verschiebt sich die Gewinnschwelle?",
    "options": {
      "A": "Um 500 Stück nach unten",
      "B": "Um 500 Stück nach oben",
      "C": "Um 72.000 Stück nach oben",
      "D": "Um 2 Stück nach oben"
    },
    "answer": "B",
    "explanation": "Mehrfixkosten geteilt durch Stückdeckungsbeitrag: 6.000 geteilt durch 12 gleich 500 Stück. Höhere Fixkosten verschieben die Schwelle immer nach oben.",
    "id": 665
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop setzt 800 Stück ab, die Gewinnschwelle liegt bei 1.000 Stück, der Deckungsbeitrag beträgt 10 Euro je Stück. Wie hoch ist das Ergebnis?",
    "options": {
      "A": "Verlust von 8.000 Euro",
      "B": "Gewinn von 2.000 Euro",
      "C": "Verlust von 2.000 Euro",
      "D": "Gewinn von 0 Euro"
    },
    "answer": "C",
    "explanation": "Es fehlen 200 Stück bis zur Schwelle, jede Einheit deckt 10 Euro der Fixkosten. 200 mal 10 gleich 2.000 Euro nicht gedeckte Fixkosten.",
    "id": 666
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Eine Werbekampagne kostet 4.500 Euro und bringt 300 zusätzliche Verkäufe mit einem Stückdeckungsbeitrag von 18 Euro. Wie wirkt sie auf das Ergebnis?",
    "options": {
      "A": "Der Gewinn steigt um 900 Euro",
      "B": "Der Gewinn steigt um 5.400 Euro",
      "C": "Der Gewinn sinkt um 900 Euro",
      "D": "Das Ergebnis bleibt unverändert"
    },
    "answer": "A",
    "explanation": "Zusätzlicher Deckungsbeitrag 300 mal 18 gleich 5.400 Euro, abzüglich Kampagnenkosten 4.500 Euro bleiben 900 Euro Mehrgewinn.",
    "id": 667
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop gibt 10 Prozent Gutschein auf einen Artikel zu 60 Euro netto bei variablen Kosten von 36 Euro. Um wie viel Prozent sinkt der Stückdeckungsbeitrag?",
    "options": {
      "A": "Um 16,7 %",
      "B": "Um 10 %",
      "C": "Um 25 %",
      "D": "Um 6 %"
    },
    "answer": "C",
    "explanation": "Der Beitrag fällt von 24 Euro auf 18 Euro. Die Differenz von 6 Euro entspricht 25 Prozent des ursprünglichen Beitrags, obwohl der Preis nur um 10 Prozent sinkt.",
    "id": 668
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Artikel kostet netto 34,90 Euro. Wareneinsatz 19,20 Euro, Versandkosten 5,40 Euro, Zahlungsgebühr 1,5 Prozent vom Nettopreis. Wie hoch ist der Deckungsbeitrag nach diesen variablen Kosten?",
    "options": {
      "A": "10,82 Euro",
      "B": "10,30 Euro",
      "C": "9,78 Euro",
      "D": "15,70 Euro"
    },
    "answer": "C",
    "explanation": "Vom Preis werden Wareneinsatz, Versand und Zahlungsgebühr (0,52 Euro) abgezogen. Wer die Gebühr vergisst, erhält einen zu hohen Beitrag.",
    "id": 669
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Marktplatz-Artikel kostet 71,40 Euro brutto (19 % USt). Die Provision beträgt 15 Prozent vom Bruttopreis, Wareneinsatz 31,00 Euro, Versand 5,20 Euro. Wie hoch ist der Deckungsbeitrag?",
    "options": {
      "A": "23,80 Euro",
      "B": "24,49 Euro",
      "C": "14,80 Euro",
      "D": "13,09 Euro"
    },
    "answer": "D",
    "explanation": "Der Nettoerlös beträgt 60,00 Euro. Die Provision wird hier vom Bruttopreis berechnet (10,71 Euro). Der Deckungsbeitrag ist 60,00 minus 10,71 minus 31,00 minus 5,20 gleich 13,09 Euro.",
    "id": 670
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Modeshop versendet im Quartal 2.400 Pakete, davon kommen 372 Pakete mit Retoure zurück. Wie hoch ist die Retourenquote nach Sendungen?",
    "options": {
      "A": "18,3 %",
      "B": "1,6 %",
      "C": "15,5 %",
      "D": "645,2 %"
    },
    "answer": "C",
    "explanation": "Retourenquote gleich Retouren geteilt durch Sendungen: 372 geteilt durch 2.400 gleich 15,5 Prozent. Teilt man durch die behaltenen Pakete, erhält man einen zu hohen Wert.",
    "id": 671
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop erzielt 180.000 Euro Bruttoumsatz, Retouren haben einen Warenwert von 41.400 Euro. Wie hoch ist die wertmäßige Retourenquote?",
    "options": {
      "A": "77 %",
      "B": "30 %",
      "C": "23 %",
      "D": "18,4 %"
    },
    "answer": "C",
    "explanation": "41.400 geteilt durch 180.000 ergibt 23 Prozent. Die 77 Prozent sind der Anteil des behaltenen Umsatzes, nicht der Retourenanteil.",
    "id": 672
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Je Retoure fallen an: Rücksendelabel 4,90 Euro, Prüfung und Wiedereinlagerung 2,60 Euro, Wertminderung 3,10 Euro und nicht erstattete Zahlungsgebühr 0,45 Euro. Wie hoch sind die Retourenkosten bei 500 Retouren?",
    "options": {
      "A": "553 Euro",
      "B": "5.525 Euro",
      "C": "5.300 Euro",
      "D": "11,05 Euro"
    },
    "answer": "B",
    "explanation": "Kosten je Retoure 11,05 Euro, mal 500 ergibt 5.525 Euro. Wer die Zahlungsgebühr vergisst, kommt auf 5.300 Euro, und die Kosten je Stück sind nicht die Gesamtkosten.",
    "id": 673
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Händler hat 50.000 Euro Bruttoumsatz und eine wertmäßige Retourenquote von 18 Prozent. Wie hoch ist der Nettoumsatz nach Retouren?",
    "options": {
      "A": "42.373 Euro",
      "B": "41.000 Euro",
      "C": "59.000 Euro",
      "D": "9.000 Euro"
    },
    "answer": "B",
    "explanation": "Nach Abzug der Retouren (9.000 Euro) bleiben 41.000 Euro. Wer 18 Prozent addiert oder dividiert, rechnet in die falsche Richtung.",
    "id": 674
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Jede Retoure kostet einen Shop 8,50 Euro, die Retourenquote liegt bei 30 Prozent. Der Deckungsbeitrag vor Retouren beträgt 12,00 Euro je Bestellung. Wie hoch ist er nach Retourenkosten?",
    "options": {
      "A": "3,50 Euro",
      "B": "9,45 Euro",
      "C": "14,55 Euro",
      "D": "8,40 Euro"
    },
    "answer": "B",
    "explanation": "Erwartete Retourenkosten je Bestellung: 0,30 mal 8,50 gleich 2,55 Euro. Der Beitrag sinkt von 12,00 auf 9,45 Euro. Die vollen 8,50 Euro fallen nur bei den 30 Prozent der Bestellungen an.",
    "id": 675
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop versendet 10.000 Bestellungen im Jahr. Die Retourenquote sinkt von 22 auf 18 Prozent, jede Retoure kostet 9 Euro. Wie hoch ist die jährliche Ersparnis?",
    "options": {
      "A": "3.600 Euro",
      "B": "16.200 Euro",
      "C": "400 Euro",
      "D": "19.800 Euro"
    },
    "answer": "A",
    "explanation": "Die Quote fällt um 4 Prozentpunkte, das sind 400 Retouren weniger. 400 mal 9 Euro ergibt 3.600 Euro Ersparnis.",
    "id": 676
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Von 120 verkauften Jacken einer Größe werden 54 zurückgeschickt. Wie hoch ist die Retourenquote dieses Artikels?",
    "options": {
      "A": "31 %",
      "B": "54 %",
      "C": "55 %",
      "D": "45 %"
    },
    "answer": "D",
    "explanation": "54 geteilt durch 120 gleich 45 Prozent. Eine so hohe Quote deutet auf ein Passformproblem hin, das die Produktseite klären sollte.",
    "id": 677
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Eine Kampagne kostet 15.000 Euro und bringt 400 Neukunden. Wie hoch sind die Kundengewinnungskosten (CAC)?",
    "options": {
      "A": "6.000.000 Euro",
      "B": "37,50 Euro",
      "C": "0,03 Euro",
      "D": "375,00 Euro"
    },
    "answer": "B",
    "explanation": "CAC gleich Marketingausgaben geteilt durch Neukunden: 15.000 geteilt durch 400 gleich 37,50 Euro. Bestandskunden werden nicht mitgezählt.",
    "id": 678
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Im Quartal fallen 12.000 Euro für Anzeigen, 3.000 Euro für die Agentur und 5.000 Euro anteilige Personalkosten im Marketing an. Es kommen 500 Neukunden. Wie hoch ist der vollständige CAC?",
    "options": {
      "A": "24,00 Euro",
      "B": "30,00 Euro",
      "C": "10,00 Euro",
      "D": "40,00 Euro"
    },
    "answer": "D",
    "explanation": "Alle Kosten der Neukundengewinnung zählen: 20.000 Euro geteilt durch 500 gleich 40 Euro. Nur die Anzeigenkosten ergäben 24 Euro und unterschätzten den Aufwand.",
    "id": 679
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop hat einen durchschnittlichen Warenkorb von 62 Euro, 2,5 Bestellungen je Kunde und Jahr, eine Kundenlebensdauer von 4 Jahren und eine Marge von 30 Prozent. Wie hoch ist der Customer Lifetime Value?",
    "options": {
      "A": "74,40 Euro",
      "B": "46,50 Euro",
      "C": "620 Euro",
      "D": "186 Euro"
    },
    "answer": "D",
    "explanation": "CLV gleich Warenkorb mal Bestellungen je Jahr mal Jahre mal Marge: 62 mal 2,5 mal 4 mal 0,3 gleich 186 Euro. Ohne Marge wäre der Wert ein Umsatz und kein Ertrag.",
    "id": 680
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Der CLV beträgt 186 Euro, der CAC 62 Euro. Welches Verhältnis ergibt sich und wie ist es zu beurteilen?",
    "options": {
      "A": "0,33 zu 1, Wachstum ist gesichert",
      "B": "3 zu 1, der Shop verliert Geld",
      "C": "3 zu 1, gilt als gesunde Faustregel",
      "D": "1 zu 3, Neukunden sind unrentabel"
    },
    "answer": "C",
    "explanation": "186 geteilt durch 62 ergibt 3. Ein Verhältnis von etwa 3 zu 1 gilt oft als gesund, weil ein Kunde das Dreifache seiner Gewinnungskosten einbringt.",
    "id": 681
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Eine Google-Shopping-Kampagne kostet 4.000 Euro und erzielt 24.000 Euro Umsatz. Wie hoch ist der ROAS?",
    "options": {
      "A": "20,0 (2.000 %)",
      "B": "0,17 (17 %)",
      "C": "6,0 (600 %)",
      "D": "5,0 (500 %)"
    },
    "answer": "C",
    "explanation": "ROAS gleich Werbeumsatz geteilt durch Werbekosten: 24.000 geteilt durch 4.000 gleich 6. Der Wert 5 entstünde, wenn man vom Umsatz die Kosten abzieht und dann teilt.",
    "id": 682
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop hat eine Marge von 25 Prozent vor Werbekosten. Ab welchem ROAS ist die Kampagne gerade kostendeckend?",
    "options": {
      "A": "25,0",
      "B": "2,5",
      "C": "4,0",
      "D": "0,25"
    },
    "answer": "C",
    "explanation": "Break-even-ROAS gleich 1 geteilt durch Marge: 1 geteilt durch 0,25 gleich 4. Jeder Euro Werbekosten muss 4 Euro Umsatz bringen, damit die Marge ihn deckt.",
    "id": 683
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Eine Kampagne erzeugt 18.000 Euro Umsatz bei 35 Prozent Deckungsbeitrag. Sie kostet 4.500 Euro. Wie hoch ist der ROI?",
    "options": {
      "A": "300 %",
      "B": "40 %",
      "C": "25 %",
      "D": "140 %"
    },
    "answer": "B",
    "explanation": "Der Deckungsbeitrag beträgt 6.300 Euro. ROI gleich (6.300 minus 4.500) geteilt durch 4.500 gleich 40 Prozent. Der Umsatz selbst ist keine Gewinngröße.",
    "id": 684
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop hat 48.000 Sitzungen und 1.296 Bestellungen im Monat. Wie hoch ist die Conversion Rate?",
    "options": {
      "A": "27,0 %",
      "B": "0,3 %",
      "C": "2,7 %",
      "D": "37,0 %"
    },
    "answer": "C",
    "explanation": "Conversion Rate gleich Bestellungen geteilt durch Sitzungen mal 100: 1.296 geteilt durch 48.000 gleich 2,7 Prozent.",
    "id": 685
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Der Monatsumsatz beträgt 156.000 Euro aus 2.400 Bestellungen. Wie hoch ist der durchschnittliche Warenkorbwert (AOV)?",
    "options": {
      "A": "15,38 Euro",
      "B": "3,25 Euro",
      "C": "65,00 Euro",
      "D": "12,35 Euro"
    },
    "answer": "C",
    "explanation": "AOV gleich Umsatz geteilt durch Anzahl der Bestellungen: 156.000 geteilt durch 2.400 gleich 65 Euro.",
    "id": 686
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "5.000 Besucher legen Artikel in den Warenkorb, 3.600 von ihnen schließen den Kauf nicht ab. Wie hoch ist die Warenkorbabbruchquote?",
    "options": {
      "A": "28 %",
      "B": "139 %",
      "C": "36 %",
      "D": "72 %"
    },
    "answer": "D",
    "explanation": "3.600 geteilt durch 5.000 gleich 72 Prozent. Der Kaufabschluss liegt bei den restlichen 28 Prozent.",
    "id": 687
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Eine Anzeige wird 120.000 Mal eingeblendet und 1.440 Mal angeklickt. Wie hoch ist die Klickrate (CTR)?",
    "options": {
      "A": "12 %",
      "B": "1,2 %",
      "C": "83,3 %",
      "D": "0,12 %"
    },
    "answer": "B",
    "explanation": "CTR gleich Klicks geteilt durch Impressionen: 1.440 geteilt durch 120.000 gleich 0,012, also 1,2 Prozent.",
    "id": 688
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Eine Kampagne kostet 2.100 Euro und erzeugt 1.400 Klicks sowie 70 Bestellungen. Wie hoch sind CPC und CPO?",
    "options": {
      "A": "CPC 1,50 Euro, CPO 3,00 Euro",
      "B": "CPC 1,50 Euro, CPO 30,00 Euro",
      "C": "CPC 30,00 Euro, CPO 1,50 Euro",
      "D": "CPC 0,67 Euro, CPO 0,03 Euro"
    },
    "answer": "B",
    "explanation": "Kosten je Klick gleich 2.100 geteilt durch 1.400 gleich 1,50 Euro. Kosten je Bestellung gleich 2.100 geteilt durch 70 gleich 30 Euro. Die Werte dürfen nicht vertauscht werden.",
    "id": 689
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Eine Display-Kampagne kostet 3.600 Euro bei 450.000 Impressionen. Wie hoch ist der Tausenderkontaktpreis (CPM)?",
    "options": {
      "A": "125,00 Euro",
      "B": "0,01 Euro",
      "C": "80,00 Euro",
      "D": "8,00 Euro"
    },
    "answer": "D",
    "explanation": "CPM gleich Kosten geteilt durch Impressionen mal 1.000: 3.600 geteilt durch 450.000 mal 1.000 gleich 8 Euro.",
    "id": 690
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop hat 48.000 Besucher und 156.000 Euro Umsatz im Monat. Wie hoch ist der Umsatz je Besucher?",
    "options": {
      "A": "0,31 Euro",
      "B": "32,50 Euro",
      "C": "65,00 Euro",
      "D": "3,25 Euro"
    },
    "answer": "D",
    "explanation": "Umsatz je Besucher gleich 156.000 geteilt durch 48.000 gleich 3,25 Euro. Der Warenkorbwert von 65 Euro bezieht sich dagegen nur auf Bestellungen.",
    "id": 691
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop hat 12.000 Sitzungen, davon verlassen 5.400 die Seite nach einer Seite ohne Interaktion. Wie hoch ist die Absprungrate?",
    "options": {
      "A": "45 %",
      "B": "55 %",
      "C": "2,2 %",
      "D": "12,5 %"
    },
    "answer": "A",
    "explanation": "5.400 geteilt durch 12.000 gleich 45 Prozent. Die Absprungrate misst Einseitenbesuche ohne weitere Aktion.",
    "id": 692
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Newsletter geht an 12.500 Empfänger, 4.000 öffnen ihn, 500 klicken auf einen Link. Wie hoch ist die Click-to-Open-Rate?",
    "options": {
      "A": "12,5 %",
      "B": "31,25 %",
      "C": "3,125 %",
      "D": "4,0 %"
    },
    "answer": "A",
    "explanation": "Click-to-Open gleich Klicks geteilt durch Öffnungen: 500 geteilt durch 4.000 gleich 12,5 Prozent. Bezogen auf die Empfänger wären es nur 4 Prozent.",
    "id": 693
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Von 6.000 Kunden bestellen 1.800 innerhalb des Jahres erneut. Wie hoch ist die Wiederkaufsrate?",
    "options": {
      "A": "70 %",
      "B": "33 %",
      "C": "30 %",
      "D": "3,3 %"
    },
    "answer": "C",
    "explanation": "1.800 geteilt durch 6.000 gleich 30 Prozent. Die 70 Prozent sind die Kunden ohne Folgekauf.",
    "id": 694
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Zu Jahresbeginn hat ein Abo-Shop 8.000 Kunden, 560 kündigen im Jahr. Wie hoch ist die Abwanderungsquote (Churn)?",
    "options": {
      "A": "14,3 %",
      "B": "0,07 %",
      "C": "93 %",
      "D": "7 %"
    },
    "answer": "D",
    "explanation": "560 geteilt durch 8.000 gleich 0,07, also 7 Prozent. Die Quote bezieht sich auf den Anfangsbestand.",
    "id": 695
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Der Umsatz stieg von 1.250.000 Euro im Vorjahr auf 1.437.500 Euro. Wie hoch ist das Umsatzwachstum?",
    "options": {
      "A": "87,5 %",
      "B": "13 %",
      "C": "18,75 %",
      "D": "15 %"
    },
    "answer": "D",
    "explanation": "Der Zuwachs von 187.500 Euro geteilt durch das Vorjahr 1.250.000 Euro ergibt 15 Prozent. Als Bezug dient immer der frühere Wert.",
    "id": 696
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Bestandskunden stehen für 62 Prozent eines Jahresumsatzes von 800.000 Euro. Wie hoch ist der Umsatz mit Neukunden?",
    "options": {
      "A": "490.323 Euro",
      "B": "496.000 Euro",
      "C": "304.000 Euro",
      "D": "738.000 Euro"
    },
    "answer": "C",
    "explanation": "Neukunden machen 38 Prozent aus: 800.000 mal 0,38 gleich 304.000 Euro. Die 496.000 Euro sind der Bestandskundenumsatz.",
    "id": 697
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Der Wareneinsatz im Jahr beträgt 480.000 Euro, der durchschnittliche Lagerbestand 80.000 Euro. Wie hoch sind Lagerumschlag und durchschnittliche Lagerdauer (360 Tage)?",
    "options": {
      "A": "Umschlag 6, Lagerdauer 60 Tage",
      "B": "Umschlag 0,17, Lagerdauer 60 Tage",
      "C": "Umschlag 6, Lagerdauer 6 Tage",
      "D": "Umschlag 60, Lagerdauer 6 Tage"
    },
    "answer": "A",
    "explanation": "Umschlagshäufigkeit gleich 480.000 geteilt durch 80.000 gleich 6. Lagerdauer gleich 360 geteilt durch 6 gleich 60 Tage. Je höher der Umschlag, desto kürzer die Lagerdauer.",
    "id": 698
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Der Anfangsbestand eines Jahres liegt bei 90.000 Euro, der Endbestand bei 70.000 Euro. Wie hoch ist der durchschnittliche Lagerbestand?",
    "options": {
      "A": "70.000 Euro",
      "B": "80.000 Euro",
      "C": "20.000 Euro",
      "D": "160.000 Euro"
    },
    "answer": "B",
    "explanation": "Der Durchschnitt aus Anfangs- und Endbestand beträgt (90.000 plus 70.000) geteilt durch 2 gleich 80.000 Euro. Die Summe oder die Differenz ist keine Durchschnittsgröße.",
    "id": 699
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Lager enthält 1.800 Stück eines Artikels, der Absatz beträgt 30 Stück am Tag. Wie lange reicht der Bestand?",
    "options": {
      "A": "6 Tage",
      "B": "54 Tage",
      "C": "600 Tage",
      "D": "60 Tage"
    },
    "answer": "D",
    "explanation": "Reichweite gleich Bestand geteilt durch Tagesabsatz: 1.800 geteilt durch 30 gleich 60 Tage.",
    "id": 700
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Flüssige Mittel 45.000 Euro, Forderungen 75.000 Euro, Vorräte 60.000 Euro, kurzfristige Verbindlichkeiten 90.000 Euro. Wie hoch ist die Liquidität 1. Grades?",
    "options": {
      "A": "67 %",
      "B": "133 %",
      "C": "200 %",
      "D": "50 %"
    },
    "answer": "D",
    "explanation": "Liquidität 1. Grades gleich liquide Mittel geteilt durch kurzfristige Verbindlichkeiten: 45.000 geteilt durch 90.000 gleich 50 Prozent. 133 Prozent ist die Liquidität 2. Grades, 200 Prozent die 3. Grades.",
    "id": 701
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Mit denselben Werten (flüssige Mittel 45.000, Forderungen 75.000, Vorräte 60.000, kurzfristige Verbindlichkeiten 90.000 Euro): Wie hoch ist die Liquidität 2. Grades?",
    "options": {
      "A": "200 %",
      "B": "133 %",
      "C": "50 %",
      "D": "83 %"
    },
    "answer": "B",
    "explanation": "Zur Liquidität 2. Grades zählen liquide Mittel und Forderungen: 120.000 geteilt durch 90.000 gleich 133 Prozent. Vorräte sind dabei nicht enthalten.",
    "id": 702
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop erzielt bei 600.000 Euro Umsatz einen Gewinn von 36.000 Euro. Wie hoch ist die Umsatzrentabilität?",
    "options": {
      "A": "6 %",
      "B": "0,6 %",
      "C": "36 %",
      "D": "16,7 %"
    },
    "answer": "A",
    "explanation": "Umsatzrentabilität gleich Gewinn geteilt durch Umsatz: 36.000 geteilt durch 600.000 gleich 6 Prozent.",
    "id": 703
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Händler erzielt 250.000 Euro Umsatz bei einem Wareneinsatz von 160.000 Euro. Wie hoch ist die Bruttomarge?",
    "options": {
      "A": "90 %",
      "B": "56,3 %",
      "C": "36 %",
      "D": "64 %"
    },
    "answer": "C",
    "explanation": "Rohertrag gleich 90.000 Euro, Bruttomarge gleich 90.000 geteilt durch 250.000 gleich 36 Prozent. Die 64 Prozent sind der Wareneinsatzanteil.",
    "id": 704
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Unternehmen erwirtschaftet 48.000 Euro Gewinn bei 400.000 Euro Eigenkapital. Wie hoch ist die Eigenkapitalrentabilität?",
    "options": {
      "A": "12 %",
      "B": "1,2 %",
      "C": "8,3 %",
      "D": "48 %"
    },
    "answer": "A",
    "explanation": "48.000 geteilt durch 400.000 gleich 12 Prozent. Die Eigenkapitalrentabilität zeigt, wie gut das eingesetzte Eigenkapital verzinst wird.",
    "id": 705
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Gewinn 48.000 Euro, Fremdkapitalzinsen 12.000 Euro, Gesamtkapital 600.000 Euro. Wie hoch ist die Gesamtkapitalrentabilität?",
    "options": {
      "A": "8 %",
      "B": "12 %",
      "C": "2 %",
      "D": "10 %"
    },
    "answer": "D",
    "explanation": "Gesamtkapitalrentabilität gleich (Gewinn plus Fremdkapitalzinsen) geteilt durch Gesamtkapital: 60.000 geteilt durch 600.000 gleich 10 Prozent. Ohne die Zinsen kämen 8 Prozent heraus.",
    "id": 706
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Kredit über 20.000 Euro wird mit 6 Prozent verzinst und 90 Tage in Anspruch genommen (360-Tage-Jahr). Wie hoch sind die Zinsen?",
    "options": {
      "A": "75 Euro",
      "B": "300 Euro",
      "C": "30 Euro",
      "D": "1.200 Euro"
    },
    "answer": "B",
    "explanation": "Zinsen gleich Kapital mal Zinssatz mal Tage geteilt durch 360: 20.000 mal 0,06 mal 90 geteilt durch 360 gleich 300 Euro.",
    "id": 707
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Lagerregal kostet 12.000 Euro netto, die Nutzungsdauer beträgt 5 Jahre, der Restwert null. Wie hoch ist die jährliche lineare Abschreibung?",
    "options": {
      "A": "2.400 Euro",
      "B": "60.000 Euro",
      "C": "3.000 Euro",
      "D": "2.000 Euro"
    },
    "answer": "A",
    "explanation": "Lineare Abschreibung gleich Anschaffungskosten geteilt durch Nutzungsdauer: 12.000 geteilt durch 5 gleich 2.400 Euro jährlich.",
    "id": 708
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Gerät für 20.000 Euro wird degressiv mit 25 Prozent vom Buchwert abgeschrieben. Wie hoch ist die Abschreibung im zweiten Jahr?",
    "options": {
      "A": "3.750 Euro",
      "B": "15.000 Euro",
      "C": "5.000 Euro",
      "D": "4.000 Euro"
    },
    "answer": "A",
    "explanation": "Im ersten Jahr sind es 5.000 Euro, der Buchwert sinkt auf 15.000 Euro. Im zweiten Jahr beträgt die Abschreibung 25 Prozent davon, also 3.750 Euro.",
    "id": 709
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop kauft Ware über 1.200 US-Dollar ein, der Kurs beträgt 1,08 US-Dollar je Euro. Wie hoch ist der Betrag in Euro?",
    "options": {
      "A": "1.296,00 Euro",
      "B": "1.198,92 Euro",
      "C": "1.111,11 Euro",
      "D": "1.008,40 Euro"
    },
    "answer": "C",
    "explanation": "Bei der Notierung 1,08 Dollar je Euro wird durch den Kurs geteilt: 1.200 geteilt durch 1,08 gleich 1.111,11 Euro. Multiplizieren würde den Betrag zu hoch ausweisen.",
    "id": 710
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Zahlungsdienst berechnet 2,0 Prozent plus 0,35 Euro je Transaktion. Wie hoch ist die Gebühr bei einem Warenkorb von 80,00 Euro?",
    "options": {
      "A": "1,60 Euro",
      "B": "1,95 Euro",
      "C": "16,35 Euro",
      "D": "80,35 Euro"
    },
    "answer": "B",
    "explanation": "Gebühr gleich 2 Prozent von 80 Euro (1,60 Euro) plus fester Anteil 0,35 Euro, also 1,95 Euro.",
    "id": 711
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shopsystem wird per Nutzwertanalyse gewählt. Gewichte: Funktionsumfang 50 %, Kosten 30 %, Support 20 %. System Alpha erhält 8, 6 und 9 Punkte, System Beta 7, 9 und 6 Punkte. Welches Ergebnis ist richtig?",
    "options": {
      "A": "Alpha 7,6 Punkte, Beta 7,4 Punkte, Beta liegt vorn",
      "B": "Alpha 7,7 Punkte, Beta 7,3 Punkte, Beta liegt vorn",
      "C": "Beide Systeme erreichen 7,3 Punkte und sind gleichwertig",
      "D": "Alpha 7,6 Punkte, Beta 7,4 Punkte, Alpha liegt vorn"
    },
    "answer": "D",
    "explanation": "Jede Punktzahl wird mit ihrem Gewicht multipliziert und summiert: Alpha 4,0 plus 1,8 plus 1,8 gleich 7,6, Beta 3,5 plus 2,7 plus 1,2 gleich 7,4. Ein ungewichteter Durchschnitt würde die Gewichtung ignorieren und ein falsches Bild geben.",
    "id": 712
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Zwei Fulfillment-Dienstleister werden bewertet: Lieferzeit 40 %, Preis 35 %, Retourenabwicklung 25 %. Dienstleister X erhält 5, 9 und 7 Punkte, Dienstleister Y 8, 6 und 6 Punkte. Welche Aussage stimmt?",
    "options": {
      "A": "X gewinnt mit 6,90 gegen 6,80 Punkte",
      "B": "Y gewinnt mit 6,67 gegen 7,00 Punkte",
      "C": "Y gewinnt mit 6,80 gegen 6,90 Punkte",
      "D": "Beide erreichen genau 6,90 Punkte und liegen gleichauf"
    },
    "answer": "A",
    "explanation": "Gewichtete Summen: X gleich 2,0 plus 3,15 plus 1,75 gleich 6,90, Y gleich 3,2 plus 2,1 plus 1,5 gleich 6,80. Y hat zwar die beste Lieferzeit, verliert aber wegen der schwächeren Preis- und Retourenwerte knapp.",
    "id": 713
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Händler kalkuliert eine Lampe: Bezugspreis 36,00 Euro, Handlungskosten 20 %, Gewinn 15 %, keine Skonti und Rabatte, Umsatzsteuer 19 %. Wie hoch ist der Bruttoverkaufspreis?",
    "options": {
      "A": "49,68 Euro",
      "B": "48,60 Euro",
      "C": "57,83 Euro",
      "D": "59,12 Euro"
    },
    "answer": "D",
    "explanation": "Handlungskosten und Gewinn wirken nacheinander: 36 mal 1,20 gleich 43,20 Euro Selbstkosten, mal 1,15 gleich 49,68 Euro netto, mal 1,19 gleich 59,12 Euro brutto. Addierte Zuschläge von 35 Prozent führen zu einem zu niedrigen Preis.",
    "id": 714
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop kauft 200 Stück für insgesamt 1.640,00 Euro netto. Für den Transport fallen 120,00 Euro an. Wie hoch ist der Bezugspreis je Stück?",
    "options": {
      "A": "8,80 Euro",
      "B": "8,20 Euro",
      "C": "880,00 Euro",
      "D": "0,60 Euro"
    },
    "answer": "A",
    "explanation": "Zum Warenwert gehören die Bezugskosten: 1.760 Euro geteilt durch 200 Stück ergibt 8,80 Euro. Nur der Warenwert ergäbe 8,20 Euro.",
    "id": 715
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Händler kalkuliert mit einem Kalkulationsfaktor von 1,6 auf den Bezugspreis von 45,00 Euro. Wie hoch ist der Nettoverkaufspreis und wie hoch der Zuschlag?",
    "options": {
      "A": "28,13 Euro und 60 %",
      "B": "72,00 Euro und 37,5 %",
      "C": "61,60 Euro und 60 %",
      "D": "72,00 Euro und 60 %"
    },
    "answer": "D",
    "explanation": "45 mal 1,6 gleich 72 Euro. Der Zuschlag ist der Faktor minus 1, also 60 Prozent. Die Handelsspanne dagegen läge bei 37,5 Prozent.",
    "id": 716
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop gewährt auf den Listenpreis von 250,00 Euro netto 10 Prozent Kundenrabatt und 2 Prozent Skonto. Welchen Betrag zahlt der Kunde netto bei Skontoabzug?",
    "options": {
      "A": "245,00 Euro",
      "B": "220,00 Euro",
      "C": "225,00 Euro",
      "D": "220,50 Euro"
    },
    "answer": "D",
    "explanation": "Zuerst der Rabatt: 225 Euro, dann das Skonto auf den Zielpreis: 225 mal 0,98 gleich 220,50 Euro. Beide Abzüge dürfen nicht einfach zu 12 Prozent addiert werden.",
    "id": 717
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Welche Aussage zur Preisuntergrenze ist korrekt?",
    "options": {
      "A": "Die Preisuntergrenze liegt kurzfristig wie langfristig beim Marktpreis der Konkurrenz im Segment.",
      "B": "Kurzfristig müssen die Vollkosten gedeckt werden, langfristig reichen die variablen Stückkosten.",
      "C": "Kurzfristig reichen die variablen Stückkosten, langfristig müssen die Vollkosten gedeckt sein.",
      "D": "Die Preisuntergrenze entspricht kurzfristig wie langfristig dem Bezugspreis ohne Zuschläge."
    },
    "answer": "C",
    "explanation": "Solange Kapazität frei ist, tragen zusätzliche Aufträge zur Fixkostendeckung bei, wenn der Preis über den variablen Kosten liegt. Auf Dauer müssen auch die Fixkosten und ein Gewinn verdient werden.",
    "id": 718
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Welche Aussage zum Deckungsbeitrag ist FALSCH?",
    "options": {
      "A": "Ein positiver Deckungsbeitrag bedeutet immer, dass der Betrieb insgesamt Gewinn macht.",
      "B": "Er trägt zur Deckung der Fixkosten bei und liefert danach den Gewinn des Betriebs.",
      "C": "Er kann je Stück, je Produkt oder für das gesamte Sortiment des Shops betrachtet werden.",
      "D": "Er ergibt sich aus dem Erlös abzüglich der variablen Kosten je Einheit oder Produkt."
    },
    "answer": "A",
    "explanation": "Ein positiver Beitrag sagt nur, dass ein Produkt Fixkosten mittragen kann. Ob insgesamt ein Gewinn entsteht, hängt davon ab, ob die Summe aller Beiträge die Fixkosten übersteigt.",
    "id": 719
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Welche Kennzahl zeigt, wie oft sich das durchschnittlich gebundene Lager im Jahr durch Verkäufe erneuert?",
    "options": {
      "A": "Lagerumschlagshäufigkeit",
      "B": "Kapitalumschlag der Forderungen",
      "C": "Retourenquote",
      "D": "Lagerreichweite"
    },
    "answer": "A",
    "explanation": "Umschlagshäufigkeit gleich Wareneinsatz geteilt durch durchschnittlichen Lagerbestand. Sie gibt die Zahl der Erneuerungen an, die Reichweite dagegen nur die Zeit bis zum Aufbrauchen.",
    "id": 720
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop senkt sein Lager von durchschnittlich 100.000 auf 80.000 Euro bei gleichem Wareneinsatz von 400.000 Euro. Wie verändert sich die Umschlagshäufigkeit?",
    "options": {
      "A": "Von 4 auf 5",
      "B": "Von 5 auf 4",
      "C": "Von 0,25 auf 0,2",
      "D": "Von 4 auf 4,5"
    },
    "answer": "A",
    "explanation": "Vorher 400.000 geteilt durch 100.000 gleich 4, nachher geteilt durch 80.000 gleich 5. Weniger gebundenes Kapital erhöht die Umschlagshäufigkeit und verkürzt die Lagerdauer von 90 auf 72 Tage.",
    "id": 721
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop hat zwei Kanäle: Eigener Shop (Umsatz 300.000 Euro, variable Kosten 195.000 Euro) und Marktplatz (Umsatz 200.000 Euro, variable Kosten 150.000 Euro). Welcher Kanal hat die höhere Deckungsbeitragsquote?",
    "options": {
      "A": "Beide Kanäle liegen bei 30 %",
      "B": "Marktplatz mit 35 % gegenüber 25 %",
      "C": "Eigener Shop mit 35 % gegenüber 25 %",
      "D": "Eigener Shop mit 65 % gegenüber 75 %"
    },
    "answer": "C",
    "explanation": "Shop: 105.000 geteilt durch 300.000 gleich 35 Prozent. Marktplatz: 50.000 geteilt durch 200.000 gleich 25 Prozent. Der Marktplatz hat zwar Reichweite, aber einen kleineren Beitrag je Euro Umsatz.",
    "id": 722
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop hat die Produkte X (500 Stück, Deckungsbeitrag 8 Euro) und Y (300 Stück, Deckungsbeitrag 20 Euro). Die Fixkosten betragen 9.000 Euro. Wie hoch ist der Gesamtgewinn?",
    "options": {
      "A": "-3.000 Euro",
      "B": "-5.000 Euro",
      "C": "10.000 Euro",
      "D": "1.000 Euro"
    },
    "answer": "D",
    "explanation": "Die Beiträge werden addiert: 4.000 plus 6.000 gleich 10.000 Euro. Nach Abzug der Fixkosten bleibt ein Gewinn von 1.000 Euro. Beide Produkte tragen gemeinsam die Fixkosten.",
    "id": 723
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Händler hat 40 Prozent Handelsspanne und verkauft zu 150,00 Euro netto. Wie hoch war der Bezugspreis?",
    "options": {
      "A": "90,00 Euro",
      "B": "110,00 Euro",
      "C": "60,00 Euro",
      "D": "105,00 Euro"
    },
    "answer": "A",
    "explanation": "Bei einer Spanne von 40 Prozent entfallen 60 Prozent des Verkaufspreises auf den Bezug: 150 mal 0,6 gleich 90 Euro. Wer stattdessen 40 Prozent aufschlägt oder abzieht, nutzt die falsche Bezugsgröße.",
    "id": 724
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Der Bezugspreis beträgt 90 Euro, der Zielverkaufspreis netto 126 Euro. Wie hoch ist der Rohgewinn je Stück und die Handelsspanne?",
    "options": {
      "A": "126 Euro und 28,6 %",
      "B": "36 Euro und 71,4 %",
      "C": "36 Euro und 28,6 %",
      "D": "36 Euro und 40 %"
    },
    "answer": "C",
    "explanation": "Rohgewinn gleich 126 minus 90 gleich 36 Euro. Die Spanne bezieht sich auf den Verkaufspreis: 36 geteilt durch 126 gleich 28,6 Prozent. Bezogen auf den Einkauf wären es 40 Prozent Zuschlag.",
    "id": 725
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop verlangt für eine Sendung 4,90 Euro Versand brutto. Die enthaltene Umsatzsteuer beträgt 19 Prozent. Welcher Nettobetrag verbleibt dem Shop?",
    "options": {
      "A": "4,12 Euro",
      "B": "3,97 Euro",
      "C": "4,71 Euro",
      "D": "0,93 Euro"
    },
    "answer": "A",
    "explanation": "Netto gleich Brutto geteilt durch 1,19: 4,90 geteilt durch 1,19 gleich 4,12 Euro. Rechnet man 19 Prozent vom Bruttobetrag ab, erhält man 3,97 Euro und damit einen zu niedrigen Wert.",
    "id": 726
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Händler zahlt bei einer Eingangsrechnung innerhalb der Skontofrist. Welche Wirkung hat das auf den Bezugspreis?",
    "options": {
      "A": "Der Bezugspreis steigt, weil die Zahlungsmittel früher abfließen.",
      "B": "Der Bezugspreis bleibt gleich, das Skonto wird als Finanzertrag gebucht.",
      "C": "Die Umsatzsteuer verändert sich, der Nettopreis des Bezugs bleibt gleich.",
      "D": "Der Bezugspreis sinkt, da Skonto eine Anschaffungspreisminderung ist."
    },
    "answer": "D",
    "explanation": "Skonto mindert die Anschaffungskosten der Ware und damit den Bezugspreis. Auch die Vorsteuer wird entsprechend berichtigt.",
    "id": 727
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Gründer will einen Break-even beim Umsatz von 120.000 Euro erreichen. Die Fixkosten betragen 30.000 Euro. Welche Deckungsbeitragsquote ist dafür nötig?",
    "options": {
      "A": "4 %",
      "B": "25 %",
      "C": "75 %",
      "D": "40 %"
    },
    "answer": "B",
    "explanation": "Quote gleich Fixkosten geteilt durch Break-even-Umsatz: 30.000 geteilt durch 120.000 gleich 25 Prozent. Genau dann ist der Deckungsbeitrag gleich den Fixkosten.",
    "id": 728
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Eine Tabelle zeigt für drei Artikel den Stückdeckungsbeitrag: A 9 Euro, B 14 Euro, C 6 Euro. Der Absatz beträgt 400, 150 und 900 Stück. Welcher Artikel liefert den höchsten Gesamtbeitrag?",
    "options": {
      "A": "Artikel B mit 2.100 Euro",
      "B": "Artikel B mit 5.400 Euro",
      "C": "Artikel C mit 5.400 Euro",
      "D": "Artikel A mit 3.600 Euro"
    },
    "answer": "C",
    "explanation": "A bringt 3.600, B 2.100 und C 5.400 Euro. Der höchste Stückbeitrag (B) führt nicht automatisch zum höchsten Gesamtbeitrag, weil die Absatzmenge mitzählt.",
    "id": 729
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop hat 2.000 Bestellungen, 70 Prozent davon enthalten Gratisversand. Der Versand kostet den Shop 4,20 Euro je Sendung. Wie hoch sind die Versandkosten für diese Gratissendungen?",
    "options": {
      "A": "8.400 Euro",
      "B": "980 Euro",
      "C": "2.520 Euro",
      "D": "5.880 Euro"
    },
    "answer": "D",
    "explanation": "1.400 Gratissendungen mal 4,20 Euro gleich 5.880 Euro. Diese Kosten sind variabel und gehören bei jedem Artikel in die Deckungsbeitragsrechnung.",
    "id": 730
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Welche Kennzahl beschreibt den Anteil der Kunden, die nach der ersten Bestellung erneut kaufen?",
    "options": {
      "A": "Absprungrate",
      "B": "Klickrate",
      "C": "Kapitalumschlag",
      "D": "Wiederkaufsrate"
    },
    "answer": "D",
    "explanation": "Die Wiederkaufsrate setzt Kunden mit Folgekauf ins Verhältnis zu allen Kunden. Absprung und Klickrate beziehen sich auf Besuche und Anzeigen.",
    "id": 731
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop hat 8.000 Besucher mit 2 Prozent Conversion Rate und einem Warenkorbwert von 70 Euro. Wie hoch ist der Umsatz?",
    "options": {
      "A": "112 Euro",
      "B": "560.000 Euro",
      "C": "11.200 Euro",
      "D": "112.000 Euro"
    },
    "answer": "C",
    "explanation": "Bestellungen 160 mal 70 Euro gleich 11.200 Euro. Die Conversion Rate wirkt auf die Besucherzahl, der Warenkorbwert auf die Bestellungen.",
    "id": 732
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Die Conversion Rate steigt von 2 auf 2,5 Prozent bei 40.000 Besuchern und 60 Euro Warenkorbwert. Welcher Mehrumsatz folgt?",
    "options": {
      "A": "12.000 Euro",
      "B": "1.200.000 Euro",
      "C": "120 Euro",
      "D": "60.000 Euro"
    },
    "answer": "A",
    "explanation": "200 zusätzliche Bestellungen mal 60 Euro gleich 12.000 Euro. Die Zahl 60.000 wäre der gesamte Umsatz bei 2,5 Prozent, nicht der Zuwachs.",
    "id": 733
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop investiert 9.000 Euro in einen Relaunch. Er erwartet monatlich 1.500 Euro zusätzlichen Deckungsbeitrag. Nach wie vielen Monaten hat sich die Investition amortisiert?",
    "options": {
      "A": "Nach 6 Monaten",
      "B": "Nach 9 Monaten",
      "C": "Nach 13,5 Monaten",
      "D": "Nach 3 Monaten"
    },
    "answer": "A",
    "explanation": "Amortisationszeit gleich Investition geteilt durch monatlichen Rückfluss: 9.000 geteilt durch 1.500 gleich 6 Monate.",
    "id": 734
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop weist im Monat 19.000 Euro Umsatzsteuer aus Verkäufen und 12.400 Euro Vorsteuer aus Einkäufen aus. Wie hoch ist die Zahllast an das Finanzamt?",
    "options": {
      "A": "12.400 Euro",
      "B": "6.600 Euro",
      "C": "8.600 Euro",
      "D": "31.400 Euro"
    },
    "answer": "B",
    "explanation": "Zahllast gleich Umsatzsteuer minus Vorsteuer: 19.000 minus 12.400 gleich 6.600 Euro. Die Vorsteuer wird mit der geschuldeten Steuer verrechnet.",
    "id": 735
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Neukunde kostet 45 Euro CAC, jede Bestellung bringt 15 Euro Deckungsbeitrag, der Kunde bestellt einmal je Quartal. Nach welcher Zeit ist der CAC amortisiert?",
    "options": {
      "A": "Nach 3 Monaten",
      "B": "Nach 9 Monaten",
      "C": "Nach 12 Monaten",
      "D": "Nach 3 Jahren"
    },
    "answer": "B",
    "explanation": "45 geteilt durch 15 gleich 3 Bestellungen. Bei einer Bestellung je Quartal dauert das 9 Monate. Der Umsatz zählt hier nicht, nur der Deckungsbeitrag.",
    "id": 736
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Das Lager bindet im Schnitt 80.000 Euro, der Kapitalkostensatz beträgt 5 Prozent. Wie hoch sind die jährlichen Zinskosten der Lagerhaltung?",
    "options": {
      "A": "400 Euro",
      "B": "4.000 Euro",
      "C": "84.000 Euro",
      "D": "16.000 Euro"
    },
    "answer": "B",
    "explanation": "80.000 mal 0,05 gleich 4.000 Euro im Jahr. Je niedriger die Kapitalbindung, desto geringer die Zinskosten, was für ein schnelleres Lager spricht.",
    "id": 737
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Artikel kostet 100 Euro netto bei variablen Kosten von 60 Euro. Es wird ein Rabatt von 10 Prozent gewährt. Um wie viel Prozent muss der Absatz mindestens steigen, damit der Gesamtdeckungsbeitrag gleich bleibt?",
    "options": {
      "A": "Um 10 %",
      "B": "Um 33,3 %",
      "C": "Um 11,1 %",
      "D": "Um 25 %"
    },
    "answer": "B",
    "explanation": "Der Beitrag fällt von 40 auf 30 Euro. Um den alten Gesamtbetrag zu halten, braucht man 40 geteilt durch 30, also 133,3 Prozent der Menge. Ein Plus von 10 Prozent reicht daher nicht.",
    "id": 738
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop prüft, ob Gratisversand ab 60 Euro Bestellwert lohnt. Bisher beträgt der Durchschnittswert 52 Euro bei 30 Prozent Marge. Welche Aussage ist richtig?",
    "options": {
      "A": "Die Marge sinkt nicht, weil der Kunde den Versand ohnehin bereits mit dem Warenwert zahlt.",
      "B": "Der Warenkorbwert spielt für die Rentabilität des Gratisversands keine Rolle bei der Planung.",
      "C": "Der Versandkostenvorteil muss durch mehr Warenkorbwert und Marge gegenfinanziert werden.",
      "D": "Gratisversand ist rentabel, weil er die Conversion Rate und den Umsatz steigert."
    },
    "answer": "C",
    "explanation": "Gratisversand erhöht die variablen Kosten je Bestellung. Er rechnet sich nur, wenn Conversion und Warenkorbwert so stark steigen, dass der zusätzliche Deckungsbeitrag die Versandkosten übersteigt.",
    "id": 739
  },
  {
    "domain": "kalkulation_kennzahlen",
    "question": "Ein Shop hat einen Gewinn von 90.000 Euro, einen Umsatz von 1.500.000 Euro und ein Gesamtkapital von 750.000 Euro. Wie hoch ist der Kapitalumschlag?",
    "options": {
      "A": "2,0",
      "B": "0,5",
      "C": "16,7",
      "D": "6,0"
    },
    "answer": "A",
    "explanation": "Kapitalumschlag gleich Umsatz geteilt durch Gesamtkapital: 1.500.000 geteilt durch 750.000 gleich 2. Das Kapital wird zweimal im Jahr durch Umsatz umgesetzt.",
    "id": 740
  },
  {
    "domain": "controlling_analyse",
    "question": "Welche Aussage beschreibt ein internes Kontrollsystem (IKS) in einem Onlinehandelsunternehmen zutreffend?",
    "options": {
      "A": "Es ist eine gesetzliche Prüfung, die das Finanzamt im Betrieb regelmäßig durchführt und abnimmt.",
      "B": "Es beschreibt die Überwachung der Beschäftigten im Lager durch Kameras und Zugangskontrollen.",
      "C": "Es bezeichnet die Software, in der die Kundendaten des Webshops gespeichert und ausgewertet werden.",
      "D": "Es bündelt Regeln und Maßnahmen, die Fehler und Betrug verhindern und die Verlässlichkeit der Zahlen sichern."
    },
    "answer": "D",
    "explanation": "Ein IKS besteht aus organisatorischen und technischen Regeln, mit denen Fehler und Missbrauch vermieden oder entdeckt werden. Es ist keine Behördenprüfung, keine Datenbanksoftware und nicht auf Überwachung beschränkt.",
    "id": 741
  },
  {
    "domain": "controlling_analyse",
    "question": "Eine Mitarbeiterin legt neue Lieferanten an, löst Bestellungen aus und gibt die zugehörigen Rechnungen zur Zahlung frei. Welches Kontrollprinzip wird dadurch verletzt?",
    "options": {
      "A": "Das Prinzip der Funktionstrennung",
      "B": "Das Prinzip der Wirtschaftlichkeit",
      "C": "Das Prinzip der Wesentlichkeit",
      "D": "Das Prinzip der Einzelbewertung"
    },
    "answer": "A",
    "explanation": "Wer anlegt, bestellt und zahlt, kann Betrug oder Fehler allein verbergen. Funktionstrennung verteilt unvereinbare Aufgaben auf verschiedene Personen. Wesentlichkeit und Einzelbewertung sind Grundsätze der Rechnungslegung, Wirtschaftlichkeit betrifft die Mittelverwendung, Fristenkongruenz die Finanzierung.",
    "id": 742
  },
  {
    "domain": "controlling_analyse",
    "question": "In einem Shopunternehmen müssen Überweisungen über 5.000 Euro von zwei Personen freigegeben werden. Wie heißt diese Kontrollmaßnahme?",
    "options": {
      "A": "Realisationsprinzip der Rechnungslegung",
      "B": "Verursachungsprinzip der Kostenrechnung",
      "C": "Vier-Augen-Prinzip",
      "D": "Ausnahmeprinzip nach Wesentlichkeit"
    },
    "answer": "C",
    "explanation": "Beim Vier-Augen-Prinzip prüft und bestätigt eine zweite Person eine kritische Handlung. Die übrigen Begriffe stammen aus anderen Bereichen wie Controlling oder Rechnungslegung und beschreiben keine Freigaberegel.",
    "id": 743
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Onlineshop plante für den Monat 250.000 Euro Umsatz und erzielte 232.500 Euro. Wie hoch ist die relative Abweichung vom Plan?",
    "options": {
      "A": "minus 7,5 Prozent",
      "B": "minus 7,0 Prozent",
      "C": "minus 17,5 Prozent",
      "D": "plus 7,0 Prozent"
    },
    "answer": "B",
    "explanation": "Die Differenz beträgt 17.500 Euro unter Plan. Bezogen auf den Planwert von 250.000 Euro sind das minus 7,0 Prozent. Wer durch den Istwert teilt, erhält fälschlich 7,5 Prozent, und das Vorzeichen muss negativ sein.",
    "id": 744
  },
  {
    "domain": "controlling_analyse",
    "question": "Für eine Kampagne wurden 8.000 Euro Werbekosten eingesetzt, die Kampagne löste 36.000 Euro Umsatz aus. Wie hoch ist der ROAS?",
    "options": {
      "A": "0,22 (also 22 Prozent)",
      "B": "5,5 (also 550 Prozent)",
      "C": "3,5 (also 350 Prozent)",
      "D": "4,5 (also 450 Prozent)"
    },
    "answer": "D",
    "explanation": "ROAS ist der Umsatz je Euro Werbeausgabe: 36.000 geteilt durch 8.000 ergibt 4,5. Der Wert 3,5 entstünde, wenn man die Werbekosten vom Umsatz abzieht, und der Kehrwert beschreibt etwas anderes.",
    "id": 745
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Händler hat flüssige Mittel von 40.000 Euro, Forderungen von 60.000 Euro, Vorräte von 25.000 Euro und kurzfristige Verbindlichkeiten von 80.000 Euro. Wie hoch ist die Liquidität 2. Grades?",
    "options": {
      "A": "125 Prozent",
      "B": "156 Prozent",
      "C": "80 Prozent",
      "D": "50 Prozent"
    },
    "answer": "A",
    "explanation": "Liquidität 2. Grades = (flüssige Mittel plus Forderungen) geteilt durch kurzfristige Verbindlichkeiten, also 100.000 geteilt durch 80.000 gleich 125 Prozent. 50 Prozent wäre der 1. Grad, 156 Prozent bezieht die Vorräte ein.",
    "id": 746
  },
  {
    "domain": "controlling_analyse",
    "question": "Der Wareneinsatz eines Shops beträgt im Jahr 480.000 Euro, der durchschnittliche Lagerbestand 60.000 Euro. Wie hoch ist die Lagerumschlagshäufigkeit?",
    "options": {
      "A": "420,0",
      "B": "8,0",
      "C": "12,0",
      "D": "0,125"
    },
    "answer": "B",
    "explanation": "Die Umschlagshäufigkeit ergibt sich aus Wareneinsatz geteilt durch durchschnittlichen Lagerbestand: 480.000 durch 60.000 gleich 8. Der Wert 0,125 ist der Kehrwert, die anderen Werte folgen aus falschen Rechenwegen.",
    "id": 747
  },
  {
    "domain": "controlling_analyse",
    "question": "Die Lagerumschlagshäufigkeit eines Händlers beträgt 6. Wie lang liegt eine Ware im Durchschnitt im Lager, wenn mit 360 Tagen gerechnet wird?",
    "options": {
      "A": "30 Tage",
      "B": "6 Tage",
      "C": "60 Tage",
      "D": "90 Tage"
    },
    "answer": "C",
    "explanation": "Die durchschnittliche Lagerdauer ist 360 Tage geteilt durch die Umschlagshäufigkeit, hier 360 durch 6 gleich 60 Tage. Eine kürzere Dauer würde eine höhere Umschlagshäufigkeit voraussetzen.",
    "id": 748
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Shop erzielt 600.000 Euro Umsatz und 36.000 Euro Gewinn. Wie hoch ist die Umsatzrentabilität?",
    "options": {
      "A": "6 Prozent",
      "B": "16,7 Prozent",
      "C": "60 Prozent",
      "D": "0,6 Prozent"
    },
    "answer": "A",
    "explanation": "Umsatzrentabilität = Gewinn geteilt durch Umsatz mal 100: 36.000 durch 600.000 gleich 6 Prozent. Der Wert 16,7 Prozent ergibt sich, wenn man den Umsatz durch den Gewinn teilt.",
    "id": 749
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Unternehmen hat 150.000 Euro Eigenkapital bei einem Gesamtkapital von 600.000 Euro. Wie hoch ist die Eigenkapitalquote?",
    "options": {
      "A": "75 Prozent",
      "B": "25 Prozent",
      "C": "4 Prozent",
      "D": "40 Prozent"
    },
    "answer": "B",
    "explanation": "Die Eigenkapitalquote ist Eigenkapital geteilt durch Gesamtkapital: 150.000 durch 600.000 gleich 25 Prozent. Der Wert 75 Prozent wäre die Fremdkapitalquote.",
    "id": 750
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Modehändler versendet 8.000 Artikel und erhält 1.120 Artikel zurück. Wie hoch ist die Retourenquote nach Stück?",
    "options": {
      "A": "7,1 Prozent",
      "B": "86 Prozent",
      "C": "11,2 Prozent",
      "D": "14 Prozent"
    },
    "answer": "D",
    "explanation": "Retourenquote = zurückgesendete Artikel geteilt durch versendete Artikel: 1.120 durch 8.000 gleich 14 Prozent. 86 Prozent ist der Anteil der behaltenen Artikel.",
    "id": 751
  },
  {
    "domain": "controlling_analyse",
    "question": "Pro Retoure entstehen einem Händler 9,50 Euro Kosten für Rücktransport, Prüfung und Wiedereinlagerung. Es kommen 1.120 Retouren an. Wie hoch sind die Retourenkosten?",
    "options": {
      "A": "1.064 Euro",
      "B": "9.500 Euro",
      "C": "10.640 Euro",
      "D": "11.200 Euro"
    },
    "answer": "C",
    "explanation": "Die Kosten ergeben sich aus Anzahl mal Stückkosten: 1.120 mal 9,50 Euro gleich 10.640 Euro. Die anderen Werte entstehen durch Rechen- oder Stellenfehler.",
    "id": 752
  },
  {
    "domain": "controlling_analyse",
    "question": "Im Quartal wurden 24.000 Euro Marketingkosten und 6.000 Euro Vertriebskosten angesetzt, es kamen 400 Neukunden. Wie hoch sind die Kundenakquisitionskosten (CAC)?",
    "options": {
      "A": "60 Euro je Neukunde",
      "B": "12.000 Euro je Neukunde",
      "C": "75 Euro je Neukunde",
      "D": "15 Euro je Neukunde"
    },
    "answer": "C",
    "explanation": "CAC = gesamte Akquisitionskosten geteilt durch Neukunden: 30.000 durch 400 gleich 75 Euro. Wer nur die Marketingkosten nimmt, erhält 60 Euro und unterschlägt die Vertriebskosten.",
    "id": 753
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Kunde bestellt im Schnitt viermal im Jahr für je 60 Euro, die Marge liegt bei 30 Prozent, die Kundenbeziehung dauert drei Jahre. Wie hoch ist der Customer Lifetime Value (Deckungsbeitrag)?",
    "options": {
      "A": "216 Euro",
      "B": "720 Euro",
      "C": "18 Euro",
      "D": "72 Euro"
    },
    "answer": "A",
    "explanation": "Je Bestellung bleiben 18 Euro Marge, je Jahr 72 Euro, über drei Jahre 216 Euro. Der Wert 720 Euro ist der Umsatz über die gesamte Dauer und kein Ertragswert.",
    "id": 754
  },
  {
    "domain": "controlling_analyse",
    "question": "Fixkosten betragen 45.000 Euro, der Verkaufspreis liegt bei 80 Euro, die variablen Kosten bei 50 Euro je Stück. Ab welcher Menge wird die Gewinnschwelle erreicht?",
    "options": {
      "A": "562 Stück",
      "B": "1.500 Stück",
      "C": "3.750 Stück",
      "D": "900 Stück"
    },
    "answer": "B",
    "explanation": "Der Deckungsbeitrag je Stück beträgt 30 Euro, die Gewinnschwelle liegt bei 45.000 geteilt durch 30 gleich 1.500 Stück. 562 Stück ergäbe sich, wenn man mit dem Preis statt dem Deckungsbeitrag rechnet.",
    "id": 755
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Shop hat 200.000 Euro Umsatz, 130.000 Euro variable Kosten und 50.000 Euro Fixkosten. Wie hoch ist das Betriebsergebnis?",
    "options": {
      "A": "70.000 Euro",
      "B": "150.000 Euro",
      "C": "80.000 Euro",
      "D": "20.000 Euro"
    },
    "answer": "D",
    "explanation": "Der Gesamtdeckungsbeitrag beträgt 70.000 Euro, nach Abzug der Fixkosten von 50.000 Euro bleiben 20.000 Euro. Die Zahl 70.000 Euro ist nur der Deckungsbeitrag vor Fixkosten.",
    "id": 756
  },
  {
    "domain": "controlling_analyse",
    "question": "Geplant waren 10.000 Pakete zu 2,80 Euro Versandkosten, tatsächlich wurden 10.500 Pakete zu 3,10 Euro versendet. Wie hoch ist die Preisabweichung (auf Basis der Istmenge)?",
    "options": {
      "A": "3.150 Euro",
      "B": "3.000 Euro",
      "C": "1.400 Euro",
      "D": "4.550 Euro"
    },
    "answer": "A",
    "explanation": "Preisabweichung = (Istpreis minus Planpreis) mal Istmenge: 0,30 mal 10.500 gleich 3.150 Euro. 1.400 Euro ist die Mengenabweichung, 4.550 Euro die Gesamtabweichung.",
    "id": 757
  },
  {
    "domain": "controlling_analyse",
    "question": "Welche Aussage zur ABC-Analyse im Sortiment eines Onlinehändlers trifft zu?",
    "options": {
      "A": "A-Artikel sind die mengenmäßig häufigsten und wertmäßig unbedeutendsten Artikel.",
      "B": "Die Analyse teilt Artikel nach dem Alphabet ihrer Bezeichnung in drei Gruppen ein.",
      "C": "C-Artikel erzeugen den größten Umsatzanteil und werden daher am engsten gesteuert.",
      "D": "A-Artikel machen mengenmäßig einen kleinen, wertmäßig aber den größten Anteil aus."
    },
    "answer": "D",
    "explanation": "Die ABC-Analyse klassifiziert nach Wertanteil. A-Artikel sind wenige, aber umsatzstark und verdienen die intensivste Steuerung. C-Artikel sind zahlreich und wertmäßig gering.",
    "id": 758
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Shop hat Forderungen von 90.000 Euro und einen Jahresumsatz von 1.080.000 Euro (360 Tage). Wie lang ist die durchschnittliche Forderungslaufzeit?",
    "options": {
      "A": "3 Tage",
      "B": "30 Tage",
      "C": "12 Tage",
      "D": "90 Tage"
    },
    "answer": "B",
    "explanation": "Die Laufzeit ist Forderungen geteilt durch Umsatz mal 360 Tage: 90.000 durch 1.080.000 mal 360 gleich 30 Tage. Das ist die Zeitspanne, bis das Geld im Schnitt eingeht.",
    "id": 759
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Lieferant gewährt 2 Prozent Skonto bei Zahlung innerhalb von 10 Tagen, das Zahlungsziel beträgt 30 Tage. Wie hoch ist der effektive Jahreszins des Skontos (gerundet)?",
    "options": {
      "A": "24,0 Prozent",
      "B": "73,5 Prozent",
      "C": "36,7 Prozent",
      "D": "2,0 Prozent"
    },
    "answer": "C",
    "explanation": "Der Zeitvorteil beträgt 20 Tage. Die Rendite ist 2 geteilt durch 98 mal 360 durch 20, also rund 36,7 Prozent. Skonto lohnt sich meist auch bei Kreditaufnahme.",
    "id": 760
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Händler hat eine Umsatzrentabilität von 5 Prozent und einen Kapitalumschlag von 2,4. Wie hoch ist der ROI nach dem DuPont-Schema?",
    "options": {
      "A": "7,4 Prozent",
      "B": "2,1 Prozent",
      "C": "12 Prozent",
      "D": "0,12 Prozent"
    },
    "answer": "C",
    "explanation": "Nach DuPont gilt ROI = Umsatzrentabilität mal Kapitalumschlag, also 5 Prozent mal 2,4 gleich 12 Prozent. Die Werte werden multipliziert und nicht addiert.",
    "id": 761
  },
  {
    "domain": "controlling_analyse",
    "question": "Gewinn 40.000 Euro, Fremdkapitalzinsen 10.000 Euro, Gesamtkapital 500.000 Euro. Wie hoch ist die Gesamtkapitalrentabilität?",
    "options": {
      "A": "8 Prozent",
      "B": "10 Prozent",
      "C": "12,5 Prozent",
      "D": "2 Prozent"
    },
    "answer": "B",
    "explanation": "Gesamtkapitalrentabilität = (Gewinn plus Fremdkapitalzinsen) geteilt durch Gesamtkapital: 50.000 durch 500.000 gleich 10 Prozent. Ohne die Zinsen käme man auf 8 Prozent.",
    "id": 762
  },
  {
    "domain": "controlling_analyse",
    "question": "Von 10.000 Bestellungen wurden 9.600 fristgerecht und vollständig geliefert. Wie hoch ist der Lieferservicegrad?",
    "options": {
      "A": "96 Prozent",
      "B": "104 Prozent",
      "C": "4 Prozent",
      "D": "9,6 Prozent"
    },
    "answer": "A",
    "explanation": "Lieferservicegrad = termingerechte und vollständige Lieferungen geteilt durch alle Aufträge: 9.600 durch 10.000 gleich 96 Prozent. 4 Prozent wäre die Quote der Problemfälle.",
    "id": 763
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Shop erzielte 180.000 Euro Umsatz mit 2.400 Bestellungen. Wie hoch ist der durchschnittliche Warenkorbwert (AOV)?",
    "options": {
      "A": "13,33 Euro",
      "B": "432.000 Euro",
      "C": "7,50 Euro",
      "D": "75 Euro"
    },
    "answer": "D",
    "explanation": "Der AOV ist Umsatz geteilt durch Bestellungen: 180.000 durch 2.400 gleich 75 Euro. 13,33 Euro ergibt sich, wenn man die Division umdreht und mit 1.000 skaliert.",
    "id": 764
  },
  {
    "domain": "controlling_analyse",
    "question": "Das Marketing kostete 18.000 Euro und brachte 1.200 Bestellungen. Wie hoch sind die Kosten je Bestellung (CPO)?",
    "options": {
      "A": "66,67 Euro",
      "B": "21.600.000 Euro",
      "C": "1,50 Euro",
      "D": "15 Euro"
    },
    "answer": "D",
    "explanation": "CPO = Marketingkosten geteilt durch Bestellungen: 18.000 durch 1.200 gleich 15 Euro. Die anderen Zahlen entstehen durch umgekehrte Division oder Multiplikation.",
    "id": 765
  },
  {
    "domain": "controlling_analyse",
    "question": "Im Lager wurden 3.000 Sendungen kommissioniert, 45 davon fehlerhaft. Wie hoch ist die Kommissionierfehlerquote?",
    "options": {
      "A": "1,5 Prozent",
      "B": "15 Prozent",
      "C": "6,7 Prozent",
      "D": "0,15 Prozent"
    },
    "answer": "A",
    "explanation": "Fehlerquote = fehlerhafte Sendungen geteilt durch alle Sendungen: 45 durch 3.000 gleich 1,5 Prozent. Eine Verschiebung des Kommas würde den Wert um das Zehnfache verfälschen.",
    "id": 766
  },
  {
    "domain": "controlling_analyse",
    "question": "Von 1.800 Kunden bestellten im Folgejahr 540 erneut. Wie hoch ist die Wiederkaufsrate?",
    "options": {
      "A": "3,3 Prozent",
      "B": "30 Prozent",
      "C": "70 Prozent",
      "D": "540 Prozent"
    },
    "answer": "B",
    "explanation": "Wiederkaufsrate = wiederkehrende Kunden geteilt durch alle Kunden: 540 durch 1.800 gleich 30 Prozent. 70 Prozent beschreibt die Kunden, die nicht erneut gekauft haben.",
    "id": 767
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Abo-Shop startet den Monat mit 2.000 Abonnenten und verliert im Monat 150. Wie hoch ist die Kündigungsquote (Churn Rate)?",
    "options": {
      "A": "13,3 Prozent",
      "B": "15 Prozent",
      "C": "7,5 Prozent",
      "D": "0,75 Prozent"
    },
    "answer": "C",
    "explanation": "Churn Rate = verlorene Kunden geteilt durch Kunden zu Beginn: 150 durch 2.000 gleich 7,5 Prozent. Der Wert 13,3 entsteht, wenn man 2.000 durch 150 teilt, also den Kehrwert bildet.",
    "id": 768
  },
  {
    "domain": "controlling_analyse",
    "question": "Eine Kundenbefragung ergibt 50 Prozent Promotoren, 30 Prozent Passive und 20 Prozent Detraktoren. Wie hoch ist der Net Promoter Score?",
    "options": {
      "A": "20",
      "B": "80",
      "C": "30",
      "D": "70"
    },
    "answer": "C",
    "explanation": "Der NPS ist der Anteil der Promotoren minus der Anteil der Detraktoren: 50 minus 20 gleich 30. Passive gehen nicht in die Rechnung ein.",
    "id": 769
  },
  {
    "domain": "controlling_analyse",
    "question": "Der Absatzprognose lag 100 Stück zugrunde, tatsächlich verkauft wurden 130. Wie lautet die neue Prognose nach exponentieller Glättung mit Alpha 0,4?",
    "options": {
      "A": "130 Stück",
      "B": "112 Stück",
      "C": "115 Stück",
      "D": "118 Stück"
    },
    "answer": "B",
    "explanation": "Neue Prognose = alte Prognose plus Alpha mal Abweichung: 100 plus 0,4 mal 30 gleich 112. Je kleiner Alpha, desto träger reagiert die Prognose auf den aktuellen Wert.",
    "id": 770
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Shop-Relaunch kostet 60.000 Euro und erwirtschaftet jährlich 24.000 Euro zusätzlichen Überschuss. Wie lang ist die statische Amortisationsdauer?",
    "options": {
      "A": "4 Jahre",
      "B": "0,4 Jahre",
      "C": "36 Monate",
      "D": "2,5 Jahre"
    },
    "answer": "D",
    "explanation": "Die Amortisationsdauer ist Investition geteilt durch jährlichen Rückfluss: 60.000 durch 24.000 gleich 2,5 Jahre. Der Kehrwert 0,4 wäre eine Rendite und keine Dauer.",
    "id": 771
  },
  {
    "domain": "controlling_analyse",
    "question": "Eine Investition kostet 100.000 Euro und bringt in Jahr 1 und Jahr 2 jeweils 60.000 Euro Rückfluss. Der Kalkulationszins beträgt 10 Prozent. Wie hoch ist der Kapitalwert (gerundet)?",
    "options": {
      "A": "etwa plus 4.132 Euro",
      "B": "etwa minus 4.132 Euro",
      "C": "etwa plus 20.000 Euro",
      "D": "etwa plus 4.545 Euro"
    },
    "answer": "A",
    "explanation": "Abgezinst ergeben sich 54.545 plus 49.587, zusammen 104.132 Euro. Nach Abzug der Anschaffung bleiben etwa 4.132 Euro. Ohne Abzinsung entstünden fälschlich 20.000 Euro.",
    "id": 772
  },
  {
    "domain": "controlling_analyse",
    "question": "Die Fixkosten eines Shops betragen 60.000 Euro, die Deckungsbeitragsquote liegt bei 40 Prozent. Bei welchem Umsatz liegt die Gewinnschwelle?",
    "options": {
      "A": "100.000 Euro",
      "B": "150.000 Euro",
      "C": "240.000 Euro",
      "D": "24.000 Euro"
    },
    "answer": "B",
    "explanation": "Die Gewinnschwelle im Umsatz ist Fixkosten geteilt durch Deckungsbeitragsquote: 60.000 durch 0,4 gleich 150.000 Euro. Wer mit 0,4 multipliziert, landet bei 24.000 Euro.",
    "id": 773
  },
  {
    "domain": "controlling_analyse",
    "question": "Zwei Zahlungsdienstleister werden verglichen. Gewichtung: Kosten 50 Prozent, Sicherheit 30 Prozent, Bedienkomfort 20 Prozent. Anbieter A erhält 8, 6 und 5 Punkte, Anbieter B erhält 6, 9 und 8 Punkte. Wie lautet das Ergebnis der Nutzwertanalyse?",
    "options": {
      "A": "Beide liegen mit 7,0 Punkten gleichauf.",
      "B": "Anbieter B gewinnt mit 7,8 gegenüber 6,8 Punkten.",
      "C": "Anbieter A gewinnt mit 6,8 gegenüber 6,3 Punkten.",
      "D": "Anbieter B gewinnt mit 7,3 gegenüber 6,8 Punkten."
    },
    "answer": "D",
    "explanation": "A erhält 4,0 plus 1,8 plus 1,0 gleich 6,8 Punkte, B erhält 3,0 plus 2,7 plus 1,6 gleich 7,3 Punkte. Die gewichtete Summe entscheidet, nicht die höchste Einzelwertung.",
    "id": 774
  },
  {
    "domain": "controlling_analyse",
    "question": "Am Packplatz (Engpass) ergibt Produkt X einen Deckungsbeitrag von 12 Euro bei 4 Minuten Packzeit, Produkt Y 8 Euro bei 2 Minuten. Welches Produkt sollte bei knapper Packkapazität bevorzugt werden?",
    "options": {
      "A": "Produkt Y mit 4 Euro Deckungsbeitrag je Engpassminute",
      "B": "Produkt X mit 3 Euro Deckungsbeitrag je Engpassminute",
      "C": "Beide gleichrangig, da der Gesamtdeckungsbeitrag zählt",
      "D": "Produkt X mit 12 Euro Deckungsbeitrag je Stück"
    },
    "answer": "A",
    "explanation": "Bei einem Engpass entscheidet der Deckungsbeitrag je Engpasseinheit: X bringt 3 Euro, Y 4 Euro je Minute. Der höhere Stückbeitrag allein führt hier in die Irre.",
    "id": 775
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Eigenlager kostet 20.000 Euro Fixkosten je Monat plus 1,50 Euro je Paket, ein Fulfillment-Dienstleister verlangt 3,50 Euro je Paket ohne Fixkosten. Ab welcher Monatsmenge ist das Eigenlager günstiger?",
    "options": {
      "A": "Ab mehr als 4.000 Paketen",
      "B": "Ab mehr als 5.714 Paketen",
      "C": "Ab mehr als 10.000 Paketen",
      "D": "Ab mehr als 20.000 Paketen"
    },
    "answer": "C",
    "explanation": "Der kritische Wert folgt aus 20.000 plus 1,50 mal x gleich 3,50 mal x. Die Differenz von 2,00 Euro je Paket ergibt 20.000 durch 2 gleich 10.000 Pakete.",
    "id": 776
  },
  {
    "domain": "controlling_analyse",
    "question": "Geplant war ein Klickpreis von 0,60 Euro, tatsächlich wurden 0,75 Euro je Klick gezahlt. Um wie viel Prozent liegt der CPC über Plan?",
    "options": {
      "A": "20 Prozent",
      "B": "15 Prozent",
      "C": "125 Prozent",
      "D": "25 Prozent"
    },
    "answer": "D",
    "explanation": "Die Abweichung beträgt 0,15 Euro, bezogen auf den Planwert 0,60 Euro sind das 25 Prozent. Wer durch den Istwert teilt, erhält 20 Prozent.",
    "id": 777
  },
  {
    "domain": "controlling_analyse",
    "question": "Marketingausgaben von 42.000 Euro stehen einem Umsatz von 560.000 Euro gegenüber. Wie hoch ist die Marketingkostenquote?",
    "options": {
      "A": "75 Prozent",
      "B": "7,5 Prozent",
      "C": "0,75 Prozent",
      "D": "13,3 Prozent"
    },
    "answer": "B",
    "explanation": "Marketingkostenquote = Marketingkosten geteilt durch Umsatz: 42.000 durch 560.000 gleich 7,5 Prozent. 13,3 Prozent ist der Kehrwert.",
    "id": 778
  },
  {
    "domain": "controlling_analyse",
    "question": "Die Monatsumsätze betrugen 120.000, 135.000 und 150.000 Euro. Wie lautet die Prognose für den Folgemonat nach dem einfachen gleitenden Dreimonatsdurchschnitt?",
    "options": {
      "A": "135.000 Euro",
      "B": "405.000 Euro",
      "C": "150.000 Euro",
      "D": "125.000 Euro"
    },
    "answer": "A",
    "explanation": "Der Durchschnitt aus 120.000, 135.000 und 150.000 Euro beträgt 135.000 Euro. Die Summe von 405.000 Euro ist kein Durchschnitt.",
    "id": 779
  },
  {
    "domain": "controlling_analyse",
    "question": "Schuhe: 2.000 Bestellungen mit 30 Prozent Retourenquote. Zubehör: 3.000 Bestellungen mit 10 Prozent. Wie hoch ist die Gesamtretourenquote?",
    "options": {
      "A": "16 Prozent",
      "B": "40 Prozent",
      "C": "18 Prozent",
      "D": "20 Prozent"
    },
    "answer": "C",
    "explanation": "Gewichtet ergeben sich 600 plus 300 gleich 900 Retouren bei 5.000 Bestellungen, also 18 Prozent. Der einfache Mittelwert von 20 Prozent ignoriert die unterschiedliche Bestellzahl.",
    "id": 780
  },
  {
    "domain": "controlling_analyse",
    "question": "Was ist der wichtigste Zweck eines Soll-Ist-Vergleichs im Controlling eines Onlinehändlers?",
    "options": {
      "A": "Abweichungen von der Planung sichtbar machen, ihre Ursachen klären und Gegenmaßnahmen einleiten",
      "B": "Die Istwerte an das Finanzamt melden und die Steuerschuld für den Zeitraum festsetzen",
      "C": "Den Zeitraum abschließend dokumentieren und die Istwerte als verbindlichen Plan für das nächste Jahr festschreiben",
      "D": "Die Leistung der einzelnen Beschäftigten bewerten und daraus die Gehälter für das Folgejahr festlegen"
    },
    "answer": "A",
    "explanation": "Der Vergleich zeigt, wo Planung und Wirklichkeit auseinanderliegen. Daraus folgen Ursachenanalyse und Maßnahmen. Er ersetzt weder Steuerermittlung noch Personalbewertung, und Pläne werden nicht nachträglich angeglichen.",
    "id": 781
  },
  {
    "domain": "controlling_analyse",
    "question": "Der Umsatz liegt zwei Monate in Folge 12 Prozent unter Plan. Was ist der sinnvollste nächste Schritt?",
    "options": {
      "A": "Den Plan für die Folgemonate unverändert lassen und die Abweichung erst am Jahresende im Abschluss prüfen",
      "B": "Die Preise im Sortiment pauschal um 10 Prozent senken und die Werbung unverändert weiterlaufen lassen",
      "C": "Das Werbebudget für die nächsten Monate verdoppeln, damit der Umsatz ansteigt, und Ursachen später klären",
      "D": "Die Ursachen systematisch ermitteln, etwa Traffic, Conversion, Preise und Verfügbarkeit, und erst danach Maßnahmen wählen"
    },
    "answer": "D",
    "explanation": "Ohne Ursachenanalyse bleiben Maßnahmen Zufall. Mehr Werbung oder pauschale Preissenkungen können Geld kosten, ohne das eigentliche Problem zu lösen.",
    "id": 782
  },
  {
    "domain": "controlling_analyse",
    "question": "Welche Kennzahl ist ein typischer Frühindikator für den Umsatz der nächsten Wochen im Onlineshop?",
    "options": {
      "A": "Der im Jahresabschluss des vergangenen Jahres ausgewiesene Jahresüberschuss",
      "B": "Der Umsatz des abgeschlossenen Vorjahres",
      "C": "Die Zahl der Warenkörbe und Merklisten-Einträge pro Tag",
      "D": "Die Höhe der Abschreibungen auf die Lagerausstattung"
    },
    "answer": "C",
    "explanation": "Frühindikatoren wie Warenkörbe und Merklisten laufen der Entwicklung voraus. Umsatz des Vorjahres, Jahresüberschuss und Abschreibungen beschreiben Vergangenes.",
    "id": 783
  },
  {
    "domain": "controlling_analyse",
    "question": "Welche vier Perspektiven enthält die klassische Balanced Scorecard?",
    "options": {
      "A": "Stärken, Schwächen, Chancen und Risiken als Felder der Situationsanalyse eines Unternehmens",
      "B": "Finanzen, Kunden, interne Prozesse sowie Lernen und Entwicklung",
      "C": "Preis, Produkt, Platzierung und Promotion",
      "D": "Planung, Durchführung, Kontrolle und Abschluss"
    },
    "answer": "B",
    "explanation": "Die Balanced Scorecard verbindet Finanz-, Kunden-, Prozess- und Lern- und Entwicklungsperspektive. Die anderen Aufzählungen sind Marketing-Mix, SWOT-Analyse und ein Projektablauf.",
    "id": 784
  },
  {
    "domain": "controlling_analyse",
    "question": "Was beschreibt die Absprungrate (Bounce Rate) in der Webanalyse?",
    "options": {
      "A": "Den Anteil der Warenkörbe, die von den Besuchern nicht bis zum Kauf abgeschlossen werden",
      "B": "Den Anteil der Newsletter, die nach dem Versand nicht beim Empfänger zugestellt werden können",
      "C": "Den Anteil der Bestellungen, die vom Kunden innerhalb der Frist widerrufen und zurückgesendet werden",
      "D": "Den Anteil der Sitzungen, in denen nach nur einer Seite ohne weitere Interaktion verlassen wird"
    },
    "answer": "D",
    "explanation": "Die Absprungrate misst Einzelseitenbesuche ohne Interaktion. Abgebrochene Warenkörbe, Widerrufe und Zustellfehler sind eigene Kennzahlen.",
    "id": 785
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Kunde sieht eine Anzeige, klickt später auf einen Newsletter und kauft schließlich über eine Suchanzeige. Beim Last-Click-Modell wird der Erlös zugerechnet:",
    "options": {
      "A": "vollständig dem Newsletter als mittlerem Kontakt",
      "B": "vollständig der Suchanzeige als letztem Kontaktpunkt",
      "C": "vollständig der ersten Anzeige als Erstkontakt",
      "D": "zu gleichen Teilen allen drei Kontaktpunkten"
    },
    "answer": "B",
    "explanation": "Das Last-Click-Modell gibt den gesamten Wert dem letzten Kontakt vor dem Kauf. Gleiche Teile wären ein lineares Modell, die erste Anzeige das First-Click-Modell.",
    "id": 786
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Shop will Analyse-Cookies zur Reichweitenmessung setzen, die für den Betrieb nicht technisch erforderlich sind. Was gilt dafür nach dem TDDDG grundsätzlich?",
    "options": {
      "A": "Sie dürfen erst nach vorheriger informierter Einwilligung des Nutzers gesetzt werden.",
      "B": "Sie sind erlaubt, wenn der Nutzer dem Setzen nachträglich widersprechen kann.",
      "C": "Sie sind erlaubt, wenn der Shop eine Datenschutzerklärung veröffentlicht und die Cookies benennt.",
      "D": "Sie dürfen bei Kunden mit Kundenkonto ohne Einwilligung gesetzt werden."
    },
    "answer": "A",
    "explanation": "Nicht erforderliche Speicher- und Zugriffsvorgänge auf Endgeräten brauchen eine Einwilligung vorab (TDDDG, ergänzt durch die DSGVO). Ein späterer Widerspruch genügt nicht.",
    "id": 787
  },
  {
    "domain": "controlling_analyse",
    "question": "Nach dem Prinzip der minimalen Rechte im Berechtigungskonzept erhält ein Mitarbeiter im Kundenservice:",
    "options": {
      "A": "dieselben Rechte wie die Teamleitung, um Vertretungen zu erleichtern",
      "B": "Administratorrechte, damit Störungen schnell behoben werden können",
      "C": "nur die Zugriffsrechte, die er für seine Aufgaben tatsächlich benötigt",
      "D": "Rechte nach Betriebszugehörigkeit, unabhängig vom Aufgabenbereich"
    },
    "answer": "C",
    "explanation": "Berechtigungen orientieren sich an Aufgaben, nicht an Dienstalter oder Bequemlichkeit. So sinken Risiken durch Fehler und Missbrauch.",
    "id": 788
  },
  {
    "domain": "controlling_analyse",
    "question": "Wie lange sind Buchungsbelege nach der Abgabenordnung (Rechtsstand 2026) grundsätzlich aufzubewahren?",
    "options": {
      "A": "8 Jahre",
      "B": "3 Jahre",
      "C": "10 Jahre",
      "D": "6 Jahre"
    },
    "answer": "A",
    "explanation": "Seit 2025 gilt für Buchungsbelege eine Aufbewahrungsfrist von 8 Jahren. 6 Jahre betreffen Handels- und Geschäftsbriefe, 10 Jahre unter anderem Bücher und Jahresabschlüsse.",
    "id": 789
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Kunde schickt per E-Mail eine Bestellung, der Händler antwortet mit einem Angebot. Wie lange sind diese Handelsbriefe aufzubewahren?",
    "options": {
      "A": "2 Jahre",
      "B": "6 Jahre",
      "C": "30 Jahre",
      "D": "8 Jahre"
    },
    "answer": "B",
    "explanation": "Empfangene und abgesandte Handels- oder Geschäftsbriefe, auch als E-Mail, müssen 6 Jahre aufbewahrt werden. Die Frist beginnt mit dem Ende des Kalenderjahres.",
    "id": 790
  },
  {
    "domain": "controlling_analyse",
    "question": "Der Controller gleicht täglich die Zahlungseingänge des Zahlungsdienstleisters mit den Bestellungen im Shopsystem ab. Wie heißt dieser Vorgang?",
    "options": {
      "A": "Cashpooling der Konzerngesellschaften",
      "B": "Bonitätsprüfung der Neukunden",
      "C": "Inventurdifferenzermittlung",
      "D": "Zahlungsabgleich (Reconciliation)"
    },
    "answer": "D",
    "explanation": "Beim Abgleich werden Zahlungseingänge den Bestellungen zugeordnet, um Fehler und Betrug zu erkennen. Die anderen Begriffe meinen Kundenprüfung, Lagerbestand oder Konzernfinanzierung.",
    "id": 791
  },
  {
    "domain": "controlling_analyse",
    "question": "Was versteht man unter einem Chargeback im Onlinehandel?",
    "options": {
      "A": "Die Rücksendung einer Ware durch den Kunden an den Händler innerhalb der Widerrufsfrist",
      "B": "Eine Gutschrift, die der Händler dem Kunden bei verspäteter Lieferung freiwillig gewährt",
      "C": "Die Rückbuchung einer Kartenzahlung, die der Karteninhaber bei seiner Bank beanstandet hat",
      "D": "Den Austausch fehlerhafter Ware durch den Händler gegen ein neues Exemplar des Artikels"
    },
    "answer": "C",
    "explanation": "Beim Chargeback wird eine Kartenzahlung über die Bank zurückgebucht. Es ist ein Zahlungsrisiko und kein Retourenvorgang.",
    "id": 792
  },
  {
    "domain": "controlling_analyse",
    "question": "Welche Aufgabe hat ein Data Warehouse in der softwarebasierten Analyse eines Shops?",
    "options": {
      "A": "Es übersetzt die Produkttexte des Shops in andere Sprachen für Marktplätze.",
      "B": "Es führt Daten aus mehreren Quellsystemen gebündelt und historisiert für Auswertungen zusammen.",
      "C": "Es schützt den Shop vor Angriffen aus dem Internet und sperrt verdächtige Zugriffe.",
      "D": "Es druckt Lieferscheine und Rechnungen am Packplatz des Lagers für die Versandpapiere aus."
    },
    "answer": "B",
    "explanation": "Ein Data Warehouse ist eine zentrale Datenhaltung für Analysen. Druck, Sicherheit und Übersetzung sind andere Systemaufgaben.",
    "id": 793
  },
  {
    "domain": "controlling_analyse",
    "question": "Marketing, Finanzen und Lager nennen für denselben Monat drei verschiedene Umsatzzahlen. Welches Konzept beugt diesem Problem vor?",
    "options": {
      "A": "Die Abteilungen führen eigene Tabellen mit eigenen Definitionen weiter und gleichen sie quartalsweise ab",
      "B": "Die Berichte werden künftig jährlich statt monatlich erstellt und zentral archiviert",
      "C": "Eine einheitliche Datenquelle mit abgestimmten Kennzahldefinitionen (Single Source of Truth)",
      "D": "Das Management wählt monatlich die günstigste Zahl der drei Abteilungen für den Bericht aus"
    },
    "answer": "C",
    "explanation": "Abweichende Zahlen entstehen durch unterschiedliche Quellen und Definitionen. Eine gemeinsame Datenbasis löst das Problem, getrennte Tabellen verschärfen es.",
    "id": 794
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Dashboard zeigt die Ampelfarbe Rot bei einer Abweichung von mehr als 10 Prozent unter Plan. Welchen Vorteil hat dieses Vorgehen?",
    "options": {
      "A": "Das Management erkennt bedeutende Abweichungen schnell und kann gezielt eingreifen.",
      "B": "Es ersetzt die Ursachenanalyse, weil die Farbe die Ursache der Abweichung bereits benennt.",
      "C": "Es erfüllt die gesetzliche Pflicht zur Veröffentlichung der Planzahlen.",
      "D": "Es verhindert, dass Abweichungen vom Plan im Laufe des Jahres entstehen."
    },
    "answer": "A",
    "explanation": "Ampeln lenken die Aufmerksamkeit nach dem Ausnahmeprinzip auf Auffälligkeiten. Sie sagen nichts über Ursachen und verhindern keine Abweichungen.",
    "id": 795
  },
  {
    "domain": "controlling_analyse",
    "question": "Bei der rollierenden Planung gilt:",
    "options": {
      "A": "Es werden die Istwerte des Zeitabschnitts erfasst und ausgewertet, Planwerte sind nicht vorgesehen.",
      "B": "Die Abteilungen erstellen nach jedem Zeitabschnitt ihren eigenen Plan unabhängig und ohne Abstimmung.",
      "C": "Der Plan wird einmal im Jahr festgelegt und bis zum Jahresende nicht mehr an die Lage angepasst.",
      "D": "Nach jedem Zeitabschnitt wird die Planung aktualisiert und um einen neuen Abschnitt am Ende verlängert."
    },
    "answer": "D",
    "explanation": "Rollierende Planung hält den Planungshorizont konstant, etwa zwölf Monate, und passt Pläne laufend an. Ein starrer Jahresplan ist das Gegenteil.",
    "id": 796
  },
  {
    "domain": "controlling_analyse",
    "question": "Welche Kostenrechnung verteilt Gemeinkosten nach den tatsächlich verursachten Aktivitäten, etwa Bestellannahme, Kommissionierung und Retourenbearbeitung?",
    "options": {
      "A": "Die Deckungsbeitragsrechnung",
      "B": "Die Zuschlagskalkulation mit einheitlichem Prozentsatz",
      "C": "Die Prozesskostenrechnung",
      "D": "Die Divisionskalkulation"
    },
    "answer": "C",
    "explanation": "Die Prozesskostenrechnung ordnet Gemeinkosten Prozessen und ihren Kostentreibern zu. Zuschlagssätze verteilen pauschal, Deckungsbeitrags- und Divisionsrechnung bilden Gemeinkosten nicht prozessbezogen ab.",
    "id": 797
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Shop ordnet die Versandkosten dem einzelnen Kundenauftrag zu. Wie heißt der Bezugspunkt, dem Kosten damit zugerechnet werden?",
    "options": {
      "A": "Kostenumlage",
      "B": "Kostenart",
      "C": "Kostenstelle",
      "D": "Kostenträger"
    },
    "answer": "D",
    "explanation": "Kostenträger sind die Leistungen, für die Kosten entstehen, etwa Aufträge oder Produkte. Kostenstellen sind Orte der Entstehung, Kostenarten die Art des Werteverzehrs.",
    "id": 798
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Shop weist hohen Gewinn aus, kann aber Lieferanten nicht mehr bezahlen, weil Kunden mit 60 Tagen Zahlungsziel kaufen. Was zeigt dieser Fall?",
    "options": {
      "A": "Zahlungsziele der Kunden haben auf die Zahlungsfähigkeit des Shops keinen Einfluss, auch bei 60 Tagen.",
      "B": "Gewinn und Zahlungsfähigkeit sind verschiedene Größen, deshalb ist eine eigene Liquiditätsplanung nötig.",
      "C": "Die Liquiditätsplanung kann entfallen, weil bei ausgeglichener Bilanz der Betrieb zahlungsfähig bleibt.",
      "D": "Ein hoher Gewinn sichert die Liquidität, weil er sofort als Zahlungseingang auf dem Konto landet."
    },
    "answer": "B",
    "explanation": "Der Gewinn entsteht bei Verkauf, das Geld fließt erst später. Ohne Liquiditätsplanung droht Zahlungsunfähigkeit trotz Gewinn.",
    "id": 799
  },
  {
    "domain": "controlling_analyse",
    "question": "Welche Größe bildet kurzfristig die Preisuntergrenze bei freier Kapazität?",
    "options": {
      "A": "Die variablen Stückkosten",
      "B": "Der Listenpreis des Herstellers",
      "C": "Die Selbstkosten je Stück",
      "D": "Der durchschnittliche Marktpreis der Konkurrenz"
    },
    "answer": "A",
    "explanation": "Kurzfristig genügt es, die variablen Kosten zu decken, denn Fixkosten fallen ohnehin an. Langfristig müssen die Selbstkosten gedeckt werden.",
    "id": 800
  },
  {
    "domain": "controlling_analyse",
    "question": "Der Bestand laut Warenwirtschaft weicht regelmäßig vom tatsächlichen Lagerbestand ab. Welche Kontrollmaßnahme ist am besten geeignet?",
    "options": {
      "A": "Den Systembestand manuell an den Wunschbestand des Vertriebs anpassen und Differenzen nicht prüfen",
      "B": "Regelmäßige Stichprobeninventuren oder eine permanente Inventur mit Ursachenanalyse der Differenzen",
      "C": "Die Lagermitarbeiter für möglichst geringe gemeldete Differenzen mit einer Prämie belohnen",
      "D": "Die Differenzen jährlich pauschal abschreiben und die Ursachen nicht weiter untersuchen"
    },
    "answer": "B",
    "explanation": "Regelmäßige Zählungen decken Schwund, Buchungsfehler und Diebstahl auf. Pauschales Abschreiben oder Anpassungen ohne Klärung lassen die Fehler bestehen.",
    "id": 801
  },
  {
    "domain": "controlling_analyse",
    "question": "Was zeigt eine Kohortenanalyse im Onlineshop?",
    "options": {
      "A": "Den Gewinn jedes einzelnen Artikels im Sortiment",
      "B": "Die Auslastung der Server und die Antwortzeiten der Shopseiten in den Spitzenzeiten des Jahres",
      "C": "Das Verhalten von Kundengruppen, die zum gleichen Zeitpunkt gewonnen wurden, über die Zeit",
      "D": "Die Anzahl der Besucher je Endgerätetyp"
    },
    "answer": "C",
    "explanation": "Kohorten fassen Kunden mit gleichem Startzeitpunkt zusammen, etwa Erstkäufer eines Monats, und vergleichen Wiederkauf und Wert über die Zeit.",
    "id": 802
  },
  {
    "domain": "controlling_analyse",
    "question": "Das Pareto-Prinzip besagt im Shopkontext sinngemäß:",
    "options": {
      "A": "Die Kunden eines Shops tragen annähernd gleich viel zum Umsatz bei.",
      "B": "Je höher der Preis eines Artikels, desto höher fällt dessen Absatzmenge aus.",
      "C": "Der Umsatz verteilt sich gleichmäßig auf die Monate des Jahres und die Vertriebskanäle.",
      "D": "Ein kleiner Teil der Kunden oder Artikel verursacht den größten Teil des Umsatzes."
    },
    "answer": "D",
    "explanation": "Die 80-zu-20-Regel beschreibt eine ungleiche Verteilung: Wenige Kunden oder Artikel bringen den größten Teil des Ergebnisses.",
    "id": 803
  },
  {
    "domain": "controlling_analyse",
    "question": "Warum sollten Kennzahlen immer mit einem Vergleichswert interpretiert werden?",
    "options": {
      "A": "Ein Einzelwert sagt wenig aus, erst Zeitreihe, Planwert oder Benchmark machen ihn bewertbar.",
      "B": "Weil eine Kennzahl erst im Vergleich zum Umsatz des Vorjahres rechnerisch gültig wird.",
      "C": "Weil Kennzahlen erst ab einer Stichprobe von mindestens 1.000 Datensätzen aussagekräftig sind.",
      "D": "Weil Vergleichswerte vorgeschrieben sind, damit der Steuerberater die Kennzahl prüfen kann."
    },
    "answer": "A",
    "explanation": "Eine Retourenquote von 14 Prozent ist erst mit Vorjahr, Plan oder Branchenwert einschätzbar. Es gibt dazu keine gesetzliche Vorschrift.",
    "id": 804
  },
  {
    "domain": "controlling_analyse",
    "question": "Beim Vergleich von Plan- und Istkosten wird die Abweichung in Preis- und Mengenabweichung zerlegt. Welchen Nutzen hat das?",
    "options": {
      "A": "Es ersetzt die Planung der Folgeperiode und macht neue Sollwerte für das Controlling überflüssig.",
      "B": "Es dient der Aufteilung der Gemeinkosten auf Kostenstellen und Kostenträger der Periode",
      "C": "Es zeigt, ob höhere Kosten durch gestiegene Preise oder durch höheren Verbrauch entstanden sind.",
      "D": "Es zeigt, ob die Abweichung durch Saisoneffekte oder Rabatte im Verkauf ausgelöst wurde"
    },
    "answer": "C",
    "explanation": "Nur wer die Ursache kennt, kann gezielt gegensteuern: Preisverhandlung bei Preisabweichung, Prozessverbesserung bei Mengenabweichung.",
    "id": 805
  },
  {
    "domain": "controlling_analyse",
    "question": "Welche Aufgabe hat die interne Revision im Unterschied zu einer prozessintegrierten Kontrolle?",
    "options": {
      "A": "Sie ersetzt den externen Abschlussprüfer bei der Prüfung des Jahresabschlusses.",
      "B": "Sie erstellt den Jahresabschluss und legt ihn den Gesellschaftern zur Feststellung vor",
      "C": "Sie steuert die laufenden Arbeitsabläufe und gibt Bestellungen im Tagesgeschäft frei",
      "D": "Sie prüft prozessunabhängig und nachträglich, ob Regeln und Kontrollen eingehalten werden."
    },
    "answer": "D",
    "explanation": "Die Revision ist unabhängig von den geprüften Abläufen und berichtet an die Leitung. Sie steuert nicht das Tagesgeschäft und erstellt keinen Jahresabschluss.",
    "id": 806
  },
  {
    "domain": "controlling_analyse",
    "question": "Welche Maßnahme ist ein Beispiel für eine prozessintegrierte, automatische Kontrolle im Shop?",
    "options": {
      "A": "Eine monatliche Stichprobe der Bestellungen durch die Teamleitung im Nachhinein",
      "B": "Pflichtfelder und Plausibilitätsprüfung im Bestellformular, die fehlerhafte Eingaben nicht zulassen",
      "C": "Eine Schulung der Beschäftigten zu Beginn des Jahres, in der alle Regeln des Bestellprozesses erklärt werden",
      "D": "Eine jährliche Prüfung der Bücher durch die Revision mit Bericht an die Geschäftsleitung"
    },
    "answer": "B",
    "explanation": "Prozessintegrierte Kontrollen sind in den Ablauf eingebaut und wirken unmittelbar. Revisionsprüfung, Schulung und nachträgliche Stichproben sind prozessunabhängig oder begleitend.",
    "id": 807
  },
  {
    "domain": "controlling_analyse",
    "question": "Mit steigender Absatzmenge sinken die Stückkosten, weil sich die Fixkosten auf mehr Einheiten verteilen. Wie heißt dieser Effekt?",
    "options": {
      "A": "Fixkostendegression",
      "B": "Gemeinkostenumlage",
      "C": "Preisdiskriminierung",
      "D": "Kostenremanenz"
    },
    "answer": "A",
    "explanation": "Bei der Fixkostendegression sinken die Fixkosten je Stück mit wachsender Menge. Kostenremanenz beschreibt dagegen das Verharren von Kosten trotz sinkender Menge.",
    "id": 808
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Shop verkauft bei Fixkosten von 60.000 Euro Waren mit einer Deckungsbeitragsquote von 40 Prozent und erzielt 200.000 Euro Umsatz. Wie hoch ist der Sicherheitsabstand zur Gewinnschwelle?",
    "options": {
      "A": "150.000 Euro Umsatz",
      "B": "20.000 Euro Umsatz",
      "C": "80.000 Euro Umsatz",
      "D": "50.000 Euro Umsatz"
    },
    "answer": "D",
    "explanation": "Die Gewinnschwelle liegt bei 150.000 Euro Umsatz, der Sicherheitsabstand ist die Differenz zum tatsächlichen Umsatz: 200.000 minus 150.000 gleich 50.000 Euro.",
    "id": 809
  },
  {
    "domain": "controlling_analyse",
    "question": "Der Traffic liegt im Plan, die Conversion Rate sinkt seit zwei Wochen deutlich. Welche Ursache sollte zuerst untersucht werden?",
    "options": {
      "A": "Die Höhe der Abschreibungen auf das Anlagevermögen im vergangenen Geschäftsjahr und ihre Verteilung",
      "B": "Die Zusammensetzung der Besucherquellen und die Höhe der Werbeausgaben im Suchnetzwerk",
      "C": "Änderungen im Shop selbst, etwa Checkout, Ladezeit, Preise, Lieferstatus oder Zahlungsarten",
      "D": "Die Lagerreichweite und die Lieferzeiten der Lieferanten im Einkauf des Shops"
    },
    "answer": "C",
    "explanation": "Bleibt der Traffic stabil, aber weniger Besucher kaufen, liegt die Ursache meist im Kaufprozess oder Angebot. Abschreibungen, Werbequellen und Einkaufsthemen erklären keinen Rückgang bei stabilem Traffic.",
    "id": 810
  },
  {
    "domain": "controlling_analyse",
    "question": "Die Auswertung der Retourengründe zeigt: 40 Prozent der Rücksendungen wegen falscher Größe. Welche operative Maßnahme liegt am nächsten?",
    "options": {
      "A": "Die Größenvarianten auf zwei Größen reduzieren und die Auswahl für die Kundschaft verkleinern",
      "B": "Größentabellen, Passformhinweise und Kundenbewertungen zur Größe auf den Produktseiten verbessern",
      "C": "Die Rücksendekosten dem Kunden ohne Vorankündigung berechnen und die Quote so senken",
      "D": "Das Rückgaberecht für Größenartikel in den AGB ausschließen und die Retourenquote rechnerisch senken"
    },
    "answer": "B",
    "explanation": "Maßnahmen sollen an der Ursache ansetzen: Bessere Größeninformationen senken Fehlkäufe. Verdeckte Gebühren, ein ausgeschlossenes Rückgaberecht oder ein verkleinertes Angebot sind unverhältnismäßig oder rechtlich problematisch.",
    "id": 811
  },
  {
    "domain": "controlling_analyse",
    "question": "Welche Kennzahlenart ist die Retourenquote (Retouren geteilt durch Bestellungen)?",
    "options": {
      "A": "Eine Gliederungszahl, weil sie einen Teil zur Gesamtheit ins Verhältnis setzt",
      "B": "Eine Indexzahl, weil sie auf ein Basisjahr gleich 100 bezogen wird",
      "C": "Eine absolute Zahl, weil sie als Zahl der Rücksendungen in Stück gemessen wird",
      "D": "Eine Beziehungszahl, weil sie zwei verschiedenartige Größen ins Verhältnis setzt"
    },
    "answer": "A",
    "explanation": "Gliederungszahlen zeigen den Anteil einer Teilmenge an der Gesamtheit. Eine Beziehungszahl wäre etwa Umsatz je Mitarbeiter, eine Indexzahl der Umsatz bezogen auf ein Basisjahr gleich 100.",
    "id": 812
  },
  {
    "domain": "controlling_analyse",
    "question": "Der Umsatz 2024 betrug 400.000 Euro (Basisjahr gleich 100), 2025 waren es 460.000 Euro. Wie lautet der Umsatzindex 2025?",
    "options": {
      "A": "85",
      "B": "115",
      "C": "15",
      "D": "460"
    },
    "answer": "B",
    "explanation": "Index = Wert geteilt durch Basiswert mal 100: 460.000 durch 400.000 mal 100 gleich 115. Die Steigerung beträgt 15 Prozent, der Index selbst 115.",
    "id": 813
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein Lagerregal kostet 24.000 Euro und wird linear über 8 Jahre abgeschrieben. Wie hoch ist die jährliche Abschreibung?",
    "options": {
      "A": "1.920 Euro",
      "B": "8.000 Euro",
      "C": "4.800 Euro",
      "D": "3.000 Euro"
    },
    "answer": "D",
    "explanation": "Bei linearer Abschreibung wird der Anschaffungswert gleichmäßig verteilt: 24.000 durch 8 gleich 3.000 Euro je Jahr.",
    "id": 814
  },
  {
    "domain": "controlling_analyse",
    "question": "Das Management legt fest, dass nur Abweichungen über 5 Prozent vom Plan berichtet werden müssen. Dieses Vorgehen heißt:",
    "options": {
      "A": "Management by Exception",
      "B": "Management by Objectives",
      "C": "Management by Delegation",
      "D": "Management by Walking Around"
    },
    "answer": "A",
    "explanation": "Beim Ausnahmeprinzip wird nur bei bedeutenden Abweichungen eingegriffen. Dadurch spart die Leitung Zeit und konzentriert sich auf das Wesentliche.",
    "id": 815
  },
  {
    "domain": "controlling_analyse",
    "question": "Ein A/B-Test im Shop wird nach zwei Tagen beendet, weil Variante B vorn liegt. Was ist das Problem?",
    "options": {
      "A": "Variante B ist langfristig schlechter, weil frühe Führungen sich im Test meist ins Gegenteil verkehren.",
      "B": "Das Ergebnis ist belastbar, sobald eine Variante ein Prozent besser ist, auch bei kleiner Stichprobe.",
      "C": "Die Stichprobe kann zu klein oder die Laufzeit zu kurz sein, sodass das Ergebnis nicht statistisch belastbar ist.",
      "D": "Ein A/B-Test darf aus rechtlichen Gründen nicht länger als zwei Tage laufen, sonst drohen Bußgelder."
    },
    "answer": "C",
    "explanation": "Zu kurze oder zu kleine Tests liefern zufällige Unterschiede. Signifikanz und Wochenrhythmus müssen berücksichtigt werden.",
    "id": 816
  },
  {
    "domain": "controlling_analyse",
    "question": "Wozu dienen UTM-Parameter in Links einer Marketingkampagne?",
    "options": {
      "A": "Sie kennzeichnen Quelle, Medium und Kampagne eines Besuchs, damit die Webanalyse ihn zuordnen kann.",
      "B": "Sie sortieren die Produkte im Shop nach Beliebtheit und steuern die Reihenfolge der Kategorien",
      "C": "Sie legen fest, welche Cookies der Besucher setzen darf, und ersetzen das Einwilligungsbanner",
      "D": "Sie verkürzen die Ladezeit, indem sie Bilder in den Links vorab komprimieren"
    },
    "answer": "A",
    "explanation": "UTM-Parameter hängen Informationen an die URL und machen Besuche und Umsätze einer Kampagne messbar. Mit Sortierung, Einwilligung oder Ladezeit haben sie nichts zu tun.",
    "id": 817
  },
  {
    "domain": "controlling_analyse",
    "question": "Welche Aussage zum Kontrollumfeld eines IKS ist richtig?",
    "options": {
      "A": "Das Kontrollumfeld wird von den externen Prüfern festgelegt und dem Unternehmen jährlich vorgegeben.",
      "B": "Das Kontrollumfeld besteht aus technischen Schutzmaßnahmen wie Firewalls und Zugriffsrechten im System.",
      "C": "Die Haltung der Geschäftsleitung zu Regeltreue und Kontrollen prägt, wie ernst Beschäftigte das IKS nehmen.",
      "D": "Das Kontrollumfeld ist für kleine Unternehmen unter zehn Beschäftigten ohne Bedeutung für das IKS."
    },
    "answer": "C",
    "explanation": "Kultur, Vorbildverhalten und Verantwortlichkeiten bilden die Grundlage des IKS. Technik allein genügt nicht, und auch kleine Betriebe brauchen Regeln.",
    "id": 818
  },
  {
    "domain": "controlling_analyse",
    "question": "Welche Maßnahme senkt das Zahlungsausfallrisiko beim Kauf auf Rechnung am wirksamsten?",
    "options": {
      "A": "Die Rechnung erst nach Versand der Ware und nach Ablauf der Widerrufsfrist an den Kunden verschicken",
      "B": "Eine Bonitätsprüfung mit Kreditlimits sowie die Nutzung eines Zahlungsdienstleisters mit Zahlungsgarantie",
      "C": "Die Zahlungsart Stammkunden mit mehr als zehn Bestellungen anzeigen, ohne Bonitätsdaten zu erheben",
      "D": "Auf Mahnungen und Zahlungserinnerungen verzichten, um die Kundenbeziehung langfristig zu schonen"
    },
    "answer": "B",
    "explanation": "Prüfung der Bonität und Zahlungsgarantie verschieben das Risiko oder verringern es. Verzicht auf Mahnungen oder späte Rechnungen erhöhen das Risiko.",
    "id": 819
  },
  {
    "domain": "controlling_analyse",
    "question": "Welche Kennzahl misst, wie viele Besucher eines Shops tatsächlich eine Bestellung abschließen?",
    "options": {
      "A": "Die Absprungrate (Bounce Rate)",
      "B": "Der Warenkorbwert (Average Order Value)",
      "C": "Die Klickrate (Click-Through-Rate)",
      "D": "Die Konversionsrate (Conversion Rate)"
    },
    "answer": "D",
    "explanation": "Die Conversion Rate setzt Bestellungen ins Verhältnis zu Besuchen. Die Klickrate misst Klicks pro Anzeigeneinblendung.",
    "id": 820
  },
  {
    "domain": "ux_conversion",
    "question": "Ein Shop verzeichnet 48.000 Sitzungen und 1.296 Bestellungen. Wie hoch ist die Conversion Rate?",
    "options": {
      "A": "0,27 Prozent",
      "B": "2,7 Prozent",
      "C": "27 Prozent",
      "D": "3,7 Prozent"
    },
    "answer": "B",
    "explanation": "Conversion Rate = Bestellungen geteilt durch Sitzungen mal 100: 1.296 geteilt durch 48.000 ergibt 2,7 Prozent.",
    "id": 821
  },
  {
    "domain": "ux_conversion",
    "question": "Der Nettoumsatz beträgt 186.200 Euro bei 1.960 Bestellungen. Wie hoch ist der durchschnittliche Warenkorbwert?",
    "options": {
      "A": "190 Euro",
      "B": "105 Euro",
      "C": "88 Euro",
      "D": "95 Euro"
    },
    "answer": "D",
    "explanation": "Warenkorbwert (AOV) = Umsatz geteilt durch Bestellungen: 186.200 geteilt durch 1.960 ergibt 95 Euro.",
    "id": 822
  },
  {
    "domain": "ux_conversion",
    "question": "5.000 Warenkörbe wurden angelegt, 1.400 führten zu einer Bestellung. Wie hoch ist die Warenkorbabbruchquote?",
    "options": {
      "A": "28 Prozent",
      "B": "72 Prozent",
      "C": "7,2 Prozent",
      "D": "64 Prozent"
    },
    "answer": "B",
    "explanation": "Von 5.000 Warenkörben wurden 3.600 nicht abgeschlossen, das sind 72 Prozent. Die 28 Prozent sind die Abschlussquote, nicht der Abbruch.",
    "id": 823
  },
  {
    "domain": "ux_conversion",
    "question": "Die Conversion Rate liegt bei 2 Prozent, der Warenkorbwert bei 80 Euro. Wie hoch ist der Umsatz je Besuch?",
    "options": {
      "A": "0,16 Euro",
      "B": "1,60 Euro",
      "C": "40,00 Euro",
      "D": "160,00 Euro"
    },
    "answer": "B",
    "explanation": "Umsatz je Besuch = Conversion Rate mal Warenkorbwert: 0,02 mal 80 ergibt 1,60 Euro.",
    "id": 824
  },
  {
    "domain": "ux_conversion",
    "question": "Bei konstant 100.000 Sitzungen steigt die Conversion Rate von 2,0 auf 2,4 Prozent, der Warenkorbwert beträgt 70 Euro. Wie hoch ist der zusätzliche Umsatz?",
    "options": {
      "A": "2.800 Euro",
      "B": "40.000 Euro",
      "C": "168.000 Euro",
      "D": "28.000 Euro"
    },
    "answer": "D",
    "explanation": "Zusätzliche Bestellungen: 100.000 mal 0,4 Prozentpunkte gleich 400. Mehrumsatz: 400 mal 70 Euro gleich 28.000 Euro. Die 168.000 Euro sind der Gesamtumsatz nach der Steigerung.",
    "id": 825
  },
  {
    "domain": "ux_conversion",
    "question": "Was ist Voraussetzung für einen aussagekräftigen A/B-Test?",
    "options": {
      "A": "Variante B den Neukunden zeigen und Variante A der Bestandskundschaft ausspielen, um beide Gruppen zu vergleichen.",
      "B": "Nur eine Variable ändern, Besucher zufällig zuteilen und eine ausreichend große Stichprobe erreichen.",
      "C": "Mehrere Elemente gleichzeitig verändern, damit der Test schneller zu Ergebnissen führt und Zeit spart.",
      "D": "Den Test beenden, sobald eine Variante zum ersten Mal vorn liegt, und sie sofort ausrollen."
    },
    "answer": "B",
    "explanation": "Zufällige Zuteilung, eine einzige Änderung und genug Daten sind nötig, damit Unterschiede dem Test zugeordnet werden können. Verschiedene Zielgruppen oder viele Änderungen verfälschen das Ergebnis.",
    "id": 826
  },
  {
    "domain": "ux_conversion",
    "question": "Nach zwei Tagen liegt Variante B mit 2,9 Prozent vor Variante A mit 2,6 Prozent, je Variante gab es etwa 300 Besucher. Was ist die richtige Reaktion?",
    "options": {
      "A": "Variante B sofort für die Besucher ausrollen, da sie nach zwei Tagen bereits vorn liegt.",
      "B": "Den Test abbrechen und Variante A beibehalten, weil der Unterschied klein ausfällt.",
      "C": "Weiterlaufen lassen, bis Stichprobengröße und Laufzeit über volle Wochenzyklen ausreichen.",
      "D": "Eine dritte Variante dazunehmen und die bisherigen Daten des Tests neu bewerten."
    },
    "answer": "C",
    "explanation": "Bei 300 Besuchern je Variante sind die Unterschiede zufallsbedingt. Es braucht ausreichend Daten und volle Wochen, weil sich Kaufverhalten je nach Wochentag unterscheidet.",
    "id": 827
  },
  {
    "domain": "ux_conversion",
    "question": "Wann eignet sich ein multivariater Test besser als ein einfacher A/B-Test?",
    "options": {
      "A": "Wenn mehrere Elemente samt Wechselwirkungen untersucht werden sollen und viel Traffic vorhanden ist.",
      "B": "Wenn wenige Besucher kommen und eine schnelle Entscheidung für den Relaunch des Shops nötig ist.",
      "C": "Wenn der Shop keine Besucherdaten erfasst und die Entscheidung auf Erfahrung beruht.",
      "D": "Wenn die Farbe eines Buttons mit der eines anderen Buttons verglichen werden soll."
    },
    "answer": "A",
    "explanation": "Multivariate Tests kombinieren mehrere Änderungen und brauchen deshalb deutlich mehr Besucher. Für eine einzelne Änderung genügt ein A/B-Test.",
    "id": 828
  },
  {
    "domain": "ux_conversion",
    "question": "Welche Phase der Customer Journey folgt typischerweise auf die Kaufentscheidung?",
    "options": {
      "A": "Nutzung und Bindung bis hin zur Weiterempfehlung.",
      "B": "Das erstmalige Bewusstwerden eines Bedarfs.",
      "C": "Die Informationssuche zu möglichen Anbietern.",
      "D": "Der Vergleich der Produkte anhand von Bewertungen."
    },
    "answer": "A",
    "explanation": "Nach dem Kauf folgen Nutzung, Kundenbindung und im besten Fall Empfehlung. Bedarfserkennung, Recherche und Vergleich liegen vor dem Kauf.",
    "id": 829
  },
  {
    "domain": "ux_conversion",
    "question": "Was zeigt ein Pain Point in einer Customer Journey Map?",
    "options": {
      "A": "Den Kanal, über den die meisten Besucher in der Journey erstmals auf den Shop treffen",
      "B": "Den Zeitpunkt im Jahr, an dem das Unternehmen den höchsten Tagesumsatz erzielt.",
      "C": "Eine Stelle, an der Kundinnen und Kunden Hürden oder Frust erleben und eventuell abbrechen.",
      "D": "Die Stelle, an der Kunden besonders gern Bewertungen im Shop schreiben und mit anderen teilen."
    },
    "answer": "C",
    "explanation": "Pain Points sind Schwachstellen im Erleben der Kundschaft. Sie liefern Ansatzpunkte, um den Weg zum Kauf zu verbessern.",
    "id": 830
  },
  {
    "domain": "ux_conversion",
    "question": "Welche Aussage zu Personas trifft zu?",
    "options": {
      "A": "Sie sind technische Benutzerrollen mit Zugriffsrechten im Backend des Shops.",
      "B": "Sie sind echte Bestandskunden, die mit ihrem Klarnamen und ihrer Adresse in der Kundendatenbank geführt werden.",
      "C": "Sie sind Durchschnittswerte aller Kunden, die ohne Befragung berechnet wurden.",
      "D": "Sie sind fiktive Archetypen, die aus Daten und Interviews über echte Zielgruppen abgeleitet werden."
    },
    "answer": "D",
    "explanation": "Personas machen Zielgruppen greifbar, ohne reale Personen zu verwenden. Sie basieren auf Recherche und helfen, Seiten und Kommunikation kundengerecht zu gestalten.",
    "id": 831
  },
  {
    "domain": "ux_conversion",
    "question": "Ein Kunde klickt montags eine Display-Anzeige, mittwochs einen Newsletter, freitags eine Markenanzeige bei Google und kauft. Welches Attributionsmodell schreibt den gesamten Wert dem letzten Kontakt zu?",
    "options": {
      "A": "First Click",
      "B": "Lineare Attribution",
      "C": "Last Click",
      "D": "Positionsbasierte Attribution"
    },
    "answer": "C",
    "explanation": "Beim Last-Click-Modell erhält ausschließlich der letzte Kontaktpunkt vor dem Kauf den Wert. Im Beispiel wäre das die Markenanzeige bei Google.",
    "id": 832
  },
  {
    "domain": "ux_conversion",
    "question": "Ein Bestellwert von 90 Euro entsteht über drei Kontaktpunkte. Wie viel Umsatz erhält jeder Kanal im linearen Attributionsmodell?",
    "options": {
      "A": "45 Euro",
      "B": "60 Euro",
      "C": "90 Euro",
      "D": "30 Euro"
    },
    "answer": "D",
    "explanation": "Das lineare Modell verteilt den Wert gleichmäßig auf alle Kontakte: 90 geteilt durch 3 ergibt 30 Euro je Kanal.",
    "id": 833
  },
  {
    "domain": "ux_conversion",
    "question": "Welchen Schwellenwert nennt Google für einen guten Largest Contentful Paint (LCP)?",
    "options": {
      "A": "0,1 oder weniger",
      "B": "2,5 Sekunden oder weniger",
      "C": "4 Sekunden oder weniger",
      "D": "200 Millisekunden oder weniger"
    },
    "answer": "B",
    "explanation": "Ein guter LCP liegt bei höchstens 2,5 Sekunden. Der Wert 0,1 gehört zum Layout-Shift, 200 Millisekunden zur Interaktionsreaktion.",
    "id": 834
  },
  {
    "domain": "ux_conversion",
    "question": "Welche Kennzahl der Core Web Vitals misst die Reaktionsfähigkeit auf Eingaben und hat den früheren Wert FID abgelöst?",
    "options": {
      "A": "Interaction to Next Paint (INP)",
      "B": "Time to First Byte (TTFB)",
      "C": "Largest Contentful Paint (LCP)",
      "D": "Cumulative Layout Shift (CLS)"
    },
    "answer": "A",
    "explanation": "INP misst, wie schnell eine Seite auf Klicks und Eingaben reagiert, und ersetzte 2024 den FID. LCP misst Ladegeschwindigkeit, CLS Layoutstabilität.",
    "id": 835
  },
  {
    "domain": "ux_conversion",
    "question": "Ein Kunde will auf In den Warenkorb tippen, doch der Button springt durch ein nachladendes Bild nach unten. Welche Messgröße erfasst dieses Problem?",
    "options": {
      "A": "Cumulative Layout Shift (CLS)",
      "B": "Largest Contentful Paint (LCP)",
      "C": "Bounce Rate",
      "D": "Interaction to Next Paint (INP)"
    },
    "answer": "A",
    "explanation": "Unerwartete Verschiebungen sichtbarer Elemente beim Laden misst der Cumulative Layout Shift. Ein guter Wert liegt bei höchstens 0,1.",
    "id": 836
  },
  {
    "domain": "ux_conversion",
    "question": "Welche Maßnahme verkürzt die Ladezeit eines Shops am wirksamsten?",
    "options": {
      "A": "Zusätzliche Tracking-Skripte im Kopfbereich der Seiten einbinden und synchron laden.",
      "B": "Bilder in Originalgröße mit 6.000 Pixeln Breite hochladen und verkleinert anzeigen.",
      "C": "Bilder komprimieren, in modernen Formaten ausliefern und Lazy Loading einsetzen.",
      "D": "Auf den Seiten mehrere selbststartende Videoanimationen platzieren."
    },
    "answer": "C",
    "explanation": "Kleinere Bilddateien und verzögertes Nachladen reduzieren Datenmenge und Ladezeit. Große Bilder, Skripte und Animationen verlängern sie.",
    "id": 837
  },
  {
    "domain": "ux_conversion",
    "question": "68 Prozent der Sitzungen kommen vom Smartphone mit einer Conversion Rate von 1,1 Prozent, am Desktop liegt sie bei 2,9 Prozent. Welche Schlussfolgerung ist sinnvoll?",
    "options": {
      "A": "Keine Maßnahme ergreifen, weil Unterschiede zwischen Geräten normal sind und der Traffic wächst.",
      "B": "Die mobile Version abschalten, weil Desktop-Nutzer deutlich besser konvertieren und mehr kaufen.",
      "C": "Den Desktop optimieren, weil dort die höhere Conversion Rate vorliegt und Verbesserungen sich lohnen.",
      "D": "Das mobile Nutzererlebnis und den mobilen Checkout zuerst analysieren, da hier der größte Hebel liegt."
    },
    "answer": "D",
    "explanation": "Der Großteil des Traffics konvertiert mobil schlecht. Schon kleine Verbesserungen dort bringen viel zusätzlichen Umsatz.",
    "id": 838
  },
  {
    "domain": "ux_conversion",
    "question": "Ein Formular zeigt bei einer falschen Postleitzahl einen klaren Hinweis und behält alle übrigen Eingaben. Welches Dialogprinzip der DIN EN ISO 9241-110 wird damit erfüllt?",
    "options": {
      "A": "Aufgabenangemessenheit",
      "B": "Lernförderlichkeit",
      "C": "Fehlertoleranz (Robustheit gegenüber Benutzerfehlern)",
      "D": "Individualisierbarkeit (Anpassung an Nutzerwünsche)"
    },
    "answer": "C",
    "explanation": "Trotz fehlerhafter Eingabe lässt sich die Aufgabe mit geringem Korrekturaufwand fortsetzen. Das ist die Fehlertoleranz.",
    "id": 839
  },
  {
    "domain": "ux_conversion",
    "question": "Im Checkout steht eine Fortschrittsanzeige Schritt 2 von 4. Welche Usability-Heuristik nach Nielsen wird damit erfüllt?",
    "options": {
      "A": "Sichtbarkeit des Systemstatus",
      "B": "Flexibilität und Effizienz der Nutzung",
      "C": "Ästhetisches und minimalistisches Design",
      "D": "Konsistenz und Standards"
    },
    "answer": "A",
    "explanation": "Die Anzeige informiert die Nutzer jederzeit darüber, wo sie im Prozess stehen. Das ist die Sichtbarkeit des Systemstatus.",
    "id": 840
  },
  {
    "domain": "ux_conversion",
    "question": "Wie viele Testpersonen decken nach Jakob Nielsen in einer Usability-Testrunde bereits etwa 85 Prozent der Probleme auf?",
    "options": {
      "A": "Etwa fünfhundert",
      "B": "Etwa fünf",
      "C": "Etwa dreißig",
      "D": "Etwa einhundert"
    },
    "answer": "B",
    "explanation": "Nach Nielsens Erkenntnissen zeigen schon fünf Testpersonen den Großteil der Usability-Probleme. Mehrere kleine Runden sind effizienter als ein großer Test.",
    "id": 841
  },
  {
    "domain": "ux_conversion",
    "question": "Eine Klick-Heatmap zeigt viele Klicks auf ein nicht klickbares Produktbild. Was bedeutet das?",
    "options": {
      "A": "Die Produktseite wird zu selten besucht, um aus Klickdaten sinnvolle Schlüsse zu ziehen.",
      "B": "Das Bild lädt zu langsam, deshalb sollte die Bildkomprimierung des Shops verstärkt werden.",
      "C": "Die Klicks sind Fehlklicks von Nutzern mit Bedienproblemen und lassen sich nicht deuten.",
      "D": "Nutzer erwarten eine Vergrößerung oder Verlinkung, die Erwartungskonformität sollte verbessert werden."
    },
    "answer": "D",
    "explanation": "Klicks auf nicht interaktive Elemente zeigen unerfüllte Erwartungen. Eine Zoomfunktion oder Verlinkung kann die Bedienung verbessern.",
    "id": 842
  },
  {
    "domain": "ux_conversion",
    "question": "Eine Scroll-Map zeigt, dass nur 18 Prozent der Besucher den Bereich mit Versandinfo und Kaufbutton erreichen. Was ist sinnvoll?",
    "options": {
      "A": "Wichtige Informationen und den Call-to-Action weiter nach oben platzieren.",
      "B": "Den Kaufbutton ans Seitenende verlegen und optisch kleiner gestalten.",
      "C": "Die Seite verlängern, damit mehr Platz für Fließtext und weitere Bilder bleibt.",
      "D": "Die Versandinfo ganz entfernen, damit weniger gelesen werden muss."
    },
    "answer": "A",
    "explanation": "Was selten gesehen wird, kann nicht überzeugen. Zentrale Elemente gehören in den sichtbaren oder früh erreichbaren Bereich.",
    "id": 843
  },
  {
    "domain": "ux_conversion",
    "question": "20.000 Besuche der Produktseite führen zu 2.400 Warenkörben, 1.200 Checkout-Starts und 840 Käufen. Wie hoch ist die Abbruchquote zwischen Checkout-Start und Kauf?",
    "options": {
      "A": "4,2 Prozent",
      "B": "30 Prozent",
      "C": "70 Prozent",
      "D": "42 Prozent"
    },
    "answer": "B",
    "explanation": "Von 1.200 Checkout-Starts kaufen 840, also brechen 360 ab: 360 geteilt durch 1.200 ergibt 30 Prozent. Die 4,2 Prozent sind die Gesamt-Conversion bezogen auf die Produktseite.",
    "id": 844
  },
  {
    "domain": "ux_conversion",
    "question": "Welches Beispiel ist eine Mikro-Conversion?",
    "options": {
      "A": "Die Rücksendung eines Artikels durch den Kunden innerhalb der Widerrufsfrist.",
      "B": "Die Zahlung einer Rechnung durch den Kunden nach Ablauf der Zahlungsfrist und der Mahnung.",
      "C": "Der Abschluss einer Bestellung mit Bezahlung im Checkout des Onlineshops.",
      "D": "Die Anmeldung zum Newsletter oder das Speichern eines Artikels auf dem Wunschzettel."
    },
    "answer": "D",
    "explanation": "Mikro-Conversions sind kleine Zwischenziele auf dem Weg zum Kauf, der als Makro-Conversion gilt. Sie zeigen wachsendes Interesse.",
    "id": 845
  },
  {
    "domain": "ux_conversion",
    "question": "Eine Seite hatte 4.000 Sitzungen, 1.800 davon endeten ohne Interaktion. Wie hoch ist die Absprungrate?",
    "options": {
      "A": "45 Prozent",
      "B": "22 Prozent",
      "C": "55 Prozent",
      "D": "2,2 Prozent"
    },
    "answer": "A",
    "explanation": "Absprungrate = Sitzungen ohne Interaktion geteilt durch alle Sitzungen: 1.800 geteilt durch 4.000 ergibt 45 Prozent.",
    "id": 846
  },
  {
    "domain": "ux_conversion",
    "question": "Worin unterscheiden sich Absprungrate und Ausstiegsrate?",
    "options": {
      "A": "Der Ausstieg zählt Sitzungen mit Kaufabschluss, der Absprung alle Sitzungen ohne Kaufabschluss.",
      "B": "Der Absprung wird auf der Startseite gemessen, der Ausstieg auf allen weiteren Seiten.",
      "C": "Ausstieg zählt jede letzte Seite einer Sitzung, Absprung nur Einzelseiten-Sitzungen.",
      "D": "Beide Kennzahlen sind identisch und beschreiben im Reporting denselben Wert."
    },
    "answer": "C",
    "explanation": "Beim Absprung verlässt der Nutzer die Seite, ohne weitere Seiten zu öffnen. Die Ausstiegsrate betrachtet jede Seite als möglichen letzten Kontakt innerhalb einer Sitzung.",
    "id": 847
  },
  {
    "domain": "ux_conversion",
    "question": "Welche Maßnahme senkt typischerweise Warenkorbabbrüche?",
    "options": {
      "A": "Gastbestellung ermöglichen und die Gesamtkosten inklusive Versand früh transparent anzeigen.",
      "B": "Die Zahlungsarten auf eine einzige Möglichkeit reduzieren, um Kosten zu sparen.",
      "C": "Eine Registrierung mit langem Formular vor der Bezahlung zur Pflicht machen.",
      "D": "Versandkosten erst im letzten Schritt unmittelbar vor dem Zahlungsbutton in kleiner Schrift anzeigen."
    },
    "answer": "A",
    "explanation": "Überraschende Zusatzkosten und Zwangsregistrierung gehören zu den häufigsten Abbruchgründen. Transparenz und weniger Hürden erhöhen den Abschluss.",
    "id": 848
  },
  {
    "domain": "ux_conversion",
    "question": "Welches Element stärkt das Vertrauen in einen Onlineshop am ehesten?",
    "options": {
      "A": "Besonders auffällige Rabattbanner in sehr grellen Farben und großen Schriftgrößen.",
      "B": "Ein auffälliger Countdown mit Zeitdruck und Hinweisen auf geringe Restbestände bei jedem Artikel",
      "C": "Verifizierte Kundenbewertungen, ein vollständiges Impressum und gut erreichbarer Kundenservice.",
      "D": "Ein Markenclaim auf der Startseite, der Vorteile hervorhebt, ohne sie zu belegen"
    },
    "answer": "C",
    "explanation": "Transparenz, echte Bewertungen und erreichbare Ansprechpartner senken das wahrgenommene Risiko. Grelle Rabattbanner, Zeitdruck und unbelegte Versprechen schaden dem Vertrauen.",
    "id": 849
  },
  {
    "domain": "ux_conversion",
    "question": "Ein Shop blendet bei jedem Artikel den Hinweis Nur noch 2 Stück ein, obwohl das Lager gut gefüllt ist. Wie ist das zu bewerten?",
    "options": {
      "A": "Als zulässig, wenn die angezeigte Stückzahl klein genug gewählt und gut sichtbar ist.",
      "B": "Als Verstoß, wenn die Kundschaft einen messbaren Schaden nachweisen kann.",
      "C": "Als irreführende, unlautere geschäftliche Handlung nach dem UWG und als Dark Pattern.",
      "D": "Als zulässiges Marketing, solange der Hinweis auffällig gestaltet wird und die Zahl nicht zu hoch ist."
    },
    "answer": "C",
    "explanation": "Künstliche Verknappung täuscht über die Verfügbarkeit und kann Kaufentscheidungen unzulässig beeinflussen. Ein nachgewiesener Schaden ist nicht Voraussetzung der Unlauterkeit.",
    "id": 850
  },
  {
    "domain": "ux_conversion",
    "question": "Welcher Maßstab für Barrierefreiheit wird für Onlineshops üblicherweise herangezogen?",
    "options": {
      "A": "ISO 9001 für das Qualitätsmanagement des gesamten Unternehmens.",
      "B": "DIN 5008 für die formale Gestaltung von Geschäftsbriefen",
      "C": "WCAG Konformitätsstufe A ohne weitere Anforderungen an Kontrast und Struktur.",
      "D": "WCAG 2.1 Konformitätsstufe AA, über die europäische Norm EN 301 549."
    },
    "answer": "D",
    "explanation": "Die Anforderungen des Barrierefreiheitsstärkungsgesetzes verweisen über EN 301 549 auf WCAG 2.1 in der Stufe AA. ISO 9001 betrifft Qualitätsmanagement.",
    "id": 851
  },
  {
    "domain": "ux_conversion",
    "question": "Ein Shop mit 8 Beschäftigten und 1,4 Mio. Euro Jahresumsatz verkauft Waren an Verbraucher. Muss er das Barrierefreiheitsstärkungsgesetz für seinen Shop erfüllen?",
    "options": {
      "A": "Ja, wenn der Jahresumsatz mehr als 5 Mio. Euro beträgt und er Verbraucher beliefert.",
      "B": "Nein, als Kleinstunternehmen mit Dienstleistungen ist er von den Anforderungen ausgenommen.",
      "C": "Ja, aber für Kundschaft aus anderen EU-Staaten, nicht für inländische Käufer im Shop.",
      "D": "Ja, der Shop muss das Gesetz seit Juni 2025 erfüllen, auch als Kleinstunternehmen mit Dienstleistungen."
    },
    "answer": "B",
    "explanation": "Das Gesetz nimmt Kleinstunternehmen mit weniger als 10 Beschäftigten und höchstens 2 Mio. Euro Umsatz oder Bilanzsumme bei Dienstleistungen aus. Der Shop erfüllt diese Grenzen.",
    "id": 852
  },
  {
    "domain": "ux_conversion",
    "question": "Welche Funktion haben Alternativtexte bei Bildern?",
    "options": {
      "A": "Sie machen Bildinhalte für Screenreader zugänglich und liefern Suchmaschinen zusätzlichen Kontext.",
      "B": "Sie verkürzen die Ladezeit, indem sie das Bild im Browser durch einen Text ersetzen.",
      "C": "Sie sind für Druckversionen der Produktseiten von Bedeutung und werden dort eingeblendet.",
      "D": "Sie legen die Bildgröße fest und bestimmen, in welchem Format der Browser die Datei lädt."
    },
    "answer": "A",
    "explanation": "Alternativtexte beschreiben Bilder für Menschen mit Sehbehinderung und unterstützen die Suche. Das Bild selbst wird dadurch nicht ersetzt.",
    "id": 853
  },
  {
    "domain": "ux_conversion",
    "question": "Welches Kontrastverhältnis verlangt WCAG 2.1 Stufe AA mindestens für normalen Text?",
    "options": {
      "A": "3,0 zu 1",
      "B": "4,5 zu 1",
      "C": "7,0 zu 1",
      "D": "2,5 zu 1"
    },
    "answer": "B",
    "explanation": "Für normalen Text gilt in Stufe AA ein Mindestkontrast von 4,5 zu 1. Der Wert 3 zu 1 gilt für großen Text, 7 zu 1 für Stufe AAA.",
    "id": 854
  },
  {
    "domain": "ux_conversion",
    "question": "Auf Eingaben mit Tippfehlern liefert die Shopsuche keine Ergebnisse. Welche Maßnahme ist sinnvoll?",
    "options": {
      "A": "Bei Fehlern eine leere Seite ohne weitere Hinweise oder Vorschläge ausgeben.",
      "B": "Eine fehlertolerante Suche mit Autovervollständigung und Synonymen einführen.",
      "C": "Die Suchfunktion entfernen und die Navigation über Kategorien laufen lassen.",
      "D": "Die Nutzer auffordern, die richtige Schreibweise im Impressum nachzuschlagen."
    },
    "answer": "B",
    "explanation": "Eine tolerante Suche versteht Tippfehler und Alternativbegriffe und führt auch dann zum Produkt. Leere Seiten verlieren Käufer.",
    "id": 855
  },
  {
    "domain": "ux_conversion",
    "question": "Welche Inhalte gehören im Idealfall in den sofort sichtbaren Bereich einer Produktseite?",
    "options": {
      "A": "Produktname, Preis, Verfügbarkeit, Hauptbild und ein klarer Kaufbutton.",
      "B": "Der Katalog technischer Daten samt Pflegehinweisen und Herstellerangaben des Produkts.",
      "C": "Die Rückgabebedingungen und die Widerrufsbelehrung im Wortlaut.",
      "D": "Eine Auswahl verwandter Artikel und Zubehör mit eigenen Preisangaben und Kaufbuttons."
    },
    "answer": "A",
    "explanation": "Kunden wollen schnell wissen, was das Produkt ist, was es kostet und ob es lieferbar ist. Dazu gehört ein sichtbarer Weg zum Kauf.",
    "id": 856
  },
  {
    "domain": "ux_conversion",
    "question": "Auf einer Produktseite stehen drei gleich auffällige Buttons nebeneinander. Welches Problem liegt vor?",
    "options": {
      "A": "Mehrere Buttons erhöhen die Conversion Rate, daher besteht kein Problem.",
      "B": "Die Buttons verlangsamen die Seite, weil jeder Button ein eigenes Skript nachlädt.",
      "C": "Es fehlt eine visuelle Hierarchie, sodass die primäre Handlung untergeht.",
      "D": "Screenreader können mehrere nebeneinander stehende Buttons nicht auslesen."
    },
    "answer": "C",
    "explanation": "Wenn alle Optionen gleich wichtig wirken, fällt die Entscheidung schwerer. Ein hervorgehobener Hauptbutton lenkt die Aufmerksamkeit.",
    "id": 857
  },
  {
    "domain": "ux_conversion",
    "question": "Von 200 Befragten sind 110 Promotoren, 50 Passive und 40 Detraktoren. Wie hoch ist der Net Promoter Score?",
    "options": {
      "A": "20",
      "B": "75",
      "C": "35",
      "D": "55"
    },
    "answer": "C",
    "explanation": "Anteil der Promotoren: 55 Prozent, Anteil der Detraktoren: 20 Prozent. NPS = 55 minus 20 gleich 35. Die Passiven gehen nicht in die Rechnung ein.",
    "id": 858
  },
  {
    "domain": "ux_conversion",
    "question": "Welche Bewertungen zählen beim Net Promoter Score als Detraktoren?",
    "options": {
      "A": "Werte von 0 bis 6",
      "B": "Werte von 9 bis 10",
      "C": "Werte von 0 bis 4",
      "D": "Werte von 7 bis 8"
    },
    "answer": "A",
    "explanation": "Auf der Skala von 0 bis 10 sind 0 bis 6 Detraktoren, 7 und 8 Passive, 9 und 10 Promotoren.",
    "id": 859
  },
  {
    "domain": "ux_conversion",
    "question": "Was misst der Customer Effort Score?",
    "options": {
      "A": "Wie häufig ein Kunde den Newsletter des Shops im Monat öffnet und liest.",
      "B": "Wie leicht Kundinnen und Kunden ein Anliegen oder einen Prozess erledigen konnten.",
      "C": "Wie viel Werbebudget ein Kunde im Jahr im Marketing des Shops verursacht und zurückzahlt.",
      "D": "Wie viele Artikel ein Kunde im Durchschnitt pro Bestellung im Shop kauft."
    },
    "answer": "B",
    "explanation": "Der CES erfasst den wahrgenommenen Aufwand, zum Beispiel bei Bestellung oder Reklamation. Ein geringer Aufwand hängt oft mit höherer Loyalität zusammen.",
    "id": 860
  },
  {
    "domain": "ux_conversion",
    "question": "Von 400 Befragten bewerten 312 ihre Zufriedenheit mit 4 oder 5 auf einer Fünferskala. Wie hoch ist der CSAT?",
    "options": {
      "A": "78 Prozent",
      "B": "22 Prozent",
      "C": "3,12 Prozent",
      "D": "88 Prozent"
    },
    "answer": "A",
    "explanation": "CSAT = zufriedene Antworten geteilt durch alle Antworten: 312 geteilt durch 400 ergibt 78 Prozent.",
    "id": 861
  },
  {
    "domain": "ux_conversion",
    "question": "Warenkorbwert 60 Euro, Marge 35 Prozent, 3 Bestellungen pro Jahr, Kundenbindung 4 Jahre. Wie hoch ist der Customer Lifetime Value auf Margenbasis?",
    "options": {
      "A": "84 Euro",
      "B": "720 Euro",
      "C": "63 Euro",
      "D": "252 Euro"
    },
    "answer": "D",
    "explanation": "Marge je Bestellung: 60 mal 0,35 gleich 21 Euro. Mal 3 Bestellungen gleich 63 Euro pro Jahr, mal 4 Jahre gleich 252 Euro. Die 720 Euro sind der Umsatz, nicht die Marge.",
    "id": 862
  },
  {
    "domain": "ux_conversion",
    "question": "Marketingausgaben 36.000 Euro, gewonnene Neukunden 450. Wie hoch sind die Kosten je Neukunde (CAC)?",
    "options": {
      "A": "80 Euro",
      "B": "12,50 Euro",
      "C": "125 Euro",
      "D": "800 Euro"
    },
    "answer": "A",
    "explanation": "CAC = Marketingausgaben geteilt durch Neukunden: 36.000 geteilt durch 450 ergibt 80 Euro.",
    "id": 863
  },
  {
    "domain": "ux_conversion",
    "question": "Der Customer Lifetime Value beträgt 252 Euro, der CAC 80 Euro. Wie lautet das Verhältnis CLV zu CAC?",
    "options": {
      "A": "1,9 zu 1",
      "B": "3,15 zu 1",
      "C": "0,32 zu 1",
      "D": "4,2 zu 1"
    },
    "answer": "B",
    "explanation": "252 geteilt durch 80 ergibt 3,15. Pro eingesetztem Euro Akquisitionskosten fließen über die Kundenbeziehung 3,15 Euro Marge zurück.",
    "id": 864
  },
  {
    "domain": "ux_conversion",
    "question": "Werbeausgaben 5.000 Euro, daraus erzielter Umsatz 21.000 Euro. Wie hoch ist der ROAS?",
    "options": {
      "A": "0,24",
      "B": "5,0",
      "C": "4,2",
      "D": "3,2"
    },
    "answer": "C",
    "explanation": "ROAS = Werbeumsatz geteilt durch Werbeausgaben: 21.000 geteilt durch 5.000 ergibt 4,2. Pro Euro Werbung entstehen 4,20 Euro Umsatz.",
    "id": 865
  },
  {
    "domain": "ux_conversion",
    "question": "Die Marge beträgt 25 Prozent. Wie hoch ist der Break-even-ROAS?",
    "options": {
      "A": "0,25",
      "B": "2,5",
      "C": "1,25",
      "D": "4,0"
    },
    "answer": "D",
    "explanation": "Break-even-ROAS = 1 geteilt durch die Marge: 1 geteilt durch 0,25 ergibt 4. Erst oberhalb von 4 bleibt nach den Werbekosten Gewinn.",
    "id": 866
  },
  {
    "domain": "ux_conversion",
    "question": "120.000 Impressionen führen zu 1.800 Klicks. Wie hoch ist die Klickrate (CTR)?",
    "options": {
      "A": "66,7 Prozent",
      "B": "1,5 Prozent",
      "C": "15 Prozent",
      "D": "0,15 Prozent"
    },
    "answer": "B",
    "explanation": "CTR = Klicks geteilt durch Impressionen mal 100: 1.800 geteilt durch 120.000 ergibt 1,5 Prozent.",
    "id": 867
  },
  {
    "domain": "ux_conversion",
    "question": "Eine Kampagne kostet 2.250 Euro und erzeugt 1.500 Klicks. Wie hoch ist der durchschnittliche CPC?",
    "options": {
      "A": "15,00 Euro",
      "B": "2,25 Euro",
      "C": "1,50 Euro",
      "D": "0,67 Euro"
    },
    "answer": "C",
    "explanation": "CPC = Kosten geteilt durch Klicks: 2.250 geteilt durch 1.500 ergibt 1,50 Euro.",
    "id": 868
  },
  {
    "domain": "ux_conversion",
    "question": "Dieselbe Kampagne (2.250 Euro) erzielt 90 Bestellungen. Wie hoch sind die Kosten je Bestellung (CPO)?",
    "options": {
      "A": "25 Euro",
      "B": "0,04 Euro",
      "C": "20 Euro",
      "D": "2,50 Euro"
    },
    "answer": "A",
    "explanation": "CPO = Kosten geteilt durch Bestellungen: 2.250 geteilt durch 90 ergibt 25 Euro.",
    "id": 869
  },
  {
    "domain": "ux_conversion",
    "question": "2.400 Sendungen, davon 552 Retouren. Wie hoch ist die Retourenquote?",
    "options": {
      "A": "2,3 Prozent",
      "B": "77 Prozent",
      "C": "4,3 Prozent",
      "D": "23 Prozent"
    },
    "answer": "D",
    "explanation": "Retourenquote = Retouren geteilt durch Sendungen mal 100: 552 geteilt durch 2.400 ergibt 23 Prozent.",
    "id": 870
  },
  {
    "domain": "ux_conversion",
    "question": "Pro Retoure fallen 4,50 Euro Rückporto und 3,50 Euro Bearbeitung an, es gab 552 Retouren. Wie hoch sind die gesamten Retourenkosten?",
    "options": {
      "A": "2.484 Euro",
      "B": "1.932 Euro",
      "C": "4.416 Euro",
      "D": "6.400 Euro"
    },
    "answer": "C",
    "explanation": "Kosten je Retoure: 4,50 plus 3,50 gleich 8 Euro. Mal 552 ergibt 4.416 Euro. Die anderen Werte berücksichtigen nur einen Teil der Kosten.",
    "id": 871
  },
  {
    "domain": "ux_conversion",
    "question": "Von 5.000 Kundinnen und Kunden haben 1.250 mehr als einmal bestellt. Wie hoch ist die Wiederkaufrate?",
    "options": {
      "A": "20 Prozent",
      "B": "4 Prozent",
      "C": "75 Prozent",
      "D": "25 Prozent"
    },
    "answer": "D",
    "explanation": "Wiederkaufrate = Mehrfachkäufer geteilt durch alle Kunden: 1.250 geteilt durch 5.000 ergibt 25 Prozent.",
    "id": 872
  },
  {
    "domain": "ux_conversion",
    "question": "Wozu dient eine Kohortenanalyse?",
    "options": {
      "A": "Sie teilt Artikel nach Umsatzanteil in A-, B- und C-Güter ein und steuert so die Lagerhaltung.",
      "B": "Sie bewertet Kunden nach Kaufzeitpunkt, Kaufhäufigkeit und Kaufwert in Segmenten.",
      "C": "Sie vergleicht das Verhalten von Kundengruppen mit gleichem Startzeitpunkt über die Zeit hinweg.",
      "D": "Sie zerlegt die Abweichung zwischen Plan- und Istkosten in Preis- und Mengenanteile."
    },
    "answer": "C",
    "explanation": "Eine Kohorte fasst Kunden zusammen, die zum selben Zeitpunkt begonnen haben, etwa im Erstkaufmonat. So lassen sich Wiederkauf und Bindung vergleichen.",
    "id": 873
  },
  {
    "domain": "ux_conversion",
    "question": "Wofür steht das R in der RFM-Analyse?",
    "options": {
      "A": "Retention: Wie viele Kunden bleiben dem Unternehmen treu.",
      "B": "Recency: Wie lange liegt der letzte Kauf zurück.",
      "C": "Return: Wie viel Prozent der Ware zurückgesendet wird.",
      "D": "Reach: Wie viele Menschen sehen die Werbeanzeigen."
    },
    "answer": "B",
    "explanation": "RFM steht für Recency, Frequency und Monetary Value. Recency beschreibt die Zeit seit dem letzten Kauf und hilft bei der Segmentierung.",
    "id": 874
  },
  {
    "domain": "ux_conversion",
    "question": "Welche Voraussetzung gilt für Analysetools, die über Cookies oder ähnliche Technologien auf das Endgerät zugreifen?",
    "options": {
      "A": "Keine, solange die Nutzerdaten mit einem Pseudonym versehen werden und die Auswertung intern erfolgt.",
      "B": "Ein Hinweis im Impressum des Shops genügt als Rechtsgrundlage für den Zugriff auf das Endgerät.",
      "C": "Ein nachträglicher Widerspruch (Opt-out) in den Einstellungen genügt als Rechtsgrundlage.",
      "D": "Eine vorherige Einwilligung nach dem TDDDG, sofern der Zugriff nicht technisch zwingend erforderlich ist."
    },
    "answer": "D",
    "explanation": "Für Zugriffe auf Endeinrichtungen, die nicht unbedingt erforderlich sind, verlangt das TDDDG die Einwilligung vorab. Pseudonymisierung oder Impressumshinweise ersetzen sie nicht.",
    "id": 875
  },
  {
    "domain": "ux_conversion",
    "question": "Was beschreibt der Begriff Zero Moment of Truth?",
    "options": {
      "A": "Die Recherchephase vor dem Kauf, in der Kunden Bewertungen und Vergleiche nutzen.",
      "B": "Den Zeitpunkt der Rechnungsstellung nach Ablauf der gesetzlichen Widerrufsfrist.",
      "C": "Den Moment, in dem der Kunde das Paket erhält und zu Hause auspackt.",
      "D": "Den ersten Besuch eines Kunden im stationären Ladengeschäft der Marke."
    },
    "answer": "A",
    "explanation": "Der Begriff beschreibt die Informationsphase vor Kontakt mit dem Anbieter. Sie prägt heute viele Kaufentscheidungen und liegt vor der eigentlichen Bestellung.",
    "id": 876
  },
  {
    "domain": "ux_conversion",
    "question": "Ein Kunde probiert im Ladengeschäft Schuhe an und bestellt sie anschließend beim günstigeren Onlineshop. Wie heißt dieses Verhalten?",
    "options": {
      "A": "Cross-Selling",
      "B": "Showrooming",
      "C": "Webrooming",
      "D": "Retargeting"
    },
    "answer": "B",
    "explanation": "Beim Showrooming nutzt der Kunde den stationären Handel zur Beratung und kauft online. Beim Webrooming läuft es umgekehrt.",
    "id": 877
  },
  {
    "domain": "ux_conversion",
    "question": "Beim Kauf einer Kamera schlägt der Shop eine passende Speicherkarte als Ergänzung vor. Wie heißt diese Verkaufstechnik?",
    "options": {
      "A": "Down-Selling",
      "B": "Up-Selling",
      "C": "Retargeting",
      "D": "Cross-Selling"
    },
    "answer": "D",
    "explanation": "Cross-Selling ergänzt den Kauf um passende Zusatzprodukte. Beim Up-Selling wird ein höherwertiges Modell des gleichen Produkts angeboten.",
    "id": 878
  },
  {
    "domain": "ux_conversion",
    "question": "Was besagt das Hick'sche Gesetz für die Gestaltung von Auswahlmenüs?",
    "options": {
      "A": "Je weiter ein Button entfernt ist, desto häufiger wird er angeklickt.",
      "B": "Je kleiner ein Button, desto schneller lässt er sich anklicken.",
      "C": "Je mehr Optionen zur Wahl stehen, desto länger dauert die Entscheidung.",
      "D": "Nutzer merken sich Anfang und Ende einer Liste am besten."
    },
    "answer": "C",
    "explanation": "Das Hick'sche Gesetz sagt, dass die Entscheidungszeit mit der Zahl der Alternativen steigt. Deshalb helfen übersichtliche Menüs und klare Voreinstellungen.",
    "id": 879
  },
  {
    "domain": "ux_conversion",
    "question": "Was verlangt die ab 19. Juni 2026 geltende Regelung zum Widerrufsbutton bei online abgeschlossenen Fernabsatzverträgen?",
    "options": {
      "A": "Dass der Widerruf nach Registrierung und Login im Kundenkonto erklärt werden muss und ohne Konto nicht möglich sein darf.",
      "B": "Dass auf die Widerrufsmöglichkeit im Impressum des Shops und in den AGB hingewiesen werden muss, nicht im Bestellprozess.",
      "C": "Dass der Widerruf über das Kontaktformular des Shops und mit Angabe des Widerrufsgrunds erklärt werden muss.",
      "D": "Eine leicht zugängliche elektronische Widerrufsfunktion, mit der Verbraucher den Widerruf online in wenigen Schritten erklären können."
    },
    "answer": "D",
    "explanation": "Online abgeschlossene Verträge müssen künftig auch online einfach widerrufbar sein. Kontozwang, Pflichtbegründung oder versteckte Hinweise erfüllen das nicht.",
    "id": 880
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Ein Teamleiter sagt zu einer Mitarbeiterin: 'Die Berichte sind wieder nicht fertig.' Sie hört heraus: 'Du bist unfähig.' Welche Ebene der Nachricht nach Schulz von Thun hat sie vor allem wahrgenommen?",
    "options": {
      "A": "Die Appellebene, die eine Terminverschiebung ausdrücklich verlangt.",
      "B": "Die Selbstoffenbarungs- und Beziehungsebene, die sie als persönliche Abwertung deutete.",
      "C": "Die reine Sachebene, die den Stand der Berichte sachlich beschreibt und nichts weiter aussagt.",
      "D": "Die Metaebene, die eine Rechtsfolge für den Arbeitsvertrag benennt."
    },
    "answer": "B",
    "explanation": "Nach dem Vier-Ohren-Modell hat jede Nachricht Sach-, Selbstoffenbarungs-, Beziehungs- und Appellseite. Hier hört die Mitarbeiterin die Beziehungsseite (Geringschätzung) heraus. Die Sachebene wäre die bloße Feststellung.",
    "id": 881
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Paul Watzlawick formulierte: 'Man kann nicht nicht kommunizieren.' Was folgt daraus für das Verhalten eines Chefs, der im Meeting schweigend aus dem Fenster blickt?",
    "options": {
      "A": "Auch sein Schweigen und sein Blick senden eine Botschaft an die Anwesenden.",
      "B": "Er sendet eine Botschaft, wenn jemand ihn im Meeting direkt anspricht.",
      "C": "Seine Haltung bleibt für die Beziehung zum Team ohne Bedeutung, wenn er nichts sagt.",
      "D": "Er kommuniziert nicht, wenn er im Meeting keine Wörter ausspricht."
    },
    "answer": "A",
    "explanation": "Nach Watzlawicks erstem Axiom ist jedes Verhalten Kommunikation, auch Schweigen. Das Team deutet es, etwa als Desinteresse. Kommunikation setzt also keine Worte voraus.",
    "id": 882
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "In einem Mitarbeitergespräch will die Führungskraft Kritik so äußern, dass sie ankommt. Welche Formulierung entspricht einer Ich-Botschaft?",
    "options": {
      "A": "'Man müsste die Retouren eigentlich schneller bearbeiten, das wünschen sich viele im Haus.'",
      "B": "'Du schaffst es einfach nicht, die Retouren zügig und sorgfältig zu bearbeiten.'",
      "C": "'Im Team weiß man längst, dass du bei den Retouren zu langsam arbeitest.'",
      "D": "'Mir fällt auf, dass die Retouren länger liegen, und das beunruhigt mich.'"
    },
    "answer": "D",
    "explanation": "Ich-Botschaften beschreiben die eigene Wahrnehmung und Wirkung ohne Vorwurf. Du-Botschaften, Verallgemeinerungen und unpersönliche Formulierungen wirken beschuldigend oder unklar.",
    "id": 883
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Regel gehört zu einem konstruktiven Feedback?",
    "options": {
      "A": "Konkretes Verhalten beschreiben, statt die Person insgesamt zu bewerten.",
      "B": "Möglichst viele Kritikpunkte in einem Gespräch sammeln und nacheinander nennen.",
      "C": "Das Feedback nach einigen Wochen und vor den Kollegen im Team geben.",
      "D": "Verallgemeinernde Aussagen nutzen, damit die Kritik klar und deutlich wirkt."
    },
    "answer": "A",
    "explanation": "Gutes Feedback ist zeitnah, konkret und beschreibend und lässt dem Empfänger Raum zur Antwort. Pauschalurteile und öffentliches Bloßstellen schaden der Beziehung.",
    "id": 884
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Technik gehört zum aktiven Zuhören?",
    "options": {
      "A": "Das Gehörte mit eigenen Worten zusammenfassen und bei Unklarheit nachfragen.",
      "B": "Dem Gegenüber sofort die eigene Lösung nennen, noch bevor er fertig gesprochen hat.",
      "C": "Zustimmend nicken und bei Unklarheiten bewusst nicht nachfragen, um den Redefluss nicht zu stören.",
      "D": "Auf einzelne Reizwörter achten und den Rest des Gesagten ausblenden."
    },
    "answer": "A",
    "explanation": "Beim aktiven Zuhören spiegelt man Inhalte (Paraphrasieren), fragt nach und zeigt Aufmerksamkeit. Vorschnelle Lösungen oder Nebenbeschäftigung verhindern Verstehen.",
    "id": 885
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Ein Mitarbeiter kennt seine Stärken, die Kollegen kennen sie ebenfalls, aber er kennt nicht seine Wirkung auf Kunden, die seine Kollegen hingegen wahrnehmen. In welchem Bereich des Johari-Fensters liegt diese Wirkung?",
    "options": {
      "A": "Im blinden Fleck, den andere sehen und er selbst nicht.",
      "B": "Im öffentlichen Bereich, den alle Beteiligten kennen und der offen besprochen wird.",
      "C": "Im Geheimbereich, den er bewusst verbirgt.",
      "D": "Im unbekannten Bereich, den niemand kennt."
    },
    "answer": "A",
    "explanation": "Der blinde Fleck umfasst Verhaltensweisen, die anderen auffallen, dem Betreffenden selbst aber nicht bewusst sind. Feedback verkleinert ihn.",
    "id": 886
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Führungsstile beschreibt Kurt Lewin in seinen klassischen Untersuchungen?",
    "options": {
      "A": "Direktiv, kooperativ und situativ.",
      "B": "Autoritär, demokratisch und Laissez-faire.",
      "C": "Patriarchalisch, kooperativ und partizipativ.",
      "D": "Transaktional und transformational."
    },
    "answer": "B",
    "explanation": "Lewin unterscheidet den autoritären, den demokratischen und den Laissez-faire-Stil. Die anderen Aufzählungen vermischen Begriffe aus anderen Theorien.",
    "id": 887
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Eine Teamleiterin im Kundenservice gibt einem neuen, motivierten, aber unerfahrenen Mitarbeiter genaue Anweisungen und kontrolliert die Ergebnisse eng. Nach der situativen Führung (Hersey und Blanchard) entspricht das welchem Stil?",
    "options": {
      "A": "Dem delegierenden Stil mit geringer Aufgaben- und geringer Beziehungsorientierung.",
      "B": "Dem Laissez-faire-Stil, der ganz ohne Steuerung auskommt.",
      "C": "Dem unterweisenden Stil mit hoher Aufgaben- und geringer Beziehungsorientierung.",
      "D": "Dem partizipierenden Stil mit hoher Beziehungs- und geringer Aufgabenorientierung."
    },
    "answer": "C",
    "explanation": "Bei geringer Reife und hoher Motivation passt die Anweisung (telling) mit enger Kontrolle. Delegieren eignet sich für hohe Reife.",
    "id": 888
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Beim Führen durch Zielvereinbarung (Management by Objectives) gilt als wesentliches Merkmal:",
    "options": {
      "A": "Ziele werden von der Führung einseitig vorgegeben und wöchentlich nach Gutdünken angepasst.",
      "B": "Die Führungskraft legt die Ziele fest und entscheidet über die Arbeitsschritte der Mitarbeiter.",
      "C": "Es werden die Fehler der Mitarbeiter dokumentiert, bewertet und mit Konsequenzen verknüpft.",
      "D": "Ziele werden gemeinsam vereinbart, die Wege dorthin verantwortet der Mitarbeiter weitgehend selbst."
    },
    "answer": "D",
    "explanation": "MbO setzt auf vereinbarte, messbare Ziele und Handlungsspielraum. Dadurch steigt Selbstverantwortung. Ständige Anweisungen oder Strafen widersprechen dem Prinzip.",
    "id": 889
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Aussage zur Zwei-Faktoren-Theorie von Herzberg trifft zu?",
    "options": {
      "A": "Motivatoren sind äußere Arbeitsbedingungen wie Raumtemperatur und Gehalt im Betrieb.",
      "B": "Gehalt ist der stärkste Motivator und erzeugt langfristig Zufriedenheit bei den Beschäftigten.",
      "C": "Hygienefaktoren steigern die Zufriedenheit stärker als Motivatoren wie Anerkennung.",
      "D": "Hygienefaktoren verhindern Unzufriedenheit, Motivatoren wie Anerkennung fördern Zufriedenheit."
    },
    "answer": "D",
    "explanation": "Herzberg trennt Hygienefaktoren (Gehalt, Arbeitsbedingungen) von Motivatoren (Anerkennung, Verantwortung). Fehlen Hygienefaktoren, entsteht Unzufriedenheit, ihr Vorhandensein motiviert aber nicht dauerhaft.",
    "id": 890
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Stufe steht in Maslows Bedürfnispyramide ganz unten?",
    "options": {
      "A": "Die Wertschätzungsbedürfnisse nach Status, Anerkennung und Prestige im Berufsleben.",
      "B": "Die sozialen Bedürfnisse nach Zugehörigkeit.",
      "C": "Die Selbstverwirklichung, die höchste Entwicklungsstufe.",
      "D": "Die physiologischen Grundbedürfnisse wie Nahrung und Schlaf."
    },
    "answer": "D",
    "explanation": "Die Pyramide beginnt bei den Grundbedürfnissen, dann folgen Sicherheit, Soziales, Wertschätzung und Selbstverwirklichung.",
    "id": 891
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Ein Team im E-Commerce bildet sich neu. Nach der Kennenlernphase kommt es zu Rollenkämpfen und Spannungen. Welche Phase nach Tuckman liegt vor?",
    "options": {
      "A": "Die Forming-Phase.",
      "B": "Die Norming-Phase.",
      "C": "Die Storming-Phase.",
      "D": "Die Performing-Phase."
    },
    "answer": "C",
    "explanation": "Tuckman beschreibt Forming (Kennenlernen), Storming (Konflikte), Norming (Regeln), Performing (Leistung). Spannungen und Machtkämpfe gehören zu Storming.",
    "id": 892
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Zwei Abteilungen streiten über Budgets, beide drohen mit Konsequenzen und bilden Koalitionen. Auf welcher Eskalationsstufe nach Glasl befindet sich der Konflikt ungefähr?",
    "options": {
      "A": "Auf der Stufe der Konfliktlösung, die beide Seiten zufrieden stellt.",
      "B": "Auf der Stufe der gemeinsamen Zielsuche, die noch Kooperation zeigt.",
      "C": "Auf der Stufe der Verhärtung, bei der Standpunkte erstmals aufeinanderprallen und Gespräche noch möglich sind.",
      "D": "Auf der Stufe der Koalitionen und Drohstrategien, die bereits Win-lose-Denken zeigt."
    },
    "answer": "D",
    "explanation": "Nach Glasl entsprechen Koalitionssuche und Drohungen den mittleren Stufen. Dort rückt ein Sieg über den Gegner in den Vordergrund, Kooperation schwindet.",
    "id": 893
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Strategie nach Thomas und Kilmann führt in einem Konflikt zu einer für beide Seiten tragfähigen Lösung (Win-win)?",
    "options": {
      "A": "Das Nachgeben, bei dem eine Seite ihre Interessen aufgibt.",
      "B": "Das Vermeiden, bei dem der Konflikt unbearbeitet bleibt.",
      "C": "Die Kooperation, bei der Interessen beider Seiten offen verhandelt werden.",
      "D": "Das Durchsetzen, bei dem eine Seite die andere überstimmt und die eigenen Ziele erreicht."
    },
    "answer": "C",
    "explanation": "Kooperation sucht eine Lösung, die die Interessen beider berücksichtigt. Vermeiden, Nachgeben und Durchsetzen enden mit mindestens einem Verlierer oder gar keiner Lösung.",
    "id": 894
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "In einer Teamsitzung sollen möglichst viele Ideen für neue Kundenservice-Angebote gesammelt werden, ohne sie sofort zu bewerten. Welche Moderationsmethode passt?",
    "options": {
      "A": "Brainstorming mit Bewertung erst in einer späteren Phase.",
      "B": "Eine Fishbowl-Diskussion mit sprechender Innengruppe.",
      "C": "Ein Rollenspiel mit Rollenkarten und Bewertung.",
      "D": "Eine Kartenabfrage, bei der sofort die drei besten Ideen ausgewählt werden."
    },
    "answer": "A",
    "explanation": "Beim Brainstorming gilt Quantität vor Qualität, Kritik wird zurückgestellt. Sofortige Bewertung bremst Kreativität.",
    "id": 895
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Eine Moderatorin lässt Teilnehmer ihre Gedanken auf Karten schreiben und an eine Pinnwand heften. Wie heißt dieses Vorgehen?",
    "options": {
      "A": "ABC-Analyse, die Artikel nach Umsatz klassifiziert.",
      "B": "Delphi-Methode, bei der anonyme Experten per Post befragt werden.",
      "C": "Kartenabfrage, eine Technik der Metaplan-Methode.",
      "D": "Balanced Scorecard, die Kennzahlen in vier Perspektiven ordnet."
    },
    "answer": "C",
    "explanation": "Karten, Pinnwand und Clustern sind typisch für die Metaplan-Technik. Die anderen Methoden haben andere Zwecke.",
    "id": 896
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Eine Präsentation für die Geschäftsführung soll überzeugen. Welcher Aufbau empfiehlt sich üblicherweise?",
    "options": {
      "A": "Einleitung mit Firmengeschichte, Hauptteil mit allen Rohdaten, Schluss mit der Bitte um Fragen",
      "B": "Einleitung mit Ziel und Nutzen, Hauptteil mit Argumenten, Schluss mit Zusammenfassung und Handlungsempfehlung.",
      "C": "Einleitung mit Humor und Anekdoten, Hauptteil mit Detailtabellen, Schluss mit Dank an das Publikum",
      "D": "Hauptteil in freier Rede ohne Gliederung, Einleitung und Schluss entfallen zugunsten der Diskussion"
    },
    "answer": "B",
    "explanation": "Ein klarer Dreischritt aus Einleitung, Hauptteil und Schluss mit Handlungsempfehlung hilft dem Publikum, der Argumentation zu folgen.",
    "id": 897
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Was gehört zu einer guten Folie in einer Präsentation?",
    "options": {
      "A": "Detailtabellen mit zwanzig Zeilen, damit alle Informationen sichtbar sind.",
      "B": "Zehn Stichpunkte, die der Redner Wort für Wort abliest.",
      "C": "Eine zentrale Aussage mit wenig Text und lesbarer Schriftgröße.",
      "D": "Ein Hintergrundbild, das hinter dem Text liegt und die Folie belebt."
    },
    "answer": "C",
    "explanation": "Folien unterstützen den Vortrag und sind kein Skript. Reduktion auf eine Kernaussage und gute Lesbarkeit sind Grundregeln.",
    "id": 898
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Für eine freie Stelle im Kundenservice erstellt die Personalleiterin zuerst ein Anforderungsprofil. Welchen Zweck hat dieses Profil?",
    "options": {
      "A": "Es dokumentiert die Leistungsbeurteilung der bisherigen Stelleninhaberin für das Zeugnis.",
      "B": "Es ersetzt den Arbeitsvertrag und regelt das Gehalt der neuen Mitarbeiter verbindlich.",
      "C": "Es dient der Werbung für die Stelle auf den Karriereseiten und Jobportalen.",
      "D": "Es beschreibt Qualifikationen und Eigenschaften, an denen Bewerber objektiv gemessen werden."
    },
    "answer": "D",
    "explanation": "Das Anforderungsprofil ist Grundlage von Stellenausschreibung und Auswahl. Der Arbeitsvertrag regelt dagegen die Vertragsbedingungen.",
    "id": 899
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Ein Bewerber wird in einem Vorstellungsgespräch nach seiner Schwangerschaftsplanung gefragt. Warum ist die Frage problematisch?",
    "options": {
      "A": "Sie ist erlaubt, weil der Arbeitgeber zur Planung des Personals auch private Fragen stellen darf.",
      "B": "Sie ist verboten, wenn der Betriebsrat beim Gespräch anwesend ist und dies protokollieren lässt.",
      "C": "Sie verstößt regelmäßig gegen das Allgemeine Gleichbehandlungsgesetz (AGG) wegen Geschlechtsdiskriminierung.",
      "D": "Sie verletzt das Arbeitszeitgesetz wegen unzulässiger Eingriffe in die Planung des Personals."
    },
    "answer": "C",
    "explanation": "Fragen nach Schwangerschaft oder Familienplanung sind in der Regel unzulässig, weil sie wegen des Geschlechts diskriminieren können. Das AGG schützt Bewerber vor Benachteiligung.",
    "id": 900
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welches Instrument der Personalauswahl gilt als besonders aussagekräftig, weil es Verhalten in praxisnahen Aufgaben beobachtet?",
    "options": {
      "A": "Das unstrukturierte Gespräch nach dem ersten Eindruck.",
      "B": "Die Auswertung von Zeugnisnoten ohne Gespräch.",
      "C": "Das Assessment-Center mit Übungen und mehreren Beobachtern.",
      "D": "Ein Online-Persönlichkeitsfragebogen ohne Beobachtung des Verhaltens."
    },
    "answer": "C",
    "explanation": "Assessment-Center nutzen Rollenspiele, Präsentationen und Gruppenübungen mit mehreren Beobachtern. Zeugnisnoten, Fragebögen und unstrukturierte Gespräche beobachten kein Verhalten in praxisnahen Aufgaben.",
    "id": 901
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Nach § 99 Betriebsverfassungsgesetz muss der Arbeitgeber in Betrieben mit Betriebsrat und mehr als zwanzig Wahlberechtigten vor einer Einstellung:",
    "options": {
      "A": "Den Betriebsrat anhören und ohne dessen Zustimmung einstellen.",
      "B": "Die Zustimmung des Wirtschaftsausschusses einholen.",
      "C": "Den Betriebsrat erst nach Vertragsunterzeichnung informieren.",
      "D": "Den Betriebsrat unterrichten und dessen Zustimmung einholen."
    },
    "answer": "D",
    "explanation": "Der Betriebsrat hat bei Einstellungen ein Mitbestimmungsrecht und kann seine Zustimmung aus bestimmten Gründen verweigern. Eine Information erst nach Vertragsschluss genügt nicht.",
    "id": 902
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Ein Lager arbeitet im Schichtbetrieb. Nach dem Arbeitszeitgesetz darf die werktägliche Arbeitszeit grundsätzlich acht Stunden nicht überschreiten. Auf wie viele Stunden ist sie höchstens verlängerbar?",
    "options": {
      "A": "Auf zwölf Stunden, wenn innerhalb von sechs Monaten im Durchschnitt zehn Stunden eingehalten werden.",
      "B": "Auf zehn Stunden, wenn innerhalb von sechs Monaten im Durchschnitt acht Stunden eingehalten werden.",
      "C": "Auf neun Stunden, wenn innerhalb von zwölf Monaten im Durchschnitt acht Stunden eingehalten werden.",
      "D": "Auf elf Stunden, wenn der Betriebsrat zustimmt und der Ausgleich innerhalb eines Monats erfolgt."
    },
    "answer": "B",
    "explanation": "§ 3 ArbZG erlaubt bis zu zehn Stunden bei Ausgleich innerhalb von sechs Kalendermonaten oder 24 Wochen auf durchschnittlich acht Stunden.",
    "id": 903
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Mindestruhezeit gilt nach dem Arbeitszeitgesetz zwischen zwei Arbeitstagen für Arbeitnehmer im Regelfall?",
    "options": {
      "A": "Vierundzwanzig Stunden ununterbrochene Ruhezeit.",
      "B": "Acht Stunden ununterbrochene Ruhezeit.",
      "C": "Elf Stunden ununterbrochene Ruhezeit.",
      "D": "Fünf Stunden Ruhezeit mit Unterbrechungen."
    },
    "answer": "C",
    "explanation": "§ 5 ArbZG verlangt eine ununterbrochene Ruhezeit von mindestens elf Stunden nach Ende der täglichen Arbeitszeit.",
    "id": 904
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Eine Führungskraft überträgt einer Mitarbeiterin die Verantwortung für die Pflege der Produktdaten samt Entscheidungsbefugnis. Welche Voraussetzung ist für erfolgreiche Delegation entscheidend?",
    "options": {
      "A": "Die Delegation erfolgt an die dienstälteste Person der Abteilung.",
      "B": "Aufgabe, Kompetenz und Verantwortung müssen übereinstimmen und klar abgegrenzt sein.",
      "C": "Die Führungskraft behält die Entscheidungen, übergibt aber die Haftung für Fehler an die Mitarbeiterin.",
      "D": "Die Mitarbeiterin darf über die Aufgabe entscheiden, aber erst nach Genehmigung jedes Schrittes."
    },
    "answer": "B",
    "explanation": "Das Kongruenzprinzip verlangt, dass Aufgabe, Kompetenz und Verantwortung zusammenfallen. Ohne klare Abgrenzung und angemessene Kontrolle scheitert Delegation.",
    "id": 905
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Beim Management by Exception greift die Führungskraft in der Regel ein, wenn:",
    "options": {
      "A": "Aufgaben nach Plan und ohne Beanstandung ablaufen.",
      "B": "Abweichungen vom vereinbarten Rahmen auftreten.",
      "C": "Eine Aufgabe termingerecht erledigt wurde.",
      "D": "Zu Beginn jedes Arbeitstages unabhängig vom Anlass."
    },
    "answer": "B",
    "explanation": "MbE sieht ein Eingreifen nur bei Abweichungen von Sollwerten vor, damit die Führungskraft entlastet wird. Das Verfahren setzt klare Toleranzgrenzen voraus.",
    "id": 906
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welcher Aspekt unterscheidet Führung von Management im engeren Sinn häufig?",
    "options": {
      "A": "Führung richtet sich auf Strukturen und Ressourcen, Management stärker auf Menschen und Motivation.",
      "B": "Führung richtet sich auf Menschen und Motivation, Management stärker auf Strukturen und Ressourcen.",
      "C": "Führung meint die Geschäftsleitung, Management dagegen jede Aufgabe der Teamleitung.",
      "D": "Führung gilt für Vertriebsaufgaben, Management für Verwaltungsaufgaben im Unternehmen."
    },
    "answer": "B",
    "explanation": "In der Literatur wird Führung als zwischenmenschlicher Einfluss, Management als Planung, Organisation und Kontrolle verstanden.",
    "id": 907
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Aussage zum Eisbergmodell der Kommunikation ist richtig?",
    "options": {
      "A": "Sachinhalte machen den sichtbaren kleinen Teil aus, Beziehung und Gefühle liegen unter der Oberfläche.",
      "B": "Das Modell beschreibt, dass Sachinhalte, Gefühle und Beziehung im Gespräch gleich viel Raum einnehmen.",
      "C": "Der sichtbare Teil umfasst Tonfall und Körpersprache, unter der Oberfläche liegen die Sachinhalte.",
      "D": "Gefühle sind der sichtbare Teil des Gesprächs, Sachinhalte liegen unter der Oberfläche."
    },
    "answer": "A",
    "explanation": "Das Eisbergmodell besagt, dass der Sachinhalt nur einen kleinen sichtbaren Anteil bildet, während Beziehungsaspekte das Gespräch stark beeinflussen.",
    "id": 908
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Ein Shop schreibt eine Stelle als 'Junge, dynamische Kundenberaterin gesucht' aus. Warum ist das nach dem AGG problematisch?",
    "options": {
      "A": "Die Ausschreibung deutet auf eine Benachteiligung wegen Alter und Geschlecht hin.",
      "B": "Die Ausschreibung ist unzulässig, weil sie die Schwerbehindertenvertretung nicht benennt.",
      "C": "Die Ausschreibung ist problematisch, weil sie keine Befristung der Stelle nennt.",
      "D": "Die Ausschreibung ist unproblematisch, weil Stellenanzeigen frei gestaltet werden dürfen."
    },
    "answer": "A",
    "explanation": "Nach § 11 AGG dürfen Stellen nicht diskriminierend ausgeschrieben werden. 'Jung' und die weibliche Form allein können Indizien für Benachteiligung sein. Es drohen Entschädigungsansprüche.",
    "id": 909
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Probezeit-Kündigungsfrist gilt nach § 622 BGB während einer vereinbarten Probezeit von maximal sechs Monaten, wenn nichts anderes vereinbart wurde?",
    "options": {
      "A": "Vier Wochen zum Monatsende.",
      "B": "Eine Woche zum Monatsende.",
      "C": "Drei Wochen zum Monatsende.",
      "D": "Zwei Wochen."
    },
    "answer": "D",
    "explanation": "§ 622 Abs. 3 BGB sieht in der Probezeit eine Frist von zwei Wochen vor. Die Grundkündigungsfrist von vier Wochen zum 15. oder Monatsende gilt danach.",
    "id": 910
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Die Führungskraft setzt für ihr Team das Ziel 'den Retourenanteil im nächsten Quartal von 18 auf 14 Prozent senken'. Welches Merkmal der SMART-Formel erfüllt diese Formulierung besonders klar?",
    "options": {
      "A": "Attraktiv, weil sie dem Team Bonuszahlungen für das Quartal zusichert.",
      "B": "Terminiert ist sie nicht, weil in der Formulierung kein Zeitraum erscheint.",
      "C": "Realistisch ist sie nicht, weil Retourenquoten durch ein Team nicht beeinflussbar sind.",
      "D": "Messbar, denn Ausgangswert, Zielwert und Zeitraum sind konkret benannt."
    },
    "answer": "D",
    "explanation": "SMART steht für spezifisch, messbar, attraktiv (akzeptiert), realistisch, terminiert. Die Aussage enthält Zahlen und einen Zeitraum, ist also messbar und terminiert.",
    "id": 911
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Eine Moderatorin will in einer Teamrunde Ergebnisse sichern. Was gehört zur Ergebnissicherung?",
    "options": {
      "A": "Ein Protokoll mit Beschlüssen, Verantwortlichen und Terminen.",
      "B": "Eine mündliche Zusammenfassung am Ende, ohne Festhalten von Zuständigkeiten.",
      "C": "Eine Liste der Themen der Sitzung ohne Beschlüsse und Termine.",
      "D": "Eine Sammlung aller Wortmeldungen im Wortlaut ohne Auswahl der Ergebnisse."
    },
    "answer": "A",
    "explanation": "Verbindliche Ergebnisse enthalten Maßnahme, Zuständigkeit und Termin. Ohne Dokumentation gehen Beschlüsse häufig verloren.",
    "id": 912
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Nach Belbin besetzt ein Teammitglied die Rolle 'Umsetzer'. Was ist seine typische Stärke?",
    "options": {
      "A": "Es repräsentiert das Team nach außen und knüpft neue Kontakte zu Partnern.",
      "B": "Es entwickelt ungewöhnliche Ideen und löst schwierige Probleme mit viel Fantasie.",
      "C": "Es setzt Pläne praktisch, zuverlässig und strukturiert in Handlung um.",
      "D": "Es kontrolliert Details und sucht gründlich nach Fehlern im Ergebnis."
    },
    "answer": "C",
    "explanation": "Belbins Umsetzer wandelt Ideen in praktische Arbeitsschritte um. Ideen liefert der Neuerer, Kontakte der Wegbereiter, Fehlersuche der Perfektionist.",
    "id": 913
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Eine Kundin beschwert sich lautstark am Telefon über ein verspätetes Paket. Welche Reaktion entspricht professionellem Beschwerdemanagement?",
    "options": {
      "A": "Sofort eine Entschuldigung per E-Mail senden und den Fall ohne Rückfrage schließen.",
      "B": "Der Kundin widersprechen und die Schuld beim Paketdienst abladen.",
      "C": "Zuhören, Verständnis zeigen, Lösung anbieten und das Ergebnis nachhalten.",
      "D": "Die Beschwerde an die Versandabteilung weiterleiten, ohne die Kundin zu informieren."
    },
    "answer": "C",
    "explanation": "Beschwerdemanagement umfasst Annahme, Bearbeitung, Lösung und Auswertung. Rechtfertigungen, Weiterleiten ohne Rückmeldung oder vorschnelle Abschlüsse lösen das Problem nicht.",
    "id": 914
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welcher Gesprächsstil passt zum Harvard-Konzept bei Verhandlungen?",
    "options": {
      "A": "Den eigenen Vorteil in den Mittelpunkt stellen und Fakten zurückhalten, um Druck aufzubauen.",
      "B": "Eine feste Position nennen und im Verlauf des Gesprächs nicht mehr von ihr abweichen.",
      "C": "Es wird zuerst über den Preis verhandelt, damit die Gespräche kurz bleiben und Zugeständnisse rasch fallen.",
      "D": "Auf Interessen statt Positionen achten und nach Optionen zum beiderseitigen Vorteil suchen."
    },
    "answer": "D",
    "explanation": "Das Harvard-Konzept trennt Mensch und Sache, fragt nach Interessen, entwickelt Optionen und nutzt objektive Kriterien.",
    "id": 915
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Kernaussage trifft auf das Sender-Empfänger-Modell zu?",
    "options": {
      "A": "Der Empfänger deutet die Nachricht, daher kann das Gemeinte vom Verstandenen abweichen.",
      "B": "Rückmeldungen sind in dem Modell nicht vorgesehen, der Empfänger nimmt die Nachricht passiv auf.",
      "C": "Störungen entstehen durch Lärm im Raum, Vorerfahrungen des Empfängers spielen dabei keine Rolle.",
      "D": "Der Empfänger versteht die Nachricht so, wie der Sender sie gemeint hat."
    },
    "answer": "A",
    "explanation": "Kommunikation kann durch Filter, Erfahrungen und Störungen verzerrt werden. Rückmeldung (Feedback) hilft, Missverständnisse zu erkennen.",
    "id": 916
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Ein neuer Kollege im Support wird in den ersten Wochen bewusst mit Patenschaft, Einarbeitungsplan und regelmäßigen Gesprächen begleitet. Welches Ziel verfolgt dieses Vorgehen?",
    "options": {
      "A": "Eine Prüfung der fachlichen Eignung in der Probezeit durch zusätzliche Tests.",
      "B": "Eine Verlagerung der Einarbeitung auf externe Seminare ohne betriebliche Begleitung.",
      "C": "Eine schnelle Integration und eine geringere Gefahr früher Kündigung.",
      "D": "Eine Entlastung des Teams durch längere Arbeitszeiten des neuen Kollegen."
    },
    "answer": "C",
    "explanation": "Strukturiertes Onboarding steigert Produktivität und Bindung. Patenschaften unterstützen fachlich und sozial.",
    "id": 917
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Information muss der Arbeitgeber nach dem Nachweisgesetz dem Arbeitnehmer wesentliche Arbeitsbedingungen betreffend schriftlich aushändigen?",
    "options": {
      "A": "Die Gewinnbeteiligung der Gesellschafter und die Höhe der Rücklagen des Unternehmens.",
      "B": "Die Betriebsordnung samt Pausenregelung, jedoch ohne Angaben zu Vergütung und Kündigung.",
      "C": "Die Gehaltsstruktur aller Beschäftigten im Unternehmen zum Vergleich mit Kollegen.",
      "D": "Unter anderem Beginn, Dauer, Vergütung, Arbeitszeit und Kündigungsfristen."
    },
    "answer": "D",
    "explanation": "Das Nachweisgesetz verlangt, die wesentlichen Vertragsbedingungen schriftlich festzuhalten. Dazu zählen Vergütung, Arbeitszeit, Kündigungsfristen und Tätigkeitsbeschreibung.",
    "id": 918
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Methode der Personalbedarfsplanung beantwortet die Frage, wie viele Mitarbeiter für eine geplante Auftragsmenge nötig sind?",
    "options": {
      "A": "Die Fortschreibung der Mitarbeiterzahl des Vorjahres abzüglich der Fluktuation der letzten Jahre.",
      "B": "Die quantitative Ermittlung aus Arbeitsmenge, Zeitbedarf je Einheit und verfügbarer Arbeitszeit.",
      "C": "Die Orientierung am Personalbestand vergleichbarer Betriebe in derselben Branche.",
      "D": "Eine Befragung der Beschäftigten, wie viel Mehrarbeit sie zusätzlich leisten möchten."
    },
    "answer": "B",
    "explanation": "Der Bedarf ergibt sich aus Arbeitsmenge mal Zeitbedarf geteilt durch die verfügbare Arbeitszeit je Mitarbeiter.",
    "id": 919
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Ein Versandlager benötigt für 3.600 Pakete im Monat je 6 Minuten Bearbeitungszeit. Eine Vollzeitkraft hat im Monat 144 produktive Stunden. Wie viele Vollzeitkräfte werden mindestens benötigt?",
    "options": {
      "A": "25 Vollzeitkräfte, also 3.600 durch 144.",
      "B": "0,4 Vollzeitkräfte, also 144 durch 360.",
      "C": "2,5 Vollzeitkräfte, also 360 Stunden durch 144 Stunden.",
      "D": "6 Vollzeitkräfte, weil jedes Paket sechs Minuten dauert."
    },
    "answer": "C",
    "explanation": "3.600 mal 6 Minuten gleich 21.600 Minuten oder 360 Stunden. Geteilt durch 144 Stunden ergibt 2,5 Vollzeitkräfte.",
    "id": 920
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Rolle hat die Führungskraft im Mitarbeitergespräch nach dem Prinzip 'Fordern und Fördern'?",
    "options": {
      "A": "Sie formuliert klare Erwartungen und unterstützt bei Entwicklung und Qualifizierung.",
      "B": "Sie konzentriert sich auf Lob und verzichtet auf klare Leistungsziele.",
      "C": "Sie überträgt die Entwicklung der Mitarbeiter dem Betriebsrat und der Personalabteilung.",
      "D": "Sie fordert hohe Leistung und gibt dazu keine Rückmeldung zur Entwicklung."
    },
    "answer": "A",
    "explanation": "Fordern und Fördern verbindet Zielvorgabe und Unterstützung. Reine Forderung oder reines Laufenlassen verfehlen die Wirkung.",
    "id": 921
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Ein Mitarbeiter nutzt in der Kundenkommunikation viele Fachwörter, die Kunden nicht kennen. Welche Regel guter Kommunikation wird verletzt?",
    "options": {
      "A": "Die Anpassung der Sprache an den Empfänger.",
      "B": "Die Regel, Botschaften in der Ich-Form zu formulieren.",
      "C": "Das Prinzip, aktiv zuzuhören und nachzufragen.",
      "D": "Die Regel, Kritik unter vier Augen zu äußern."
    },
    "answer": "A",
    "explanation": "Gute Kommunikation orientiert sich am Verständnis des Empfängers. Fachsprache ohne Erklärung führt zu Missverständnissen.",
    "id": 922
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Besprechungsform eignet sich, wenn eine Entscheidung dringend ist und nur wenige Beteiligte nötig sind?",
    "options": {
      "A": "Eine schriftliche Umfrage unter allen Mitarbeitern mit mehrwöchiger Rückmeldefrist.",
      "B": "Ein kurzes Stand-up-Meeting mit klarer Tagesordnung und Beschlussfassung.",
      "C": "Eine Videokonferenz mit allen Standorten und offener Redeliste ohne Zeitlimit.",
      "D": "Ein Rundlauf-Protokoll, das nacheinander von jeder Abteilung abgezeichnet werden muss."
    },
    "answer": "B",
    "explanation": "Kurze, strukturierte Meetings sparen Zeit. Große Runden und lange Wartezeiten verzögern die Entscheidung.",
    "id": 923
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Eine Mitarbeiterin macht wiederholt denselben Fehler bei der Erfassung von Bestellungen. Welches Vorgehen ist zuerst sinnvoll?",
    "options": {
      "A": "Ein Gespräch unter vier Augen, in dem Fehler, Ursache und Unterstützung geklärt werden.",
      "B": "Ein öffentlicher Aushang mit dem Namen der Mitarbeiterin und der Fehlerquote im Team.",
      "C": "Ein Gehaltsabzug im nächsten Monat ohne vorherige Ankündigung oder Gespräch.",
      "D": "Eine fristlose Kündigung ohne vorherige Klärung oder Abmahnung der Mitarbeiterin."
    },
    "answer": "A",
    "explanation": "Vor arbeitsrechtlichen Schritten sollten Gespräch und gegebenenfalls Abmahnung stehen. Öffentliches Bloßstellen ist unzulässig und schadet dem Betriebsklima.",
    "id": 924
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Aussage über Motivation durch Anerkennung ist zutreffend?",
    "options": {
      "A": "Lob für konkretes Verhalten stärkt die Motivation stärker als ein pauschales 'Gut gemacht'.",
      "B": "Materielle Belohnung wirkt langfristig stärker als jede Form der Anerkennung.",
      "C": "Anerkennung sollte erst nach Abschluss des gesamten Projekts und dann gesammelt gegeben werden.",
      "D": "Anerkennung ist wirksam, wenn sie bei allen Mitarbeitern gleich und wortgleich erfolgt."
    },
    "answer": "A",
    "explanation": "Konkretes Lob zeigt, was gut war, und fördert Wiederholung. Es ist ein wichtiger Motivator nach Herzberg.",
    "id": 925
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Ein Unternehmen überlegt, Homeoffice einzuführen. Welcher Führungsaspekt gewinnt dadurch besonders an Bedeutung?",
    "options": {
      "A": "Mehr Kontrolle der Arbeitszeiten über Bildschirmüberwachung und Tastaturanschläge.",
      "B": "Detaillierte Tagesanweisungen für jede Aufgabe statt Zielvorgaben.",
      "C": "Führen über Ziele und Vertrauen sowie klare Kommunikationsregeln im Team.",
      "D": "Verlagerung der Entscheidungen auf die Mitarbeiter ohne Abstimmung im Team."
    },
    "answer": "C",
    "explanation": "Bei räumlicher Trennung zählen Zielvereinbarungen, regelmäßiger Austausch und Vertrauen. Anwesenheitskontrolle verliert an Aussagekraft.",
    "id": 926
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "In einem Interview fragt die Personalerin: 'Erzählen Sie von einer Situation, in der Sie mit einer verärgerten Kundin umgehen mussten.' Welche Fragetechnik wird verwendet?",
    "options": {
      "A": "Eine suggestive Frage, die dem Bewerber die erwünschte Antwort vorgibt.",
      "B": "Eine verhaltensbezogene Frage zu einer realen Situation aus der Vergangenheit.",
      "C": "Eine hypothetische Frage zu einer erfundenen Situation in der Zukunft des Bewerbers.",
      "D": "Eine geschlossene Frage, die eine Antwort mit Ja oder Nein verlangt."
    },
    "answer": "B",
    "explanation": "Verhaltensbezogene Fragen (situativ-biografisch) fragen nach konkreten Erfahrungen und sagen mehr über künftiges Verhalten aus.",
    "id": 927
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Was bezeichnet man als Halo-Effekt bei der Personalauswahl?",
    "options": {
      "A": "Ein einzelnes positives Merkmal überstrahlt die Beurteilung der übrigen Eigenschaften.",
      "B": "Ein Beurteilungsfehler, bei dem man Bewerber bevorzugt, die einem selbst ähnlich sind.",
      "C": "Eine Bewertung, die schlechte Eigenschaften eines Bewerbers betont und Stärken ausblendet.",
      "D": "Eine Verzerrung, bei der die zuletzt gesehene Person stärker bewertet wird als alle früheren."
    },
    "answer": "A",
    "explanation": "Beim Halo-Effekt prägt ein auffälliges Merkmal das Gesamturteil. Strukturierte Interviews und mehrere Beurteiler mindern solche Verzerrungen.",
    "id": 928
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Maßnahme fördert eine offene Fehlerkultur im Team?",
    "options": {
      "A": "Verantwortung bei der Geschäftsführung ansiedeln und Fehler dort besprechen.",
      "B": "Fehler nach außen verschweigen, damit das Image des Teams gewahrt bleibt.",
      "C": "Schuldige im Team öffentlich benennen und mit Sanktionen belegen.",
      "D": "Fehler als Lernchancen behandeln und Ursachen gemeinsam analysieren."
    },
    "answer": "D",
    "explanation": "Fehlerkultur erlaubt, Probleme früh anzusprechen. Schuldzuweisungen führen zum Verschweigen.",
    "id": 929
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Ein Chef gibt seinen Mitarbeitern fast vollständige Freiheit und greift selten ein. Welcher klassische Führungsstil liegt vor?",
    "options": {
      "A": "Autoritäre Führung.",
      "B": "Patriarchalische Führung mit enger Kontrolle.",
      "C": "Demokratische Führung mit Abstimmung.",
      "D": "Laissez-faire-Führung."
    },
    "answer": "D",
    "explanation": "Laissez-faire bedeutet weitgehendes Gewährenlassen ohne Steuerung. Autoritär und patriarchalisch sind eng kontrollierend, demokratisch beteiligt die Mitarbeiter an Entscheidungen.",
    "id": 930
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Funktion erfüllt ein Zielvereinbarungsgespräch am Jahresanfang?",
    "options": {
      "A": "Es legt die Arbeitszeiten der Mitarbeiter fest und regelt den Schichtplan des Folgejahres.",
      "B": "Es legt messbare Ziele und Unterstützung für den Zeitraum gemeinsam fest.",
      "C": "Es dient der Ermittlung der Gehaltserhöhung nach dem Tarifvertrag für alle Beschäftigten.",
      "D": "Es ersetzt den Arbeitsvertrag und regelt die Vergütung abschließend."
    },
    "answer": "B",
    "explanation": "Zielvereinbarungen schaffen Orientierung und Grundlage für spätere Beurteilung. Sie ersetzen weder den Vertrag noch den Schichtplan und sind keine Gehaltsrunde.",
    "id": 931
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Ein Team streitet, weil zwei Mitglieder unterschiedliche Prioritäten setzen. Die Führungskraft lässt beide ihre Sicht schildern und sucht nach gemeinsamen Interessen. Welche Rolle nimmt sie ein?",
    "options": {
      "A": "Die Rolle der Beraterin einer Partei.",
      "B": "Die Rolle der Vermittlerin im Konfliktgespräch.",
      "C": "Die Rolle der Richterin, die ein Urteil spricht.",
      "D": "Die Rolle der Protokollantin ohne eigenen Beitrag."
    },
    "answer": "B",
    "explanation": "Eine Vermittlung bleibt neutral, strukturiert das Gespräch und sucht gemeinsame Lösungen. Ein Urteil oder Parteinahme verschärfen den Konflikt.",
    "id": 932
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welche Aussage über Körpersprache in der Kommunikation ist zutreffend?",
    "options": {
      "A": "Körpersprache wirkt bei Gesprächen unter vier Augen, in Besprechungen mit mehreren Personen dagegen kaum.",
      "B": "Nonverbale Signale beeinflussen die Wirkung einer Botschaft und sollten zum gesprochenen Wort passen.",
      "C": "Körpersprache ist angeboren und bei allen Menschen und Kulturen gleich zu deuten.",
      "D": "Nonverbale Signale ergänzen die Sprache, werden aber vom Empfänger kaum bewusst wahrgenommen."
    },
    "answer": "B",
    "explanation": "Mimik, Gestik und Haltung wirken stark auf den Empfänger. Widersprüche zwischen verbal und nonverbal erzeugen Misstrauen.",
    "id": 933
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Ein Unternehmen führt eine Betriebsvereinbarung zur Arbeitszeit ein. Welche Eigenschaft hat sie?",
    "options": {
      "A": "Sie gilt für die Leitenden Angestellten des Betriebs, sofern sie wirksam abgeschlossen wurde.",
      "B": "Sie bedarf zur Wirksamkeit der schriftlichen Zustimmung jedes einzelnen Beschäftigten im Betrieb.",
      "C": "Sie gilt unmittelbar und zwingend für die Beschäftigten des Betriebs, sofern sie wirksam abgeschlossen wurde.",
      "D": "Sie ist eine unverbindliche Empfehlung des Arbeitgebers, die einzelne Beschäftigte ablehnen können."
    },
    "answer": "C",
    "explanation": "Nach § 77 BetrVG gelten Betriebsvereinbarungen unmittelbar und zwingend. Leitende Angestellte sind in der Regel ausgenommen.",
    "id": 934
  },
  {
    "domain": "kommunikation_fuehrung",
    "question": "Welcher Punkt gehört zu einem wirksamen Delegationsgespräch?",
    "options": {
      "A": "Die Ergebnisse werden erst nach einem Jahr abgefragt, Zwischenstände entfallen.",
      "B": "Ziel, Rahmen, Befugnisse und Zeitpunkt der Rückmeldung werden verständlich vereinbart.",
      "C": "Die Befugnisse bleiben bewusst unklar, damit sich die Mitarbeiter nicht zu sicher fühlen.",
      "D": "Die Aufgabe wird per E-Mail verteilt, Rückfragen sind zum Schutz der Bearbeitungszeit unerwünscht."
    },
    "answer": "B",
    "explanation": "Delegation braucht klare Absprachen zu Ziel, Spielraum und Kontrolle. Ohne Klarheit entstehen Fehler und Frust.",
    "id": 935
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Der E-Commerce-Leiter soll die Einführung eines neuen Shopsystems planen. Welche Aufgabe gehört in die Initiierungsphase des Projekts?",
    "options": {
      "A": "Abweichungen im Kostenplan laufend überwachen und gegensteuern",
      "B": "Abnahmeprotokoll unterzeichnen und die Erfahrungen des Teams auswerten",
      "C": "Arbeitspakete im Detail terminieren und Ressourcen den Aufgaben zuweisen",
      "D": "Projektauftrag erstellen sowie Ziele und Rahmenbedingungen klären"
    },
    "answer": "D",
    "explanation": "In der Initiierung werden Ziel, Auftrag, Rahmen und Verantwortliche geklärt. Detailplanung folgt in der Planungsphase, die Überwachung in der Durchführung und die Abnahme beim Abschluss.",
    "id": 936
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Ein Projekt soll in drei Monaten live gehen, das Budget ist knapp und der Funktionsumfang wird erweitert. Welches Modell beschreibt den Zielkonflikt?",
    "options": {
      "A": "Die Balanced Scorecard aus vier Perspektiven der Steuerung",
      "B": "Das Eisenhower-Prinzip aus Dringlichkeit und Wichtigkeit von Aufgaben",
      "C": "Das magische Dreieck aus Zeit, Kosten und Leistung",
      "D": "Die Portersche Fünf-Kräfte-Analyse des Branchenwettbewerbs"
    },
    "answer": "C",
    "explanation": "Ändert sich eine Größe, wirkt das auf die anderen: Mehr Leistung bei gleicher Zeit und gleichen Kosten ist kaum möglich. Die anderen Instrumente erklären Prioritäten, Strategie oder Wettbewerb.",
    "id": 937
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Welche Aussage zum Lastenheft und Pflichtenheft ist richtig?",
    "options": {
      "A": "Das Lastenheft schreibt der Auftragnehmer, das Pflichtenheft der Auftraggeber.",
      "B": "Das Pflichtenheft entsteht zuerst und enthält die Wünsche des Kunden, die später für die Abnahme dienen.",
      "C": "Das Lastenheft nennt die Kundenanforderungen, das Pflichtenheft deren Umsetzung durch den Auftragnehmer.",
      "D": "Das Lastenheft gilt für interne und das Pflichtenheft für externe Projekte im Unternehmen."
    },
    "answer": "C",
    "explanation": "Der Auftraggeber legt im Lastenheft fest, was er braucht. Der Auftragnehmer antwortet im Pflichtenheft damit, wie er es technisch und organisatorisch liefert.",
    "id": 938
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Ein Projektstrukturplan (PSP) wird für den Aufbau eines Webshops erstellt. Was ist sein Zweck?",
    "options": {
      "A": "Die Zuständigkeiten aller Mitarbeiter im Tagesgeschäft zu regeln",
      "B": "Die Gesamtaufgabe in Teilaufgaben und Arbeitspakete zu zerlegen",
      "C": "Das Risiko jedes Arbeitspakets in Euro zu beziffern",
      "D": "Den zeitlichen Ablauf der Aufgaben als Balken darzustellen"
    },
    "answer": "B",
    "explanation": "Der PSP gliedert das Projekt nach Aufgaben, nicht nach Zeit. Die Zeitdarstellung leistet der Balkenplan, die Rollenverteilung leistet beispielsweise die RACI-Matrix.",
    "id": 939
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Welche Eigenschaft hat ein Meilenstein im Projektplan?",
    "options": {
      "A": "Er beschreibt eine Aufgabe mit einer Dauer von mehreren Wochen.",
      "B": "Er beschreibt ein Arbeitspaket mit eigenem Budget.",
      "C": "Er benennt den kritischen Pfad des gesamten Projekts.",
      "D": "Er markiert einen definierten Zwischenstand ohne eigene Dauer."
    },
    "answer": "D",
    "explanation": "Ein Meilenstein ist ein Kontrollpunkt, etwa die Freigabe des Designs. Er hat keine Dauer, sondern einen Zeitpunkt, an dem Ergebnisse geprüft werden.",
    "id": 940
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Ein Entwickler schätzt die Dauer einer Schnittstelle optimistisch auf 6 Tage, wahrscheinlich auf 10 Tage und pessimistisch auf 20 Tage. Welche Dauer ergibt die Dreipunktschätzung (PERT)?",
    "options": {
      "A": "11,0 Tage",
      "B": "12,0 Tage",
      "C": "13,0 Tage",
      "D": "10,0 Tage"
    },
    "answer": "A",
    "explanation": "PERT gewichtet den wahrscheinlichsten Wert vierfach: (6 plus 40 plus 20) geteilt durch 6 gleich 11,0 Tage. Der einfache Mittelwert von 12,0 Tagen berücksichtigt diese Gewichtung nicht.",
    "id": 941
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Ein Vorgang hat den frühesten Anfangszeitpunkt (FAZ) am Tag 5 und den spätesten Anfangszeitpunkt (SAZ) am Tag 9. Wie groß ist der Gesamtpuffer?",
    "options": {
      "A": "5 Tage",
      "B": "9 Tage",
      "C": "14 Tage",
      "D": "4 Tage"
    },
    "answer": "D",
    "explanation": "Gesamtpuffer gleich SAZ minus FAZ: 9 minus 5 gleich 4 Tage. Um diese Zeit darf sich der Vorgang verschieben, ohne den Endtermin zu gefährden.",
    "id": 942
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Im Netzplan eines Relaunchs haben die Vorgänge A, B und D den Gesamtpuffer null, Vorgang C hat 3 Tage Puffer. Was folgt daraus?",
    "options": {
      "A": "A, B und D bilden den kritischen Pfad, Verzögerungen dort verschieben das Ende.",
      "B": "Der kritische Pfad besteht aus allen Vorgängen, die einen Puffer besitzen.",
      "C": "Vorgang C bildet den kritischen Pfad, weil er als einziger Puffer hat.",
      "D": "Ein Pfad ohne Puffer kann ohne Folgen für den Endtermin verlängert werden."
    },
    "answer": "A",
    "explanation": "Der kritische Pfad ist die längste Kette von Vorgängen ohne Puffer. Verzögerungen auf ihm gehen direkt in den Endtermin ein, während C bis zu 3 Tage Spielraum hat.",
    "id": 943
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Welche Rollen gehören zu Scrum?",
    "options": {
      "A": "Product Owner, Scrum Master und Entwicklungsteam",
      "B": "Projektleiter, Controller und Abteilungsleiter",
      "C": "Sponsor, Lenkungsausschuss und Qualitätsbeauftragter",
      "D": "Product Manager, Key Account Manager und Datenschutzbeauftragter"
    },
    "answer": "A",
    "explanation": "Scrum kennt drei Verantwortlichkeiten: Der Product Owner pflegt das Backlog, der Scrum Master moderiert den Prozess, das Team setzt um. Die anderen Begriffe gehören zum klassischen Projektmanagement.",
    "id": 944
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Ein Team trifft sich täglich 15 Minuten, um Stand, Hindernisse und nächste Schritte zu klären. Wie heißt dieses Ereignis in Scrum?",
    "options": {
      "A": "Daily Scrum",
      "B": "Sprint Review",
      "C": "Sprint Planning",
      "D": "Sprint Retrospective"
    },
    "answer": "A",
    "explanation": "Das Daily Scrum synchronisiert das Team täglich. Review zeigt Ergebnisse dem Kunden, Retrospektive verbessert die Zusammenarbeit, Planning bestimmt den Inhalt des Sprints.",
    "id": 945
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Am Ende eines Sprints reflektiert das Team intern, was gut lief und was besser werden soll. Welches Ereignis ist das?",
    "options": {
      "A": "Backlog Refinement Meeting",
      "B": "Sprint Retrospective",
      "C": "Sprint Review Meeting",
      "D": "Daily Scrum Meeting"
    },
    "answer": "B",
    "explanation": "Die Retrospektive betrachtet Zusammenarbeit und Vorgehen. Das Review präsentiert dagegen das Produktinkrement den Stakeholdern und holt Feedback zum Ergebnis ein.",
    "id": 946
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Ein Support-Team nutzt ein Kanban-Board mit WIP-Limit 3 in der Spalte In Bearbeitung. Was bedeutet das?",
    "options": {
      "A": "Nach drei Fehlern wird die Aufgabe geschlossen und archiviert.",
      "B": "Eine Aufgabe darf höchstens drei Tage in der Spalte In Bearbeitung bleiben.",
      "C": "Höchstens drei Aufgaben dürfen gleichzeitig bearbeitet werden.",
      "D": "Es dürfen drei Personen aus dem Team gleichzeitig am Board mitarbeiten."
    },
    "answer": "C",
    "explanation": "Das Work-in-Progress-Limit begrenzt parallele Aufgaben, damit Engpässe sichtbar werden und Aufgaben schneller fertig sind. Es sagt nichts über Dauer oder Teamgröße.",
    "id": 947
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Eine dringende, aber nicht wichtige Anfrage (zum Beispiel ein Standardanruf) wird nach dem Eisenhower-Prinzip eingeordnet. Wie sollte sie behandelt werden?",
    "options": {
      "A": "Delegieren, weil sie dringend, aber nicht wichtig ist",
      "B": "Terminieren und selbst planen, weil sie wichtig ist",
      "C": "Sofort selbst erledigen, weil sie dringend und eilig ist",
      "D": "Löschen, weil sie weder dringend noch wichtig ist"
    },
    "answer": "A",
    "explanation": "Dringend und nicht wichtig bedeutet, dass die Aufgabe schnell erledigt werden muss, aber nicht von der Führungskraft selbst. Wichtig und nicht dringend wird terminiert.",
    "id": 948
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Welche Aufgaben sollte eine Führungskraft nach dem Eisenhower-Prinzip selbst und mit Priorität terminieren?",
    "options": {
      "A": "Dringende und unwichtige Aufgaben wie Routineanfragen und Telefonate",
      "B": "Weder wichtige noch dringende Aufgaben wie Ablage und Archivierung",
      "C": "Wichtige, aber nicht dringende Aufgaben wie strategische Planung",
      "D": "Aufgaben, die andere Beteiligte ausdrücklich von ihr verlangen"
    },
    "answer": "C",
    "explanation": "Wichtige Aufgaben ohne Termindruck bringen langfristig den größten Nutzen und werden leicht verdrängt. Sie werden deshalb fest eingeplant.",
    "id": 949
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "In der ABC-Analyse der Aufgaben eines E-Commerce-Teams sollen A-Aufgaben besonders behandelt werden. Was kennzeichnet sie?",
    "options": {
      "A": "Sie machen wenig Menge aus, tragen aber einen großen Wertanteil.",
      "B": "Sie sind die zeitlich dringendsten Aufgaben der Woche.",
      "C": "Sie werden an Praktikanten und Berufseinsteiger delegiert.",
      "D": "Sie machen viel Menge und wenig Wert aus, daher sind sie nachrangig."
    },
    "answer": "A",
    "explanation": "Die ABC-Analyse folgt dem Paretoprinzip: Wenige Positionen bringen den Großteil des Ergebnisses. Auf sie konzentriert sich die Führungskraft.",
    "id": 950
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Welche Aussage beschreibt die Pareto-Regel (80/20) im Zeitmanagement?",
    "options": {
      "A": "Mit rund 20 Prozent des Aufwands entstehen oft etwa 80 Prozent der Ergebnisse.",
      "B": "Mit 80 Prozent der Arbeitszeit lassen sich 20 Prozent der Ergebnisse erzielen.",
      "C": "Etwa 20 Prozent aller Aufgaben sollten delegiert werden, der Rest bleibt.",
      "D": "Jede Aufgabe benötigt 80 Prozent der Zeit für Planung und 20 Prozent für Umsetzung."
    },
    "answer": "A",
    "explanation": "Die Regel ist ein Erfahrungswert und kein Naturgesetz. Sie hilft, Aufgaben mit dem größten Hebel zu erkennen und zuerst zu bearbeiten.",
    "id": 951
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Wie ist ein Ziel nach der SMART-Formel richtig formuliert?",
    "options": {
      "A": "Wir wollen die Abbrüche im Shop irgendwann deutlich verringern.",
      "B": "Der Checkout wird optimiert, damit alle zufrieden sind.",
      "C": "Die Abbruchquote soll bis zum 30. Juni von 72 auf 65 Prozent sinken.",
      "D": "Das Team soll sich im Jahr bestmöglich um den Checkout kümmern."
    },
    "answer": "C",
    "explanation": "SMART steht für spezifisch, messbar, attraktiv, realistisch und terminiert. Nur die Formulierung mit Kennzahl, Ausgangswert, Zielwert und Termin erfüllt das.",
    "id": 952
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Welche Frage gehört zur Stakeholder-Analyse in einem Shop-Relaunch?",
    "options": {
      "A": "Welche Zahlungsarten und Versandoptionen soll der neue Shop anbieten?",
      "B": "Wie lange dauert die Implementierung der einzelnen Arbeitspakete?",
      "C": "Welche Kennzahlen sollen im Dashboard nach dem Start angezeigt werden?",
      "D": "Wer hat welches Interesse und welchen Einfluss auf das Projekt?"
    },
    "answer": "D",
    "explanation": "Die Stakeholder-Analyse erfasst Beteiligte, Erwartungen, Einfluss und Haltung, damit Kommunikation und Konflikte gesteuert werden können. Die anderen Fragen betreffen Anforderungen, Terminplanung oder Dashboard-Gestaltung.",
    "id": 953
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Ein Risiko hat eine Eintrittswahrscheinlichkeit von 20 Prozent und eine mögliche Schadenshöhe von 50.000 Euro. Wie hoch ist der Erwartungswert des Risikos?",
    "options": {
      "A": "2.500 Euro",
      "B": "70.000 Euro",
      "C": "10.000 Euro",
      "D": "50.000 Euro"
    },
    "answer": "C",
    "explanation": "Erwartungswert gleich Wahrscheinlichkeit mal Schaden: 0,20 mal 50.000 gleich 10.000 Euro. Diese Größe dient dazu, Risiken zu priorisieren und Reserven zu planen.",
    "id": 954
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Welche Maßnahme ist eine Risikovermeidung im Projekt?",
    "options": {
      "A": "Für eventuelle Verzögerungen einen Zeitpuffer und eine Reserve im Budget einplanen",
      "B": "Auf eine unerprobte Schnittstelle verzichten und ein Standardmodul nutzen",
      "C": "Das Risiko bewusst akzeptieren und beobachten",
      "D": "Das Risiko durch eine Versicherung auf einen Dritten übertragen lassen"
    },
    "answer": "B",
    "explanation": "Vermeiden bedeutet, die Ursache auszuschalten. Übertragen, Mindern und Akzeptieren sind andere Strategien im Umgang mit Risiken.",
    "id": 955
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Mitten im Projekt will der Fachbereich eine zusätzliche Zahlungsart einbauen. Wie sollte das Team vorgehen?",
    "options": {
      "A": "Den Wunsch ablehnen, weil Änderungen im laufenden Projekt nicht zulässig sind",
      "B": "Einen Change Request stellen, Auswirkungen bewerten und die Freigabe einholen",
      "C": "Die Funktion sofort einbauen, da Wünsche des Fachbereichs Vorrang haben",
      "D": "Die Anforderung ohne Prüfung der Folgen in das Lastenheft schreiben"
    },
    "answer": "B",
    "explanation": "Änderungen wirken auf Termine, Kosten und Qualität. Ein geregeltes Änderungsverfahren sorgt dafür, dass die Entscheidung bewusst und dokumentiert fällt.",
    "id": 956
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Zu Beginn eines Projekts trifft sich das gesamte Team mit dem Auftraggeber, um Ziele, Rollen und Spielregeln zu klären. Wie heißt dieses Treffen?",
    "options": {
      "A": "Abnahmetermin",
      "B": "Review-Meeting",
      "C": "Kick-off-Meeting",
      "D": "Lessons-Learned-Workshop"
    },
    "answer": "C",
    "explanation": "Das Kick-off schafft ein gemeinsames Verständnis und startet das Projekt offiziell. Lessons Learned und Abnahme finden am Ende des Projekts statt.",
    "id": 957
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Was ist das Ziel eines Lessons-Learned-Workshops am Projektende?",
    "options": {
      "A": "Die Projektergebnisse offiziell vom Auftraggeber abnehmen zu lassen",
      "B": "Schuldige für Verzögerungen festzustellen und nachträglich zu bestrafen",
      "C": "Erfahrungen und Verbesserungen für künftige Projekte festzuhalten",
      "D": "Die Projektdokumentation zu archivieren und das Team aufzulösen"
    },
    "answer": "C",
    "explanation": "Lessons Learned dient dem organisationalen Lernen. Die Ergebnisse fließen in Vorlagen und Planungen ein, ohne Personen zu beschuldigen.",
    "id": 958
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "In einer RACI-Matrix steht bei einem Arbeitspaket ein A. Was bedeutet das?",
    "options": {
      "A": "Assistant: Die Person unterstützt die Ausführung und arbeitet dem Responsible zu.",
      "B": "Authorized: Die Person genehmigt das Budget und gibt die Ergebnisse frei.",
      "C": "Accountable: Die Person trägt die Gesamtverantwortung und entscheidet.",
      "D": "Auditor: Die Person prüft das Arbeitspaket als externer Revisor."
    },
    "answer": "C",
    "explanation": "R steht für Responsible (führt aus), A für Accountable (verantwortet), C für Consulted (wird gefragt) und I für Informed (wird informiert).",
    "id": 959
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Ein neu gebildetes Team streitet zu Beginn über Zuständigkeiten und Arbeitsweisen. In welcher Phase nach Tuckman befindet es sich?",
    "options": {
      "A": "In der Performing-Phase",
      "B": "In der Storming-Phase",
      "C": "In der Forming-Phase",
      "D": "In der Norming-Phase"
    },
    "answer": "B",
    "explanation": "Auf das Kennenlernen (Forming) folgt der Konflikt um Rollen und Regeln (Storming). Danach einigt sich das Team auf Normen (Norming) und arbeitet schließlich leistungsfähig (Performing).",
    "id": 960
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Das Team legt Spielregeln fest, die Zusammenarbeit wird harmonisch und die Rollen sind akzeptiert. Welche Phase nach Tuckman liegt vor?",
    "options": {
      "A": "Adjourning",
      "B": "Storming",
      "C": "Forming",
      "D": "Norming"
    },
    "answer": "D",
    "explanation": "In der Norming-Phase entstehen gemeinsame Normen und ein Zusammengehörigkeitsgefühl. Forming ist die Orientierung, Storming der Konflikt, Adjourning die Auflösung.",
    "id": 961
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Ein Projekt hat geplante Kosten für die erbrachte Leistung (Earned Value) von 80.000 Euro und tatsächliche Kosten (Actual Cost) von 100.000 Euro. Wie hoch ist der Kostenleistungsindex CPI?",
    "options": {
      "A": "0,8, das Projekt liegt unter dem Budget",
      "B": "0,8, das Projekt liegt über dem Budget",
      "C": "1,25, das Projekt liegt unter dem Budget",
      "D": "1,0, das Projekt liegt exakt im Plan"
    },
    "answer": "B",
    "explanation": "CPI gleich Earned Value geteilt durch Actual Cost: 80.000 geteilt durch 100.000 gleich 0,8. Werte unter 1 bedeuten, dass für die erbrachte Leistung mehr Geld ausgegeben wurde als geplant.",
    "id": 962
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Ein Team schätzt User Stories mit Story Points und nutzt dazu Karten mit Zahlen, die alle gleichzeitig aufdecken. Wie heißt die Methode?",
    "options": {
      "A": "Burn-down-Chart",
      "B": "Planning Poker",
      "C": "Brainstorming",
      "D": "Delphi-Methode für Budgets"
    },
    "answer": "B",
    "explanation": "Beim Planning Poker schätzen alle unabhängig und decken gleichzeitig auf, damit sich niemand beeinflussen lässt. Abweichende Werte werden anschließend diskutiert.",
    "id": 963
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Ein Burn-down-Chart zeigt in einem Sprint eine Linie, die fast waagerecht verläuft. Was bedeutet das?",
    "options": {
      "A": "Die Arbeit des Teams ist im Sprint bereits abgeschlossen worden und das Ziel erreicht.",
      "B": "Die Kosten des Projekts sinken im Verlauf des Sprints stetig.",
      "C": "Das Team liefert deutlich schneller als im Sprint geplant.",
      "D": "Es werden kaum Aufgaben abgeschlossen, das Sprintziel ist gefährdet."
    },
    "answer": "D",
    "explanation": "Ein Burn-down-Chart stellt die verbleibende Arbeit dar. Eine flache Linie bedeutet, dass der Rest nicht kleiner wird, das Team also nicht ausreichend vorankommt.",
    "id": 964
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Ein Pomodoro-Zyklus besteht üblicherweise aus welchem Ablauf?",
    "options": {
      "A": "10 Minuten konzentriertes Arbeiten, danach 25 Minuten Pause",
      "B": "Die geplante Arbeit ist gleichmäßig verteilt, das Team liegt genau im Plan.",
      "C": "60 Minuten konzentriertes Arbeiten ohne Unterbrechung am Stück",
      "D": "25 Minuten konzentriertes Arbeiten, danach 5 Minuten Pause"
    },
    "answer": "D",
    "explanation": "Die Pomodoro-Technik teilt Arbeit in kurze Intervalle mit Pausen. Nach vier Zyklen folgt eine längere Pause, damit die Konzentration erhalten bleibt.",
    "id": 965
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Welche Aussage zur Delegation ist richtig?",
    "options": {
      "A": "Aufgabe, Befugnis und Verantwortung werden klar übertragen, die Gesamtverantwortung bleibt bei der Führungskraft.",
      "B": "Nach einer Delegation ist die Führungskraft nicht mehr für das Gesamtergebnis der Abteilung verantwortlich.",
      "C": "Die Führungskraft überträgt Aufgabe und Befugnis, kontrolliert aber jeden Zwischenschritt vorab persönlich.",
      "D": "Delegiert werden Aufgaben, die die Führungskraft selbst nicht beherrscht, eine Rückmeldung entfällt."
    },
    "answer": "A",
    "explanation": "Gute Delegation verbindet Aufgabe, Kompetenz und Verantwortung. Die Führungskraft bleibt für das Gesamtergebnis zuständig und kontrolliert über vereinbarte Meilensteine.",
    "id": 966
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Ein Kunde will den Shop in sechs Wochen starten, das Team schätzt zehn Wochen. Welche Reaktion entspricht gutem Zeit- und Projektmanagement?",
    "options": {
      "A": "Das Team ohne Einarbeitung verdoppeln, um zu beschleunigen",
      "B": "Den Funktionsumfang stillschweigend kürzen, damit der Termin hält",
      "C": "Den Termin zusagen und zusätzliche Überstunden einplanen",
      "D": "Aufwand begründen, Optionen vorschlagen und gemeinsam entscheiden"
    },
    "answer": "D",
    "explanation": "Offene Kommunikation und Optionen respektieren das magische Dreieck. Unrealistische Zusagen oder stillschweigende Kürzungen führen später zu Qualitätsmängeln und Streit.",
    "id": 967
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Welcher Planungsschritt folgt in der Regel auf den Projektstrukturplan?",
    "options": {
      "A": "Ablauf- und Terminplanung, zum Beispiel mit Netzplan oder Gantt-Diagramm",
      "B": "Abnahme der Projektergebnisse durch den Auftraggeber im Abschluss",
      "C": "Auflösung des Projektteams nach dem Abschlussbericht",
      "D": "Erstellung der Schlussrechnung gegenüber dem Lieferanten des Shopsystems"
    },
    "answer": "A",
    "explanation": "Erst werden die Aufgaben zerlegt, dann werden Reihenfolge, Dauer und Termine festgelegt. Abnahme, Rechnung und Teamauflösung gehören an das Projektende.",
    "id": 968
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Wann gilt ein Projekt in der Abschlussphase als formell beendet?",
    "options": {
      "A": "Sobald der erste Kunde im neuen Shop eine Bestellung abgeschlossen hat",
      "B": "Nach Abnahme der Ergebnisse und mit vorliegendem Abschlussbericht",
      "C": "Wenn das Projektteam im Abschlussgespräch keine Fragen mehr stellt",
      "D": "Sobald das gesamte Budget des Projekts aufgebraucht worden ist"
    },
    "answer": "B",
    "explanation": "Ein Projekt endet mit Abnahme, Dokumentation, Abschlussbericht und der Auflösung der Projektorganisation. Budget oder erste Bestellungen sind keine Abschlusskriterien.",
    "id": 969
  },
  {
    "domain": "projekt_zeitmanagement",
    "question": "Welches Instrument stellt Vorgänge als waagerechte Balken auf einer Zeitachse dar?",
    "options": {
      "A": "Pareto-Diagramm",
      "B": "Gantt-Diagramm",
      "C": "Portfolio-Matrix",
      "D": "Fischgrätdiagramm"
    },
    "answer": "B",
    "explanation": "Das Gantt-Diagramm zeigt Beginn, Dauer und Überschneidung von Vorgängen. Das Fischgrät zeigt Ursachen, die Portfolio-Matrix Positionen im Markt und Pareto die Häufigkeit von Ursachen.",
    "id": 970
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Welches Gesetz regelt in Deutschland die Rechte und Pflichten von Ausbildenden und Auszubildenden in der dualen Berufsausbildung?",
    "options": {
      "A": "Das Berufsbildungsgesetz (BBiG)",
      "B": "Das Bundesdatenschutzgesetz (BDSG)",
      "C": "Das Mutterschutzgesetz (MuSchG)",
      "D": "Das Arbeitszeitgesetz (ArbZG)"
    },
    "answer": "A",
    "explanation": "Das Berufsbildungsgesetz ist die Grundlage der Berufsausbildung. Die anderen Gesetze behandeln Arbeitszeit, Datenschutz und Mutterschutz.",
    "id": 971
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Ein Online-Handelsunternehmen stellt eine Auszubildende zur Kauffrau im E-Commerce ein. Was muss der Ausbildende spätestens vor Beginn der Ausbildung nach dem BBiG tun?",
    "options": {
      "A": "Die Vertragsinhalte mündlich besprechen und intern im Betrieb vermerken, ohne Aushändigung.",
      "B": "Den Vertrag spätestens bei Ablauf der Probezeit schriftlich ausfertigen und aushändigen",
      "C": "Die Vertragsinhalte der Kammer melden, der Auszubildenden aber erst nach der Probezeit zeigen",
      "D": "Die wesentlichen Vertragsinhalte schriftlich niederlegen und aushändigen"
    },
    "answer": "D",
    "explanation": "Die Niederschrift über den Ausbildungsvertrag ist unverzüglich nach Vertragsschluss, spätestens vor Ausbildungsbeginn, auszuhändigen. Mündliche Absprachen genügen nicht.",
    "id": 972
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Wie lange darf die Probezeit in einem Berufsausbildungsverhältnis nach dem BBiG dauern?",
    "options": {
      "A": "Mindestens drei Monate und höchstens sechs Monate",
      "B": "Genau sechs Monate",
      "C": "Mindestens einen Monat und höchstens vier Monate",
      "D": "Höchstens zwei Wochen"
    },
    "answer": "C",
    "explanation": "Das BBiG schreibt eine Probezeit zwischen einem und vier Monaten vor. Während der Probezeit kann beiderseits ohne Frist gekündigt werden.",
    "id": 973
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Ein Auszubildender in der Probezeit möchte den Ausbildungsvertrag beenden. Was gilt?",
    "options": {
      "A": "Der Betrieb darf in der Probezeit kündigen, die Auszubildende nicht.",
      "B": "Beide Seiten können ohne Frist und ohne Angabe von Gründen kündigen.",
      "C": "Es gilt eine Kündigungsfrist von vier Wochen zum Monatsende.",
      "D": "Die Kündigung ist erst nach Zustimmung der Kammer wirksam."
    },
    "answer": "B",
    "explanation": "In der Probezeit ist eine Kündigung ohne Frist und Begründung möglich, aber schriftlich. Eine Bestätigung durch die Berufsschule ist nicht vorgesehen.",
    "id": 974
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Nach der Probezeit möchte ein Auszubildender die Ausbildung aufgeben, um einen anderen Beruf zu erlernen. Welche Kündigungsfrist gilt?",
    "options": {
      "A": "Vier Wochen",
      "B": "Drei Monate zum Quartalsende",
      "C": "Keine Frist",
      "D": "Zwei Wochen"
    },
    "answer": "A",
    "explanation": "Nach der Probezeit kann der Auszubildende mit vier Wochen Frist kündigen, wenn er die Ausbildung aufgeben oder in einem anderen Beruf fortsetzen will. Der Betrieb braucht dagegen einen wichtigen Grund.",
    "id": 975
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Ein Auszubildender besteht die Abschlussprüfung am 10. Juni, der Ausbildungsvertrag läuft bis 31. August. Wann endet das Ausbildungsverhältnis?",
    "options": {
      "A": "Sechs Wochen nach dem Tag der bestandenen Abschlussprüfung, also am 22. Juli",
      "B": "Mit Bekanntgabe des Prüfungsergebnisses, also schon mit Bestehen der Prüfung",
      "C": "Erst am 31. August, dem vereinbarten Vertragsende der Ausbildung",
      "D": "Am Tag der Zeugnisausstellung durch die zuständige Berufsschule im Folgemonat"
    },
    "answer": "B",
    "explanation": "Besteht der Auszubildende vor Ablauf der Ausbildungszeit die Abschlussprüfung, endet das Verhältnis mit Bekanntgabe des Ergebnisses durch den Prüfungsausschuss.",
    "id": 976
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Ein Auszubildender fällt durch die Abschlussprüfung. Was kann er verlangen?",
    "options": {
      "A": "Eine Verlängerung um das gesamte letzte Ausbildungsjahr",
      "B": "Keine Verlängerung, weil der Vertrag zum vereinbarten Datum endet, auch bei Nichtbestehen",
      "C": "Die Übernahme in ein unbefristetes Arbeitsverhältnis zum Tarifgehalt",
      "D": "Die Verlängerung bis zur nächsten Wiederholungsprüfung, höchstens um ein Jahr"
    },
    "answer": "D",
    "explanation": "Auf Verlangen verlängert sich das Verhältnis bis zur nächsten möglichen Wiederholungsprüfung, höchstens um ein Jahr.",
    "id": 977
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Eine Auszubildende wird nach Ende der Ausbildung ohne weitere Vereinbarung im Betrieb weiterbeschäftigt. Was gilt?",
    "options": {
      "A": "Es entsteht ein befristetes Arbeitsverhältnis für ein Jahr.",
      "B": "Das Ausbildungsverhältnis verlängert sich stillschweigend.",
      "C": "Es entsteht ein unbefristetes Arbeitsverhältnis.",
      "D": "Es entsteht kein Arbeitsverhältnis, solange kein neuer Vertrag unterschrieben ist."
    },
    "answer": "C",
    "explanation": "Wird nach Ende der Ausbildung ohne ausdrückliche Vereinbarung weitergearbeitet, gilt nach dem BBiG ein unbefristetes Arbeitsverhältnis als begründet.",
    "id": 978
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Wer führt in der dualen Ausbildung die Abschlussprüfung durch und nimmt sie ab?",
    "options": {
      "A": "Der Ausbildungsbetrieb durch seine Personalabteilung und den Ausbilder",
      "B": "Die Berufsschule mit ihrer Schulleitung ohne Beteiligung der Wirtschaft",
      "C": "Das Arbeitsamt in Zusammenarbeit mit dem Ausbildungsbetrieb vor Ort",
      "D": "Die zuständige Stelle, etwa die IHK, über einen Prüfungsausschuss"
    },
    "answer": "D",
    "explanation": "Für kaufmännische Berufe prüft die IHK mit paritätisch besetzten Prüfungsausschüssen aus Arbeitgebern, Arbeitnehmern und Lehrkräften.",
    "id": 979
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Welche Voraussetzung müssen Ausbilder nach BBiG grundsätzlich erfüllen?",
    "options": {
      "A": "Eine bestandene Meisterprüfung im Ausbildungsberuf und fünf Jahre Berufserfahrung",
      "B": "Persönliche und fachliche Eignung, auch berufs- und arbeitspädagogische Kenntnisse",
      "C": "Ein abgeschlossenes Hochschulstudium und eine Zulassung durch das Gewerbeaufsichtsamt",
      "D": "Eine dreijährige Betriebszugehörigkeit und die Zustimmung des Betriebsrats"
    },
    "answer": "B",
    "explanation": "Fachliche Eignung umfasst fachliche und berufs- und arbeitspädagogische Kenntnisse, nachgewiesen meist durch die AEVO-Prüfung. Studium, Betriebsdauer und Alter sind keine Pflicht.",
    "id": 980
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Welche vier Handlungsfelder gliedern die Ausbilder-Eignungsverordnung (AEVO)?",
    "options": {
      "A": "Voraussetzungen prüfen und planen, vorbereiten, durchführen, abschließen",
      "B": "Ausbildungsplanung, Personalauswahl, Entgeltabrechnung und Arbeitsrecht",
      "C": "Bedarf ermitteln, Verträge gestalten, Prüfungen abnehmen und Zeugnisse ausstellen",
      "D": "Planen, durchführen, kontrollieren und Prüfungsgebühren abrechnen"
    },
    "answer": "A",
    "explanation": "Die AEVO ordnet die Ausbildereignung in vier Handlungsfelder: Voraussetzungen prüfen und planen, vorbereiten und mitwirken, durchführen, abschließen.",
    "id": 981
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Was ist ein Ausbildungsrahmenplan?",
    "options": {
      "A": "Er enthält die Lehrpläne der Berufsschule mit Stundentafel und Fächern.",
      "B": "Er beschreibt die betriebsindividuelle zeitliche und sachliche Gliederung der Ausbildung.",
      "C": "Er legt bundeseinheitlich fest, welche Kenntnisse im Ausbildungsberuf vermittelt werden.",
      "D": "Er legt Prüfungsdauer und Bewertungsmaßstäbe der Abschlussprüfung bei der Kammer fest."
    },
    "answer": "C",
    "explanation": "Der Rahmenplan ist Teil der Ausbildungsordnung und Grundlage für den betrieblichen Ausbildungsplan.",
    "id": 982
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Welche tägliche Höchstarbeitszeit gilt nach dem Jugendarbeitsschutzgesetz grundsätzlich für Jugendliche?",
    "options": {
      "A": "10 Stunden täglich und 50 Stunden wöchentlich",
      "B": "8 Stunden täglich und 40 Stunden wöchentlich",
      "C": "9 Stunden täglich und 45 Stunden wöchentlich",
      "D": "6 Stunden täglich und 30 Stunden wöchentlich"
    },
    "answer": "B",
    "explanation": "Jugendliche dürfen grundsätzlich nicht mehr als 8 Stunden täglich und 40 Stunden wöchentlich beschäftigt werden, in der Regel an fünf Tagen.",
    "id": 983
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Wie lange muss die Ruhepause für Jugendliche bei einer Arbeitszeit von mehr als sechs Stunden mindestens betragen?",
    "options": {
      "A": "30 Minuten",
      "B": "45 Minuten",
      "C": "60 Minuten",
      "D": "15 Minuten"
    },
    "answer": "C",
    "explanation": "Jugendliche haben bei mehr als 4,5 bis 6 Stunden Anspruch auf 30 Minuten, bei mehr als 6 Stunden auf 60 Minuten Pause.",
    "id": 984
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Wie viele Werktage Mindesturlaub stehen einem 16-jährigen Auszubildenden zu, der zu Beginn des Kalenderjahres 16 Jahre alt ist?",
    "options": {
      "A": "30 Werktage",
      "B": "24 Werktage",
      "C": "25 Werktage",
      "D": "27 Werktage"
    },
    "answer": "D",
    "explanation": "Nach dem Jugendarbeitsschutzgesetz gelten 30 Werktage unter 16, 27 Werktage unter 17 und 25 Werktage unter 18 Jahren, jeweils zu Beginn des Kalenderjahres.",
    "id": 985
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Eine Fachkraft arbeitet 9,5 Stunden am Tag. Welche Pausenzeit sieht das Arbeitszeitgesetz für Erwachsene bei mehr als neun Stunden mindestens vor?",
    "options": {
      "A": "45 Minuten",
      "B": "15 Minuten",
      "C": "30 Minuten",
      "D": "60 Minuten"
    },
    "answer": "A",
    "explanation": "Das Arbeitszeitgesetz verlangt 30 Minuten bei mehr als sechs Stunden und 45 Minuten bei mehr als neun Stunden Arbeitszeit.",
    "id": 986
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Wie lang muss die Ruhezeit zwischen zwei Arbeitstagen nach dem Arbeitszeitgesetz mindestens sein?",
    "options": {
      "A": "9 Stunden",
      "B": "8 Stunden",
      "C": "10 Stunden",
      "D": "11 Stunden"
    },
    "answer": "D",
    "explanation": "Nach Beendigung der täglichen Arbeitszeit besteht eine ununterbrochene Ruhezeit von mindestens elf Stunden, mit wenigen Ausnahmen für bestimmte Branchen.",
    "id": 987
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Welches Dokument muss der Arbeitgeber nach dem Arbeitsschutzgesetz erstellen, um Gefahren am Arbeitsplatz systematisch zu erfassen?",
    "options": {
      "A": "Einen Brandschutzplan",
      "B": "Eine Gefährdungsbeurteilung",
      "C": "Ein Unterweisungsprotokoll",
      "D": "Ein Verbandbuch für Erste Hilfe"
    },
    "answer": "B",
    "explanation": "Nach Arbeitsschutzgesetz ist die Beurteilung der Gefährdungen, einschließlich psychischer Belastung, Grundlage aller Schutzmaßnahmen.",
    "id": 988
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Welche Rangfolge von Schutzmaßnahmen beschreibt das STOP-Prinzip?",
    "options": {
      "A": "Schutzkleidung, technische und organisatorische Maßnahmen und zuletzt Substitution",
      "B": "Technische Maßnahmen zuerst, dann Substitution, Organisation und Schulung",
      "C": "Substitution, technische, organisatorische, persönliche Maßnahmen",
      "D": "Substitution, Schulung, Organisation und Technik in beliebiger Rangfolge"
    },
    "answer": "C",
    "explanation": "Zuerst wird die Gefahr durch Ersatz vermieden, dann technisch, organisatorisch und zuletzt persönlich abgesichert, etwa durch Schutzausrüstung.",
    "id": 989
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "In einem Versandlager steht der Einsatz von Handschuhen gegen Schnittverletzungen zur Wahl. Zu welcher Maßnahmenstufe gehört dies?",
    "options": {
      "A": "Persönliche Schutzmaßnahme",
      "B": "Organisatorische Schutzmaßnahme",
      "C": "Substitution des Gefahrstoffs",
      "D": "Technische Schutzmaßnahme"
    },
    "answer": "A",
    "explanation": "Handschuhe sind persönliche Schutzausrüstung und stehen in der Rangfolge am Ende, wenn andere Maßnahmen nicht ausreichen.",
    "id": 990
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Wie oft müssen Beschäftigte nach dem Arbeitsschutzgesetz und der DGUV Vorschrift 1 mindestens unterwiesen werden?",
    "options": {
      "A": "Nach einem schweren Arbeitsunfall im Betrieb sowie bei Bedarf",
      "B": "Einmal zum Zeitpunkt der Einstellung und danach nach Ermessen",
      "C": "Alle zwei Jahre in Form einer Betriebsversammlung",
      "D": "Vor Tätigkeitsbeginn und danach mindestens einmal jährlich"
    },
    "answer": "D",
    "explanation": "Die Unterweisung erfolgt vor der Tätigkeit sowie in angemessenen Abständen, nach den Unfallverhütungsvorschriften mindestens jährlich, und ist zu dokumentieren.",
    "id": 991
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Ab wie vielen Beschäftigten ist ein Betrieb grundsätzlich verpflichtet, Sicherheitsbeauftragte zu bestellen?",
    "options": {
      "A": "Ab mehr als 250 Beschäftigten",
      "B": "Ab mehr als 5 Beschäftigten",
      "C": "Ab mehr als 20 Beschäftigten",
      "D": "Ab mehr als 100 Beschäftigten"
    },
    "answer": "C",
    "explanation": "Nach dem Sozialgesetzbuch VII sind in Unternehmen mit regelmäßig mehr als 20 Beschäftigten Sicherheitsbeauftragte zu bestellen, wobei sich die Zahl nach Art und Gefährdung richtet.",
    "id": 992
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "In einem Bürobetrieb arbeiten 80 Beschäftigte. Wie viele Ersthelfer sind mindestens bereitzustellen, wenn für Verwaltungs- und Handelsbetriebe 5 Prozent der anwesenden Versicherten verlangt werden?",
    "options": {
      "A": "16 Ersthelfer",
      "B": "4 Ersthelfer",
      "C": "2 Ersthelfer",
      "D": "8 Ersthelfer"
    },
    "answer": "B",
    "explanation": "5 Prozent von 80 Personen ergibt 4 Ersthelfer. In sonstigen Betrieben gelten 10 Prozent, also 8.",
    "id": 993
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Ein Beschäftigter ist nach einem Arbeitsunfall mehr als drei Tage arbeitsunfähig. Welche Pflicht hat das Unternehmen?",
    "options": {
      "A": "Eine Unfallanzeige an den Unfallversicherungsträger binnen drei Tagen nach Kenntnis erstatten",
      "B": "Den Unfall im Verbandbuch vermerken und sonst keine Meldung an Dritte vornehmen",
      "C": "Eine Meldung an die Gewerbeaufsicht innerhalb von sechs Wochen nach dem Unfall erstatten",
      "D": "Den Unfall im nächsten Jahresbericht an die Geschäftsführung und den Betriebsrat nennen"
    },
    "answer": "A",
    "explanation": "Bei mehr als drei Tagen Arbeitsunfähigkeit besteht Anzeigepflicht an die Berufsgenossenschaft bzw. Unfallkasse innerhalb von drei Tagen. Das Verbandbuch ergänzt die Dokumentation.",
    "id": 994
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Wer trägt in Deutschland die gesetzliche Unfallversicherung für Beschäftigte eines Handelsunternehmens?",
    "options": {
      "A": "Das Gesundheitsamt des Landkreises und das Landesamt für Arbeitsschutz",
      "B": "Die gesetzliche Krankenkasse der jeweiligen Beschäftigten im Betrieb des Händlers",
      "C": "Die Deutsche Rentenversicherung als Träger der Unfallversicherung",
      "D": "Die Berufsgenossenschaft bzw. der zuständige Unfallversicherungsträger"
    },
    "answer": "D",
    "explanation": "Die gesetzliche Unfallversicherung ist ein eigener Zweig der Sozialversicherung (SGB VII), getragen von Berufsgenossenschaften und Unfallkassen.",
    "id": 995
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Welche Mindestlufttemperatur gilt nach den Arbeitsstättenregeln in Büroräumen?",
    "options": {
      "A": "16 Grad Celsius",
      "B": "20 Grad Celsius",
      "C": "24 Grad Celsius",
      "D": "12 Grad Celsius"
    },
    "answer": "B",
    "explanation": "Für überwiegend sitzende Tätigkeiten wie Büroarbeit gelten mindestens 20 Grad Celsius. Für leichte Arbeit im Stehen oder Gehen sind es 19, für schwere Arbeit 12 Grad.",
    "id": 996
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Beschäftigte klagen über Nackenschmerzen am Bildschirmarbeitsplatz. Welche Maßnahme ist nach dem Arbeitsschutz zuerst sinnvoll?",
    "options": {
      "A": "Die Ergonomie prüfen, etwa Sitzhöhe, Monitorposition und Beleuchtung, und anpassen",
      "B": "Eine Bildschirmbrille für alle Beschäftigten bestellen, ohne vorher die Arbeitsplätze zu prüfen",
      "C": "Die Arbeitszeit am Bildschirm sofort um die Hälfte kürzen und die Stellen neu besetzen",
      "D": "Einen Ergonomie-Vortrag im nächsten Jahr planen und die Arbeitsplätze unverändert lassen"
    },
    "answer": "A",
    "explanation": "Ergonomische Mängel gehören zu den häufigsten Ursachen. Gestaltung des Arbeitsplatzes hat Vorrang vor individuellen Maßnahmen.",
    "id": 997
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Ab wann muss ein Arbeitgeber nach dem Sozialgesetzbuch IX ein Betriebliches Eingliederungsmanagement (BEM) anbieten?",
    "options": {
      "A": "Wenn der Betriebsrat dies im Betrieb ausdrücklich fordert und verlangt",
      "B": "Bereits nach drei Krankheitstagen innerhalb des Kalenderjahres bei Beschäftigten",
      "C": "Wenn die Arbeitsunfähigkeit innerhalb eines Jahres mehr als sechs Wochen beträgt",
      "D": "Erst nach einem Jahr durchgängiger Arbeitsunfähigkeit der Beschäftigten"
    },
    "answer": "C",
    "explanation": "Bei mehr als sechs Wochen Arbeitsunfähigkeit innerhalb von zwölf Monaten ist ein BEM anzubieten, die Teilnahme ist für Beschäftigte freiwillig.",
    "id": 998
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Welches Modell beschreibt vier Ebenen der Bewertung von Weiterbildung: Reaktion, Lernen, Verhalten, Ergebnisse?",
    "options": {
      "A": "Das Kirkpatrick-Modell",
      "B": "Das Tuckman-Modell der Teamentwicklung",
      "C": "Das Porter-Modell",
      "D": "Das Maslow-Modell"
    },
    "answer": "A",
    "explanation": "Kirkpatrick unterscheidet Reaktion, Lernerfolg, Verhaltenstransfer und Unternehmensergebnis. Maslow, Porter und Tuckman behandeln Motivation, Wettbewerb und Teamphasen.",
    "id": 999
  },
  {
    "domain": "ausbildung_arbeitsschutz",
    "question": "Eine Mitarbeiterin im Kundenservice übernimmt für drei Monate Aufgaben der Lagerlogistik, um den Gesamtprozess kennenzulernen. Wie heißt diese Methode der Personalentwicklung?",
    "options": {
      "A": "Job Enlargement durch reine Aufgabenvermehrung",
      "B": "Outplacement",
      "C": "Mentoring durch eine erfahrene Führungskraft",
      "D": "Job Rotation"
    },
    "answer": "D",
    "explanation": "Beim Arbeitsplatzwechsel auf Zeit lernen Beschäftigte andere Bereiche kennen. Es ist eine Form der Weiterbildung am Arbeitsplatz (on the job).",
    "id": 1000
  }
];
