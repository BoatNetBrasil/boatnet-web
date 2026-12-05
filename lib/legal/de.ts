import type { LegalBundle, LegalDoc } from './types'
import { COMPANY_ADDRESS, COMPANY_CNPJ, COMPANY_NAME, LEGAL_EMAIL } from './types'

const datenschutz: LegalDoc = {
  slug: 'privacidade',
  title: 'Datenschutzerklärung',
  intro:
    'Diese Erklärung beschreibt, welche personenbezogenen Daten Boat Net erhebt, warum wir sie erheben, mit wem wir sie teilen, wie lange wir sie speichern und welche Rechte Sie daran haben.',
  seoTitle: 'Datenschutzerklärung | Boat Net',
  seoDescription: 'Wie Boat Net Ihre personenbezogenen Daten nach brasilianischem Datenschutzrecht erhebt, nutzt, teilt und schützt.',
  blocks: [
    { t: 'h2', x: 'Wer wir sind' },
    { t: 'p', x: `${COMPANY_NAME}, ansässig in ${COMPANY_ADDRESS}, Brasilien, ist Verantwortliche für die Verarbeitung personenbezogener Daten in der App und auf dieser Website, gemäß dem brasilianischen Allgemeinen Datenschutzgesetz (Gesetz 13.709/2018, „LGPD“).` },
    { t: 'p', x: `<strong>Unternehmensregistrierung:</strong> CNPJ ${COMPANY_CNPJ}. <strong>Datenschutzkanal (Beauftragter):</strong> <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>, Betreff „Datenschutz“. Als kleiner Verarbeiter (ANPD-Resolution 2/2022) unterhalten wir diesen Kanal für Anfragen betroffener Personen.` },
    { t: 'p', x: `Für alle Fragen zu personenbezogenen Daten schreiben Sie an <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>.` },

    { t: 'h2', x: 'Welche Daten wir erheben' },
    { t: 'h3', x: 'Daten, die Sie angeben' },
    { t: 'ul', x: [
      'Name, E-Mail-Adresse und Telefonnummer bei der Registrierung.',
      'Profilbild, sofern Sie eines hochladen möchten.',
      'Stadt und Region.',
      'Ausweisdokumente, wenn Sie die Verifizierung als Partner beantragen.',
      'Unternehmensdaten, wenn Sie sich als Partner registrieren: Firmenname, Steuernummer, Segment und Kontakt.',
      'Nachrichten, die über den Support-Chat der App gesendet werden.',
      'Fotos, Beschreibungen und Konditionen von Anzeigen, sofern Sie Partner sind.'
    ] },
    { t: 'ul', x: [`CPF (brasilianische Steuernummer) bei der Zahlung, um den Zahler zu identifizieren und Betrug zu verhindern.`, `Meldungen und Blockierungen, die du vornimmst.`] },
    { t: 'h3', x: 'Automatisch erhobene Daten' },
    { t: 'ul', x: [
      'Ungefährer Standort, nur mit Ihrer Zustimmung, um Angebote in Ihrer Nähe anzuzeigen.',
      'Gerätemodell, Betriebssystemversion und technische Gerätekennungen.',
      'Zugriffs- und Nutzungsprotokolle der App.',
      'IP-Adresse.'
    ] },
    { t: 'h3', x: 'Zahlungsdaten' },
    { t: 'note', x: 'Boat Net speichert keine Kreditkartennummern. Die Verarbeitung erfolgt durch Stripe, das PCI-DSS-zertifiziert ist. Wir erhalten lediglich die Transaktionsbestätigung, die letzten Ziffern der Karte und die Kartenmarke.' },

    { t: 'h2', x: 'Warum wir Ihre Daten verarbeiten' },
    { t: 'table', head: ['Zweck', 'Rechtsgrundlage'], rows: [
      ['Konto anlegen und verwalten', 'Vertragserfüllung'],
      ['Vermittlung von Buchungen, Käufen und Leistungen', 'Vertragserfüllung'],
      ['Zahlungen und Auszahlungen abwickeln', 'Vertragserfüllung'],
      ['Identität von Partnern prüfen', 'Berechtigtes Interesse und Betrugsprävention'],
      ['Support leisten', 'Vertragserfüllung'],
      ['Hinweise zu Ihren Bestellungen senden', 'Vertragserfüllung'],
      ['Angebote in Ihrer Nähe anzeigen', 'Einwilligung'],
      ['Betrug und Missbrauch verhindern', 'Berechtigtes Interesse'],
      ['Steuerliche und gesetzliche Pflichten erfüllen', 'Rechtliche Verpflichtung']
    ] },

    { t: 'h2', x: 'Mit wem wir sie teilen' },
    { t: 'ul', x: [
      '<strong>Plattformpartner</strong> (Marinas, Anbieter, Händler, Dienstleister): Sie erhalten nur, was zur Erbringung der gebuchten Leistung erforderlich ist — Ihren Namen, Kontaktdaten und Bestelldetails.',
      '<strong>Stripe</strong>: Zahlungsabwicklung.',
      '<strong>Amazon Web Services</strong>: Hosting der Infrastruktur. Die Daten werden in der Region São Paulo gespeichert.',
      '<strong>Behörden</strong>: ausschließlich auf gerichtliche Anordnung oder aufgrund gesetzlicher Verpflichtung.'
    ] },
    { t: 'note', x: 'Boat Net verkauft keine personenbezogenen Daten und gibt sie nicht zu Werbezwecken an Dritte weiter.' },

    { t: 'h2', x: 'Wie lange wir sie speichern' },
    { t: 'table', head: ['Daten', 'Dauer', 'Grund'], rows: [
      ['Kontodaten', 'Solange das Konto besteht', 'Leistungserbringung'],
      ['Transaktionsdaten', '5 Jahre nach der Transaktion', 'Steuerrecht und brasilianisches Verbraucherschutzgesetz'],
      ['Verifizierungsdokumente', 'Solange das Siegel aktiv ist, danach 5 Jahre', 'Betrugsprävention und Rechtsverteidigung'],
      ['Zugriffsprotokolle', '6 Monate', 'Brasilianisches Internetgesetz'],
      ['Support-Nachrichten', '2 Jahre', 'Servicehistorie']
    ] },
    { t: 'p', x: 'Nach Schließung des Kontos werden die Daten gelöscht, mit Ausnahme derer, die gesetzlich aufzubewahren sind — diese werden mit eingeschränktem Zugriff gespeichert und ausschließlich zu diesem Zweck verwendet.' },

    { t: 'h2', x: 'Ihre Rechte' },
    { t: 'p', x: 'Jederzeit können Sie:' },
    { t: 'ul', x: [
      'Bestätigen lassen, dass wir Ihre Daten verarbeiten.',
      'Auf die bei uns gespeicherten Daten zugreifen.',
      'Unvollständige, unrichtige oder veraltete Daten berichtigen lassen.',
      'Anonymisierung, Sperrung oder Löschung nicht erforderlicher oder rechtswidrig verarbeiteter Daten verlangen.',
      'Die Übertragbarkeit Ihrer Daten verlangen.',
      'Erfahren, mit wem wir Ihre Daten teilen.',
      'Einwilligungen widerrufen.',
      'Einer Verarbeitung auf Grundlage berechtigten Interesses widersprechen.'
    ] },
    { t: 'p', x: `Zur Ausübung dieser Rechte schreiben Sie an <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Wir antworten innerhalb von 15 Tagen.` },
    { t: 'p', x: 'Sie können Ihr Konto auch direkt in der App löschen. Siehe <a href="./excluir-conta">Konto löschen</a>.' },

    { t: 'h2', x: 'App-Berechtigungen' },
    { t: 'h3', x: 'Standort' },
    { t: 'p', x: 'Wir fragen den Standortzugriff nur ab, wenn Sie die Karte oder die Umkreissuche nutzen. Sie können ablehnen und die App weiterhin verwenden — Sie geben die Region dann manuell an. Die Berechtigung kann jederzeit in den Geräteeinstellungen widerrufen werden.' },
    { t: 'h3', x: 'Fotos' },
    { t: 'p', x: 'Wird verwendet, damit Sie Profil- und Anzeigenbilder aus Ihrer Galerie auswählen können. Wir erhalten nur die von Ihnen ausgewählten Bilder; wir lesen Ihre Galerie nicht aus.' },
    { t: 'h3', x: 'Kamera' },
    { t: 'p', x: 'Wird nur verwendet, wenn Sie Ihre Kartennummer beim Bezahlen scannen möchten, statt sie einzutippen.' },
    { t: 'p', x: 'Alle Berechtigungen sind optional und in den Geräteeinstellungen widerrufbar.' },

    { t: 'h2', x: 'Sicherheit' },
    { t: 'p', x: 'Wir setzen Verschlüsselung bei der Übertragung (HTTPS/TLS) und im Ruhezustand ein, rollenbasierte Zugriffskontrolle, Audit-Protokollierung sensibler Vorgänge und kontinuierliche Datenbanksicherung.' },
    { t: 'p', x: 'Kein System ist vor Vorfällen gefeit. Kommt es zu einem Sicherheitsvorfall mit erheblichem Risiko für Ihre Rechte, informieren wir Sie und die brasilianische Datenschutzbehörde innerhalb der gesetzlichen Fristen.' },

    { t: 'h2', x: 'Internationale Übermittlung' },
    { t: 'p', x: 'Die Daten werden in Brasilien gespeichert. Einige Dienstleister wie Stripe können Daten zur Zahlungsabwicklung außerhalb des Landes verarbeiten. In diesen Fällen stützt sich die Übermittlung auf die in der LGPD vorgesehenen Garantien.' },

    { t: 'h2', x: 'Minderjährige' },
    { t: 'p', x: 'Boat Net richtet sich an Personen ab 18 Jahren und erhebt nicht wissentlich Daten von Kindern oder Jugendlichen. Wird ein solches Konto festgestellt, wird es geschlossen und die Daten werden gelöscht.' },

    { t: 'h2', x: 'Änderungen dieser Erklärung' },
    { t: 'p', x: 'Wir können diese Erklärung aktualisieren. Wesentliche Änderungen werden mindestens 15 Tage im Voraus in der App oder per E-Mail mitgeteilt, und das Aktualisierungsdatum oben auf dieser Seite wird angepasst.' },

    { t: 'h2', x: 'Kontakt' },
    { t: 'p', x: `Fragen, Anträge oder Beschwerden zum Datenschutz: <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>.` },
    { t: 'p', x: 'Sie können sich auch bei der brasilianischen Datenschutzbehörde (ANPD) beschweren.' }
  ]
}

const nutzungsbedingungen: LegalDoc = {
  slug: 'termos',
  title: `Nutzungsbedingungen`,
  intro: `Mit der Nutzung der App oder der Website von Boat Net akzeptierst du diese Bedingungen. Sie erklären, was die Plattform tut, wie Anfragen, Zahlungen und Stornierungen funktionieren und wofür jede Partei verantwortlich ist.`,
  seoTitle: `Nutzungsbedingungen | Boat Net`,
  seoDescription: `Nutzungsbedingungen von Boat Net: Vermittlung, Anfragen, Zahlung, Provision, Stornierung, Bootsverkauf und Verantwortlichkeiten.`,
  blocks: [
    { t: 'h2', x: `1. Wer wir sind` },
    { t: 'p', x: `Boat Net wird betrieben von ${COMPANY_NAME}, CNPJ ${COMPANY_CNPJ}, mit Sitz in ${COMPANY_ADDRESS}, Brasilien. Mit dem Anlegen eines Kontos oder der Nutzung der App und dieser Website bestätigst du, dass du diese Bedingungen und die <a href="./privacidade">Datenschutzerklärung</a> gelesen hast und akzeptierst.` },
    { t: 'h2', x: `2. Was Boat Net ist` },
    { t: 'p', x: `Boat Net ist eine <strong>Vermittlungsplattform</strong>, die Menschen mit Partnern aus der Wassersportbranche verbindet: Marinas, Anbieter von Bootsausflügen, Bootsvermieter, Anbieter nautischer Dienstleistungen und Verkäufer von Booten. Die Kategorien sind: Bootsvermietung, Ausflüge und Tourismus, nautische Dienstleistungen, Liegeplätze und Kauf und Verkauf.` },
    { t: 'note', x: `Boat Net ist nicht Eigentümer der Boote, erbringt die angebotenen Leistungen nicht und ist nicht Partei von Kaufverträgen über Boote. Jede Leistung wird von dem im Inserat und in der Bestellung genannten Partner erbracht.` },
    { t: 'h2', x: `3. Wer die Plattform nutzen darf` },
    { t: 'ul', x: [
      `Personen ab 18 Jahren mit voller Geschäftsfähigkeit.`,
      `Partner, die über die App Zahlungen erhalten, benötigen eine aktive brasilianische Unternehmensregistrierung (CNPJ oder MEI), müssen die für die Verifizierung angeforderten Dokumente einreichen und die <a href="./parceiros">Partnerbedingungen</a> akzeptieren.`
    ] },
    { t: 'h2', x: `4. Dein Konto` },
    { t: 'p', x: `Du bist für die angegebenen Daten und die Sicherheit deines Logins verantwortlich. Melde dich über den Support, wenn du einen Missbrauch vermutest. Wir können Konten mit falschen Angaben, Betrug oder Verstößen gegen diese Bedingungen sperren oder schließen.` },
    { t: 'h2', x: `5. So funktioniert eine Bestellung (Miete, Ausflug, Dienstleistung und Liegeplatz)` },
    { t: 'ol', x: [
      `Du wählst das Angebot, den Tag und die Startzeit. Alle Zeiten sind <strong>Brasília-Zeit</strong>.`,
      `Die Bestellung steht auf <strong>„Wartet auf Partner“</strong>. Der Partner kann sie annehmen oder ablehnen (zum Beispiel wegen fehlender Verfügbarkeit oder schlechten Wetters). Bei Ablehnung wird nichts berechnet.`,
      `Nach der Annahme siehst du die Schaltfläche <strong>Bezahlen</strong>. Vor der Zahlung zeigt die App eine Zusammenfassung: Leistung, Partner, Datum, Gesamtbetrag und Stornobedingungen.`,
      `Die Zahlung wird <strong>sofort</strong> belastet und die Bestellung wird <strong>„Bestätigt“</strong>.`,
      `Nach der Leistung markiert der Partner die Bestellung als <strong>„Abgeschlossen“</strong>.`
    ] },
    { t: 'p', x: `Nicht im Preis enthaltene Leistungen (zum Beispiel Skipper, zusätzlicher Kraftstoff oder Verpflegung an Bord) werden im Inserat oder in der Bestellung angegeben und direkt mit dem Partner im Chat der Bestellung vereinbart. Wird eine Bestellung bis zum Leistungsdatum nicht bezahlt, verfällt sie und es wird nichts berechnet.` },
    { t: 'h2', x: `6. Preis und Zahlung` },
    { t: 'ul', x: [
      `Der Preis wird vom Partner festgelegt und von unserem Server berechnet. <strong>Der Betrag, den du vor der Zahlung siehst, ist der belastete Betrag.</strong>`,
      `<strong>Du zahlst keine Servicegebühr an Boat Net.</strong>`,
      `Zahlungen werden von <strong>Stripe</strong> abgewickelt, einem Zahlungsinstitut. Boat Net speichert deine Kartennummer nicht. Die Belastung erscheint auf deiner Abrechnung als <strong>BOAT NET</strong>.`,
      `Derzeit erfolgen Zahlungen in der App per Kreditkarte.`
    ] },
    { t: 'h2', x: `7. Vergütung von Boat Net` },
    { t: 'p', x: `Boat Net wird von den Partnern vergütet: <strong>10 %</strong> des Werts von Bestellungen für Miete, Ausflüge, Tourismus, Dienstleistungen und Liegeplätze; und <strong>1 %</strong> des Verkaufspreises bei Bootsverkäufen, die aus einem über die Plattform hergestellten Kontakt zustande kommen, gezahlt vom Verkäufer außerhalb der App. Kunden und Käufer zahlen keine Provision.` },
    { t: 'h2', x: `8. Stornierung und Erstattung` },
    { t: 'h3', x: `Stornierung durch den Kunden nach der Zahlung` },
    { t: 'table', head: [`Wann du stornierst`, `Erstattung`], rows: [
      [`Innerhalb von 7 Tagen nach der Zahlung, sofern die Leistung noch nicht stattgefunden hat (Widerrufsrecht, Art. 49 des brasilianischen Verbraucherschutzgesetzes)`, `<strong>100 %</strong>`],
      [`7 Tage oder mehr vor dem Leistungsdatum`, `<strong>100 %</strong>`],
      [`Zwischen 7 Tagen und 48 Stunden vorher`, `<strong>50 %</strong>`],
      [`Weniger als 48 Stunden vorher oder Nichterscheinen`, `<strong>Keine Erstattung</strong>`]
    ] },
    { t: 'p', x: `<strong>Stornierung durch den Partner, wegen schlechten Wetters, auf Anordnung der brasilianischen Marine oder durch Boat Net:</strong> Erstattung von 100 %.` },
    { t: 'ul', x: [
      `Vor der Zahlung kannst du die Anfrage jederzeit kostenlos stornieren.`,
      `Die App zeigt dir, wie viel du zurückbekommst, bevor du die Stornierung bestätigst.`,
      `Die Erstattung erfolgt automatisch auf die für die Zahlung verwendete Karte. Wann sie auf deiner Abrechnung erscheint, hängt von deiner Bank ab.`
    ] },
    { t: 'h2', x: `9. Kauf und Verkauf von Booten` },
    { t: 'p', x: `Bei Verkaufsinseraten sendest du eine <strong>Kaufanfrage</strong>. In der App erfolgt keine Zahlung. Verhandlung, Besichtigung, Gutachten, Dokumente (wie die Registrierung bei der Hafenbehörde) und Zahlung werden direkt zwischen Käufer und Verkäufer abgewickelt.` },
    { t: 'note', x: `Boat Net garantiert weder den Zustand noch die Dokumente oder die Eigentumsverhältnisse des Bootes. Wir empfehlen ein professionelles Gutachten und die Prüfung der Dokumente vor jeder Zahlung.` },
    { t: 'h2', x: `10. Verifizierte Partner` },
    { t: 'p', x: `Das Verifiziert-Abzeichen bedeutet, dass wir die Dokumente des Partners geprüft haben und sie zum Zeitpunkt der Prüfung in Ordnung waren. Es ist keine Garantie für Qualität oder dafür, dass die Leistung deinen Erwartungen entspricht.` },
    { t: 'h2', x: `11. Sicherheit und Verantwortlichkeiten` },
    { t: 'h3', x: `Der Partner` },
    { t: 'ul', x: [
      `Erbringt die Leistung wie angeboten.`,
      `Hält Boot und Dokumente aktuell, stellt einen lizenzierten Skipper, Sicherheitsausrüstung und, wo vorgeschrieben, eine Versicherung.`,
      `Hält die Vorschriften der Seebehörde ein.`
    ] },
    { t: 'h3', x: `Du` },
    { t: 'ul', x: [
      `Befolgst die Sicherheitsanweisungen des Partners und der Crew, hältst die maximale Personenzahl ein und trägst eine Schwimmweste, wenn verlangt.`,
      `Erscheinst zur vereinbarten Zeit am vereinbarten Ort und nutzt die Plattform in gutem Glauben.`
    ] },
    { t: 'h3', x: `Boat Net` },
    { t: 'p', x: `Prüft die Dokumente der Partner vor der Freigabe von Auszahlungen, bietet geschützte Zahlung, Support und Vermittlung in der App und haftet im Rahmen des brasilianischen Verbraucherschutzgesetzes.` },
    { t: 'h2', x: `12. Inhalte, Meldungen und Blockieren` },
    { t: 'p', x: `Wer Inserate, Fotos und Nachrichten veröffentlicht, ist für diese Inhalte verantwortlich. Falsche, rechtswidrige, beleidigende oder irreführende Inhalte können entfernt und das Konto gesperrt werden. Du kannst Inserate und Nachrichten direkt in der App <strong>melden</strong> und Nutzer <strong>blockieren</strong>; wir prüfen Meldungen und ergreifen Maßnahmen.` },
    { t: 'h2', x: `13. Was nicht erlaubt ist` },
    { t: 'p', x: `Die App für Betrug nutzen; falsche Informationen veröffentlichen; für in der App begonnene Bestellungen die Zahlung außerhalb der Plattform vereinbaren; andere belästigen oder beleidigen; Daten automatisiert auslesen; gegen Gesetze oder Rechte Dritter verstoßen.` },
    { t: 'h2', x: `14. Support und Beschwerden` },
    { t: 'p', x: `Der Support erfolgt im <strong>Support-Chat</strong> der App (Profil → Support) und per E-Mail an <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Wir antworten innerhalb von 5 Tagen. Siehe die Seite <a href="./suporte">Support</a>.` },
    { t: 'h2', x: `15. Konto schließen` },
    { t: 'p', x: `Du kannst die Löschung deines Kontos jederzeit unter <strong>Profil → Datenschutz → Kontolöschung beantragen</strong> („Solicitar exclusão da conta“) beantragen, nachdem laufende Bestellungen abgeschlossen oder storniert wurden. Siehe <a href="./excluir-conta">Konto löschen</a>.` },
    { t: 'h2', x: `16. Verfügbarkeit` },
    { t: 'p', x: `Wir arbeiten daran, die Plattform verfügbar zu halten, sie kann jedoch wegen Wartung, technischer Störungen oder Ereignissen außerhalb unserer Kontrolle nicht verfügbar sein.` },
    { t: 'h2', x: `17. Änderungen` },
    { t: 'p', x: `Wir können diese Bedingungen aktualisieren. Wesentliche Änderungen werden mindestens 15 Tage im Voraus in der App angekündigt.` },
    { t: 'h2', x: `18. Anwendbares Recht und Gerichtsstand` },
    { t: 'p', x: `Es gilt brasilianisches Recht. Gerichtsstand ist São Paulo/SP, unbeschadet des Rechts des Verbrauchers, an seinem Wohnsitz zu klagen.` },
    { t: 'h2', x: `19. Kontakt` },
    { t: 'p', x: `${COMPANY_NAME} · CNPJ ${COMPANY_CNPJ}<br>${COMPANY_ADDRESS}<br><a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}

const partnerTerms: LegalDoc = {
  slug: 'parceiros',
  title: `Partnerbedingungen`,
  intro: `Bedingungen für Marinas, Ausflugsanbieter, Vermieter, Anbieter nautischer Dienstleistungen und Verkäufer, die ihre Leistungen über Boat Net anbieten. Die Annahme erfolgt in der App bei der Registrierung als Partner.`,
  seoTitle: `Partnerbedingungen | Boat Net`,
  seoDescription: `Regeln für Boat Net-Partner: Voraussetzungen, Inserate, 10 % und 1 % Provision, Auszahlungen, Stornierungen, Rechnungen und Verantwortlichkeiten.`,
  blocks: [
    { t: 'h2', x: `1. Parteien und Gegenstand` },
    { t: 'p', x: `Diese Bedingungen werden geschlossen zwischen ${COMPANY_NAME}, CNPJ ${COMPANY_CNPJ} („Boat Net“) und dem bei der Registrierung angegebenen Partner („Partner“). Gegenstand ist die <strong>entgeltliche Vermittlung</strong>: Boat Net bewirbt die Angebote des Partners, nimmt Bestellungen und Zahlungen von Kunden entgegen und leitet die Beträge an den Partner weiter. Der Partner erbringt die Leistung und haftet dafür. Diese Bedingungen ergänzen die <a href="./termos">Nutzungsbedingungen</a>.` },
    { t: 'h2', x: `2. Voraussetzungen für Partner` },
    { t: 'ul', x: [
      `Aktive CNPJ oder MEI mit passender Tätigkeit.`,
      `Bei der Hafenbehörde registrierte Boote, aktuelle Dokumente, lizenzierter Skipper, Sicherheitsausrüstung und, wo vorgeschrieben, Versicherung.`,
      `Registrierung im Cadastur (brasilianisches Tourismusministerium), wenn die Tätigkeit dies erfordert (Ausflüge und Tourismus).`,
      `Bankkonto oder Pix-Schlüssel auf den Namen des Partners selbst für Auszahlungen.`,
      `All dies während der Partnerschaft gültig halten und Boat Net über jede Änderung informieren.`
    ] },
    { t: 'h2', x: `3. Inserate, Preise und Verfügbarkeit` },
    { t: 'ul', x: [
      `Der Partner legt Preise, Bedingungen und Angaben des Inserats fest und garantiert deren Richtigkeit. Nicht im Preis enthaltene Leistungen müssen beschrieben sein.`,
      `Der Partner muss jede Anfrage zügig annehmen oder ablehnen und ablehnen, wenn er nicht verfügbar ist.`,
      `Boat Net kann Inserate prüfen, pausieren oder entfernen und Konten sperren bei falschen Angaben, berechtigten Meldungen, wiederholten Beschwerden oder Verstößen gegen diese Bedingungen.`
    ] },
    { t: 'h2', x: `4. Provision` },
    { t: 'ul', x: [
      `<strong>10 %</strong> des Werts jeder über die App bezahlten Bestellung für Miete, Ausflug, Tourismus, Dienstleistung oder Liegeplatz. Die Gebühr des Zahlungsmittels ist in diesen 10 % enthalten.`,
      `<strong>1 %</strong> des Verkaufspreises eines Bootes, das an einen von Boat Net vermittelten Käufer verkauft wird, gezahlt vom Verkäufer außerhalb der App (Pix oder Boleto, gegen Rechnung von Boat Net) innerhalb von 5 Werktagen nach Unterzeichnung des Kaufvertrags. Die Provision ist auch dann geschuldet, wenn das Geschäft innerhalb von 12 Monaten nach der Vermittlung des Käufers durch Boat Net direkt zwischen den Parteien abgeschlossen wird (Art. 725 und 727 des brasilianischen Zivilgesetzbuchs). Der Partner muss in der App „Geschäft abgeschlossen“ oder „Nicht abgeschlossen“ angeben.`
    ] },
    { t: 'h2', x: `5. Auszahlungen` },
    { t: 'ul', x: [
      `Der Bestellwert abzüglich Provision steht <strong>7 Tage nachdem</strong> die Bestellung als Abgeschlossen markiert wurde zur Auszahlung bereit, sofern keine Erstattung oder Streitigkeit offen ist. Bis dahin erscheint er im Dashboard als „Ausstehend“.`,
      `Die Auszahlung erfolgt innerhalb von <strong>30 Tagen</strong> nach Abschluss der Leistung per Überweisung auf das Konto des Partners.`,
      `Bei einer späten Stornierung durch den Kunden (50 % Erstattung oder keine Erstattung) wird der einbehaltene Betrag abzüglich Provision nach denselben Regeln an den Partner ausgezahlt.`
    ] },
    { t: 'h2', x: `6. Stornierungen durch den Partner` },
    { t: 'ul', x: [
      `Storniert der Partner eine bezahlte Bestellung aus eigenen Gründen (fehlende Verfügbarkeit, Problem am Boot, Rücktritt), erhält der Kunde 100 % und die Gebühr des Zahlungsmittels dieser Transaktion kann von künftigen Auszahlungen abgezogen werden.`,
      `Eine Stornierung wegen schlechten Wetters oder auf Anordnung der Seebehörde führt zu keinem Abzug.`,
      `Wiederholte Stornierungen können zur Sperrung des Kontos führen.`
    ] },
    { t: 'h2', x: `7. Rechnungen und Steuern` },
    { t: 'p', x: `Der Partner stellt dem Kunden die Rechnung über den vollen Bestellwert aus. Boat Net stellt nur über seine Provision eine Rechnung aus. Jede Partei ist für ihre eigenen Steuern verantwortlich.` },
    { t: 'h2', x: `8. Haftung und Rückgriff` },
    { t: 'p', x: `Der Partner haftet für die Erbringung der Leistung, die Sicherheit an Bord und für Schäden, die er Kunden oder Dritten zufügt. Wird Boat Net wegen eines Fehlers des Partners verurteilt oder muss jemanden entschädigen, erstattet der Partner Boat Net den Betrag, den Boat Net von künftigen Auszahlungen abziehen kann.` },
    { t: 'h2', x: `9. Verhalten` },
    { t: 'p', x: `Verboten ist es, für in der App begonnene Bestellungen die Zahlung außerhalb der App zu vereinbaren, Kartendaten von Kunden zu verlangen, falsche Inhalte oder Inhalte Dritter ohne Erlaubnis zu veröffentlichen, Kunden zu diskriminieren und Sicherheitsvorschriften zu verletzen.` },
    { t: 'h2', x: `10. Personenbezogene Daten` },
    { t: 'p', x: `Der Partner nutzt die Daten der Kunden (Name, Kontakt und Bestelldetails) nur zur Ausführung der Bestellung, gibt sie nicht an Dritte weiter und nutzt sie ohne Einwilligung des Kunden nicht für Marketing.` },
    { t: 'h2', x: `11. Laufzeit und Beendigung` },
    { t: 'p', x: `Unbefristete Laufzeit. Jede Partei kann die Partnerschaft über die App oder per E-Mail beenden; die Pflichten aus bereits bestätigten Bestellungen und fällige Provisionen bleiben bestehen.` },
    { t: 'h2', x: `12. Änderungen und Gerichtsstand` },
    { t: 'p', x: `Boat Net kann diese Bedingungen mit einer Frist von 15 Tagen ändern. Gerichtsstand ist São Paulo/SP.` },
    { t: 'h2', x: `13. Kontakt` },
    { t: 'p', x: `<a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}


const support: LegalDoc = {
  slug: 'suporte',
  title: 'Support',
  intro: 'Der Boat-Net-Support erfolgt in der App, wo uns die Historie Ihrer Bestellung und Ihres Kontos vorliegt. So ist die Hilfe schneller und genauer.',
  seoTitle: 'Support | Boat Net',
  seoDescription: 'So erreichen Sie Boat Net: Support in der App, Kontakt-E-Mail und Antworten auf häufige Fragen.',
  blocks: [
    { t: 'h2', x: 'In der App' },
    { t: 'p', x: '<strong>Allgemeiner Support:</strong> Profil → Support → Neue Konversation.' },
    { t: 'p', x: '<strong>Zu einer bestimmten Bestellung:</strong> Öffnen Sie die Bestellung und tippen Sie auf Support. Die Konversation ist bereits mit der Bestellung verknüpft, mit vollem Kontext.' },

    { t: 'h2', x: 'Per E-Mail' },
    { t: 'p', x: `Wenn Sie nicht auf die App zugreifen können, schreiben Sie an <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Wir antworten innerhalb von 2 Werktagen.` },

    { t: 'h2', x: 'Datenschutz und personenbezogene Daten' },
    { t: 'p', x: `Anfragen zu Ihren Daten — Auskunft, Berichtigung, Löschung, Übertragbarkeit — richten Sie an <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Wir antworten innerhalb von 15 Tagen gemäß brasilianischem Datenschutzrecht.` },

    { t: 'h2', x: 'Partnerschaften' },
    { t: 'p', x: 'Wenn Sie eine Marina betreiben, Ausfahrten anbieten, Boote verkaufen oder nautische Dienstleistungen erbringen, nutzen Sie das Partnerformular auf der Startseite. Das Formular auf der Website ist ausschließlich für neue Partnerschaften — es ist kein Kundenservicekanal.' },

    { t: 'h2', x: 'Häufige Fragen' },
    { t: 'h3', x: 'Ich kann mich nicht in mein Konto einloggen.' },
    { t: 'p', x: 'Nutzen Sie „Passwort vergessen“ auf dem Anmeldebildschirm. Kommt die E-Mail nicht innerhalb weniger Minuten an, prüfen Sie den Spam-Ordner. Besteht das Problem weiter, schreiben Sie an die obige Adresse und nennen Sie Ihre registrierte E-Mail-Adresse.' },
    { t: 'h3', x: 'Meine Zahlung wurde abgelehnt.' },
    { t: 'p', x: 'Prüfen Sie die Kartendaten, das verfügbare Limit und ob Ihre Bank die Transaktion aus Sicherheitsgründen blockiert hat. Besteht das Problem weiter, kontaktieren Sie uns über den Chat in der App.' },
    { t: 'h3', x: 'Ich möchte eine Bestellung stornieren.' },
    { t: 'p', x: 'Öffnen Sie die Bestellung in der App und wählen Sie Stornieren. Die Bedingungen richten sich nach der im Angebot zum Buchungszeitpunkt genannten Regelung.' },
    { t: 'h3', x: 'Die Leistung entsprach nicht der Beschreibung.' },
    { t: 'p', x: 'Eröffnen Sie eine Support-Konversation direkt aus der Bestellung. Wir vermitteln mit dem Partner und haben Zugriff auf die Historie.' },
    { t: 'h3', x: 'Ich habe meine Erstattung nicht erhalten.' },
    { t: 'p', x: 'Genehmigte Erstattungen gehen auf das ursprüngliche Zahlungsmittel zurück. Die Dauer hängt vom Kartenherausgeber ab und beträgt üblicherweise 5 bis 30 Tage. Danach kontaktieren Sie uns bitte.' },
    { t: 'h3', x: 'Ich möchte mein Konto löschen.' },
    { t: 'p', x: 'Siehe <a href="./excluir-conta">Konto löschen</a>.' },

    { t: 'h2', x: 'Anschrift' },
    { t: 'p', x: `${COMPANY_NAME}<br>${COMPANY_ADDRESS}<br>Brasilien` }
  ]
}

const kontoLoeschen: LegalDoc = {
  slug: 'excluir-conta',
  title: 'Konto löschen',
  intro: 'Sie können Ihr Boat-Net-Konto jederzeit direkt in der App löschen, ohne uns kontaktieren zu müssen.',
  seoTitle: 'So löschen Sie Ihr Konto | Boat Net',
  seoDescription: 'Schritt für Schritt zur Löschung Ihres Boat-Net-Kontos, was gelöscht wird, was gesetzlich aufzubewahren ist und wie lange.',
  blocks: [
    { t: 'h2', x: 'In der App' },
    { t: 'ol', x: [
      'Öffne die Boat Net App.',
      'Tippe auf <strong>Profil</strong>.',
      'Tippe auf <strong>Datenschutz</strong>.',
      'Tippe auf <strong>Kontolöschung beantragen</strong> („Solicitar exclusão da conta“).',
      'Bestätige die Anfrage.'
    ] },
    { t: 'p', x: 'Der Antrag wird sofort erfasst und innerhalb von 30 Tagen verarbeitet.' },

    { t: 'h2', x: 'Wenn Sie keinen Zugriff mehr auf die App haben' },
    { t: 'p', x: `Schreiben Sie von Ihrer registrierten E-Mail-Adresse an <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a> und beantragen Sie die Kontolöschung.` },
    { t: 'p', x: 'Wir können vor der Bearbeitung zusätzliche Angaben zur Bestätigung Ihrer Identität anfordern. Das schützt Sie vor Löschanträgen Dritter. Wir antworten innerhalb von 15 Tagen.' },

    { t: 'h2', x: 'Was gelöscht wird' },
    { t: 'ul', x: [
      'Kontodaten: Name, E-Mail, Telefon und Stadt.',
      'Profilbild.',
      'Einstellungen und Präferenzen.',
      'Favoritenliste.',
      'Verifizierungsdokumente.',
      'Verlauf der Support-Konversationen.',
      'Veröffentlichte Anzeigen, sofern Sie Partner sind.'
    ] },

    { t: 'h2', x: 'Was wir aufbewahren müssen, und warum' },
    { t: 'p', x: 'Einige Daten können nicht sofort gelöscht werden, weil das Gesetz ihre Aufbewahrung vorschreibt:' },
    { t: 'table', head: ['Daten', 'Dauer', 'Grundlage'], rows: [
      ['Transaktionsdaten und Rechnungen', '5 Jahre', 'Steuerrecht und brasilianisches Verbraucherschutzgesetz'],
      ['Zugriffsprotokolle der Anwendung', '6 Monate', 'Brasilianisches Internetgesetz (Gesetz 12.965/2014)'],
      ['Daten zu einem laufenden Streitfall', 'Bis zur Klärung', 'Rechtsausübung im Verfahren']
    ] },
    { t: 'p', x: 'Diese Daten werden mit eingeschränktem Zugriff gespeichert, ausschließlich zur Erfüllung der gesetzlichen Pflicht genutzt und nach Fristablauf gelöscht.' },

    { t: 'h2', x: 'Vor der Löschung' },
    { t: 'ul', x: [
      '<strong>Laufende Bestellungen</strong> müssen zuvor abgeschlossen oder storniert werden.',
      '<strong>Offene Erstattungen</strong> sollten zuvor abgewickelt werden, sonst könnte deren Erhalt erschwert sein.',
      '<strong>Partner:</strong> Beträge, die noch „Ausstehend“ sind, werden weiterhin gemäß den Partnerbedingungen ausgezahlt.',
      '<strong>Die Löschung ist endgültig.</strong> Das Konto kann danach nicht wiederhergestellt werden. Für eine Rückkehr müssen Sie ein neues Konto anlegen.'
    ] },

    { t: 'h2', x: 'Möchten Sie nur keine Benachrichtigungen mehr?' },
    { t: 'p', x: 'Dafür müssen Sie Ihr Konto nicht löschen. Unter Profil → Benachrichtigungen können Sie jede Meldungsart einzeln deaktivieren.' },

    { t: 'h2', x: 'Fragen' },
    { t: 'p', x: `<a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}

export const de: LegalBundle = {
  chrome: {
    heading: 'Rechtliches',
    items: {
      privacidade: 'Datenschutzerklärung',
      termos: 'Nutzungsbedingungen',
      suporte: 'Support',
      'excluir-conta': 'Konto löschen',
      parceiros: 'Partnerbedingungen'
    },
    back: 'Zurück zur Startseite',
    updatedLabel: 'Zuletzt aktualisiert',
    updatedDate: '5. Dezember 2026',
    prevailNotice:
      'Boat Net ist in Brasilien tätig. Diese Übersetzung dient der Bequemlichkeit; bei Abweichungen ist die portugiesische Fassung maßgeblich.',
    rights: 'Alle Rechte vorbehalten.'
  },
  docs: { privacidade: datenschutz, termos: nutzungsbedingungen, suporte: support, 'excluir-conta': kontoLoeschen, parceiros: partnerTerms }
}
