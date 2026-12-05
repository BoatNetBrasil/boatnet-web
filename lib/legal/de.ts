import { pt } from './pt'
import type { LegalBundle, LegalDoc } from './types'
import { COMPANY_ADDRESS, COMPANY_NAME, LEGAL_EMAIL } from './types'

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
  title: 'Nutzungsbedingungen',
  intro:
    'Mit der Nutzung der Boat-Net-App oder -Website stimmen Sie diesen Bedingungen zu. Sie erklären, was die Plattform leistet, wofür jede Partei verantwortlich ist und wie Bestellungen, Zahlungen und Stornierungen funktionieren.',
  seoTitle: 'Nutzungsbedingungen | Boat Net',
  seoDescription: 'Bedingungen der Plattform Boat Net: Vermittlung, Bestellungen, Zahlungen, Stornierung und Verantwortlichkeiten.',
  blocks: [
    { t: 'h2', x: '1. Was Boat Net ist' },
    { t: 'p', x: `Boat Net ist eine <strong>Vermittlungsplattform</strong>, betrieben von ${COMPANY_NAME}. Wir bringen Interessenten für Boote, Ausfahrten, nautische Dienstleistungen und Liegeplätze mit Partnern zusammen, die diese Produkte und Leistungen anbieten.` },
    { t: 'note', x: 'Boat Net ist nicht Eigentümerin der Boote, veranstaltet keine Ausfahrten und erbringt keine nautischen Dienstleistungen. Die Leistung erbringt der Partner. Boat Net stellt die digitale Umgebung, das Verifizierungsverfahren, das Zahlungsmittel und den Support bereit.' },

    { t: 'h2', x: '2. Wer die Plattform nutzen darf' },
    { t: 'p', x: 'Sie müssen mindestens 18 Jahre alt und voll geschäftsfähig sein. Partner benötigen eine aktive Gewerbeanmeldung oder Berufszulassung passend zur angebotenen Tätigkeit sowie die nach brasilianischem Seerecht erforderlichen Genehmigungen.' },

    { t: 'h2', x: '3. Ihr Konto' },
    { t: 'p', x: 'Sie sind für die Sicherheit Ihrer Zugangsdaten und für alle über Ihr Konto ausgeführten Aktivitäten verantwortlich. Geben Sie zutreffende Angaben an und halten Sie sie aktuell.' },
    { t: 'p', x: 'Wir können Konten mit falschen Angaben, Anzeichen betrügerischer Nutzung oder Verstößen gegen diese Bedingungen sperren oder schließen.' },

    { t: 'h2', x: '4. Verifizierte Partner' },
    { t: 'p', x: 'Das Siegel „verifizierter Partner“ bedeutet, dass wir die vom Partner eingereichten Dokumente geprüft haben und diese zum Prüfzeitpunkt in Ordnung waren.' },
    { t: 'note', x: 'Die Verifizierung bestätigt Identität und formale Ordnungsmäßigkeit. Sie ist keine Garantie für Qualität, Verfügbarkeit oder Eignung der Leistung für Ihre Erwartungen.' },

    { t: 'h2', x: '5. Ablauf einer Bestellung' },
    { t: 'ol', x: [
      'Sie wählen ein Angebot und geben eine Bestellung auf.',
      'Der Partner nimmt an oder lehnt ab.',
      'Nach Annahme wird die Zahlung verarbeitet.',
      'Die Leistung wird zu den im Angebot genannten Bedingungen erbracht.',
      'Nach Erbringung wird die Bestellung abgeschlossen.'
    ] },
    { t: 'p', x: 'Die konkreten Bedingungen jedes Angebots — Datum, Uhrzeit, Dauer, enthaltene Leistungen, Personenzahl, Treffpunkt und Stornoregeln — legt der Partner fest; sie werden vor Ihrer Bestätigung angezeigt.' },

    { t: 'h2', x: '6. Zahlungen' },
    { t: 'p', x: 'Zahlungen werden von <strong>Stripe</strong> verarbeitet. Boat Net speichert keine vollständigen Kartendaten.' },
    { t: 'p', x: 'Mit der Bestätigung einer Bestellung autorisieren Sie die Belastung des angezeigten Gesamtbetrags. In bestimmten Abläufen wird der Betrag bei Bestellung autorisiert und erst eingezogen, wenn der Partner die Leistung bestätigt.' },
    { t: 'p', x: 'Die akzeptierten Zahlungsmittel werden in der App angezeigt und können je nach Leistungsart variieren.' },

    { t: 'h2', x: '7. Vergütung von Boat Net' },
    { t: 'p', x: 'Boat Net erhebt eine <strong>Vermittlungsgebühr</strong> auf über die Plattform abgewickelte Transaktionen. Der Prozentsatz variiert je nach Leistungsart, Angebotskategorie und den mit dem jeweiligen Partner vereinbarten Konditionen.' },
    { t: 'note', x: 'Der genaue von Ihnen zu zahlende Betrag wird stets aufgeschlüsselt angezeigt, bevor Sie die Bestellung bestätigen. Ihnen wird nie ein Betrag berechnet, den Sie nicht zuvor gesehen und bestätigt haben.' },
    { t: 'p', x: 'Für Partner sind die anwendbaren Konditionen — Prozentsätze, Auszahlungsfristen und etwaige Fixgebühren — im mit Boat Net geschlossenen Partnervertrag geregelt.' },

    { t: 'h2', x: '8. Stornierung und Erstattung' },
    { t: 'p', x: 'Die Stornoregeln jedes Angebots legt der Partner fest; sie werden vor der Buchung angezeigt. Lesen Sie sie vor der Bestätigung.' },
    { t: 'h3', x: 'Widerrufsrecht' },
    { t: 'p', x: 'Nach Artikel 49 des brasilianischen Verbraucherschutzgesetzes können Sie innerhalb von 7 Kalendertagen ab Buchung zurücktreten, sofern die Leistung noch nicht erbracht wurde.' },
    { t: 'h3', x: 'Erstattungen' },
    { t: 'p', x: 'Genehmigte Erstattungen erfolgen über das ursprüngliche Zahlungsmittel. Die Gutschriftsdauer hängt vom Kartenherausgeber ab und liegt außerhalb des Einflussbereichs von Boat Net.' },
    { t: 'h3', x: 'Nichterscheinen' },
    { t: 'p', x: 'Erscheint eine der Parteien nicht zur vereinbarten Zeit am vereinbarten Ort, gelten die im Angebot zum Buchungszeitpunkt genannten Bedingungen.' },
    { t: 'h3', x: 'Stornierung durch den Partner' },
    { t: 'p', x: 'Storniert der Partner eine bereits bezahlte Leistung, haben Sie Anspruch auf vollständige Erstattung des gezahlten Betrags, unbeschadet weiterer gesetzlicher Rechte.' },

    { t: 'h2', x: '9. Streitfälle' },
    { t: 'p', x: 'Läuft etwas nicht wie vereinbart, eröffnen Sie in der App direkt aus der Bestellung heraus eine Support-Konversation. Boat Net vermittelt zwischen Ihnen und dem Partner und hat Zugriff auf die Historie.' },
    { t: 'p', x: 'Die Vermittlung durch Boat Net berührt nicht Ihr Recht, Verbraucherschutzstellen oder die Gerichte anzurufen.' },

    { t: 'h2', x: '10. Verantwortlichkeiten' },
    { t: 'h3', x: 'Von Boat Net' },
    { t: 'ul', x: [
      'Die Plattform verfügbar und funktionsfähig halten.',
      'Zahlungen sicher abwickeln.',
      'Von Partnern eingereichte Unterlagen prüfen.',
      'Support leisten und Streitfälle vermitteln.',
      'Ihre Daten gemäß der Datenschutzerklärung verarbeiten.'
    ] },
    { t: 'h3', x: 'Des Partners' },
    { t: 'ul', x: [
      'Die Leistung wie angeboten erbringen.',
      'Nach Seerecht erforderliche Unterlagen, Genehmigungen und Versicherungen aktuell halten.',
      'Angemessene Sicherheit und Instandhaltung von Booten und Ausrüstung gewährleisten.',
      'Die Vorgaben der Seebehörde einhalten.',
      'In Anzeigen wahrheitsgemäße Angaben machen.'
    ] },
    { t: 'h3', x: 'Ihre' },
    { t: 'ul', x: [
      'Wahrheitsgemäße Angaben machen.',
      'Zur vereinbarten Zeit am vereinbarten Ort erscheinen.',
      'Die Sicherheitshinweise des Partners und der Crew befolgen.',
      'Die Plattform nach Treu und Glauben und im Einklang mit dem Gesetz nutzen.'
    ] },
    { t: 'p', x: 'Boat Net haftet nicht für Schäden aus der Leistungserbringung durch den Partner, außer in den gesetzlich vorgesehenen Haftungsfällen, insbesondere nach dem Verbraucherschutzgesetz, und unbeschadet der Streitvermittlung.' },

    { t: 'h2', x: '11. Veröffentlichte Inhalte' },
    { t: 'p', x: 'Partner sind für den Inhalt ihrer Anzeigen verantwortlich. Mit der Veröffentlichung erklärt der Partner, die Rechte an den Bildern und Informationen zu besitzen, und gestattet Boat Net, sie auf der Plattform und in Werbematerial der Plattform anzuzeigen.' },
    { t: 'p', x: 'Wir können ohne Vorankündigung Inhalte entfernen, die rechtswidrig, irreführend, beleidigend sind, Rechte Dritter verletzen oder gegen diese Bedingungen verstoßen.' },

    { t: 'h2', x: '12. Missbräuchliche Nutzung' },
    { t: 'p', x: 'Untersagt ist die Nutzung der Plattform, um: den Zahlungsprozess zu umgehen, über die Plattform entdeckte Leistungen außerhalb der Plattform zu buchen, falsche Angaben zu veröffentlichen, zu diskriminieren, andere Nutzer zu belästigen, Daten automatisiert auszulesen oder die Systemsicherheit zu beeinträchtigen.' },

    { t: 'h2', x: '13. Support' },
    { t: 'p', x: 'Der Boat-Net-Support erfolgt <strong>in der App</strong> über unseren eigenen Chat, der Kontext und Historie Ihres Vorgangs bewahrt. Siehe die Seite <a href="./suporte">Support</a>.' },

    { t: 'h2', x: '14. Kontoschließung' },
    { t: 'p', x: 'Sie können Ihr Konto jederzeit in der App schließen. Laufende Bestellungen müssen zuvor abgeschlossen oder storniert werden. Siehe <a href="./excluir-conta">Konto löschen</a>.' },
    { t: 'p', x: 'Wir können Konten schließen, die gegen diese Bedingungen verstoßen, nach Möglichkeit mit vorheriger Ankündigung.' },

    { t: 'h2', x: '15. Verfügbarkeit' },
    { t: 'p', x: 'Wir bemühen uns, die Plattform verfügbar zu halten; sie kann jedoch wegen Wartung, technischer Störungen oder Ereignissen außerhalb unseres Einflussbereichs nicht erreichbar sein. Eine unterbrechungsfreie Verfügbarkeit wird nicht garantiert.' },

    { t: 'h2', x: '16. Änderungen dieser Bedingungen' },
    { t: 'p', x: 'Wir können diese Bedingungen ändern. Wesentliche Änderungen werden mindestens 15 Tage im Voraus in der App oder per E-Mail mitgeteilt. Die weitere Nutzung nach Ablauf dieser Frist gilt als Zustimmung zur neuen Fassung.' },

    { t: 'h2', x: '17. Anwendbares Recht und Gerichtsstand' },
    { t: 'p', x: 'Diese Bedingungen unterliegen brasilianischem Recht. Als Gerichtsstand wird der Bezirk São Paulo/SP vereinbart, unbeschadet des Rechts des Verbrauchers, an seinem Wohnsitz zu klagen.' },

    { t: 'h2', x: '18. Kontakt' },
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
      'Öffnen Sie die Boat-Net-App.',
      'Tippen Sie auf <strong>Profil</strong>.',
      'Tippen Sie auf <strong>Einstellungen</strong>.',
      'Tippen Sie auf <strong>Konto löschen</strong>.',
      'Bestätigen Sie die Löschung.'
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
      '<strong>Ein Guthaben im Wallet</strong> sollte zuvor ausgezahlt werden.',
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
    updatedDate: '2. August 2026',
    prevailNotice:
      'Boat Net ist in Brasilien tätig. Diese Übersetzung dient der Bequemlichkeit; bei Abweichungen ist die portugiesische Fassung maßgeblich.',
    rights: 'Alle Rechte vorbehalten.'
  },
  docs: { privacidade: datenschutz, termos: nutzungsbedingungen, suporte: support, 'excluir-conta': kontoLoeschen, parceiros: pt.docs.parceiros }
}
