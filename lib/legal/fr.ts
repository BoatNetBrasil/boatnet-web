import type { LegalBundle, LegalDoc } from './types'
import { COMPANY_ADDRESS, COMPANY_CNPJ, COMPANY_NAME, LEGAL_EMAIL } from './types'

const confidentialite: LegalDoc = {
  slug: 'privacidade',
  title: 'Politique de confidentialité',
  intro:
    'Cette politique explique quelles données personnelles Boat Net collecte, pourquoi nous les collectons, avec qui nous les partageons, combien de temps nous les conservons et quels droits vous avez sur elles.',
  seoTitle: 'Politique de confidentialité | Boat Net',
  seoDescription: 'Comment Boat Net collecte, utilise, partage et protège vos données personnelles selon la loi brésilienne sur la protection des données.',
  blocks: [
    { t: 'h2', x: 'Qui nous sommes' },
    { t: 'p', x: `${COMPANY_NAME}, sise ${COMPANY_ADDRESS}, Brésil, est responsable du traitement des données personnelles dans l’application et sur ce site, conformément à la loi générale brésilienne de protection des données (loi 13.709/2018, « LGPD »).` },
    { t: 'p', x: `<strong>Immatriculation de l’entreprise :</strong> CNPJ ${COMPANY_CNPJ}. <strong>Canal confidentialité (délégué) :</strong> <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>, objet « Confidentialité ». En tant qu’agent de traitement de petite taille (Résolution ANPD 2/2022), nous maintenons ce canal pour répondre aux personnes concernées.` },
    { t: 'p', x: `Pour toute question relative aux données personnelles, écrivez à <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>.` },

    { t: 'h2', x: 'Quelles données nous collectons' },
    { t: 'h3', x: 'Données que vous fournissez' },
    { t: 'ul', x: [
      'Nom, e-mail et téléphone, lors de l’inscription.',
      'Photo de profil, si vous choisissez d’en ajouter une.',
      'Ville et région.',
      'Documents d’identité, lorsque vous demandez la vérification en tant que partenaire.',
      'Données de votre entreprise, si vous vous inscrivez comme partenaire : raison sociale, identifiant fiscal, secteur et contact.',
      'Messages envoyés via le chat d’assistance de l’application.',
      'Photos, descriptions et conditions des annonces, si vous êtes partenaire.'
    ] },
    { t: 'ul', x: [`CPF (identifiant fiscal brésilien), lors du paiement, pour identifier le payeur et prévenir la fraude.`, `Les signalements et blocages que vous effectuez.`] },
    { t: 'h3', x: 'Données collectées automatiquement' },
    { t: 'ul', x: [
      'Localisation approximative, uniquement lorsque vous l’autorisez, pour afficher les offres proches.',
      'Modèle de l’appareil, version du système d’exploitation et identifiants techniques.',
      'Journaux d’accès et d’utilisation de l’application.',
      'Adresse IP.'
    ] },
    { t: 'h3', x: 'Données de paiement' },
    { t: 'note', x: 'Boat Net ne conserve pas les numéros de carte bancaire. Le traitement est assuré par Stripe, certifiée PCI-DSS. Nous recevons uniquement la confirmation de la transaction, les derniers chiffres de la carte et le réseau.' },

    { t: 'h2', x: 'Pourquoi nous traitons vos données' },
    { t: 'table', head: ['Finalité', 'Base légale'], rows: [
      ['Créer et gérer votre compte', 'Exécution du contrat'],
      ['Intermédier réservations, achats et services', 'Exécution du contrat'],
      ['Traiter les paiements et les virements', 'Exécution du contrat'],
      ['Vérifier l’identité des partenaires', 'Intérêt légitime et prévention de la fraude'],
      ['Fournir l’assistance', 'Exécution du contrat'],
      ['Envoyer des avis sur vos commandes', 'Exécution du contrat'],
      ['Afficher les offres proches de vous', 'Consentement'],
      ['Prévenir la fraude et les abus', 'Intérêt légitime'],
      ['Respecter les obligations fiscales et légales', 'Obligation légale']
    ] },

    { t: 'h2', x: 'Avec qui nous les partageons' },
    { t: 'ul', x: [
      '<strong>Partenaires de la plateforme</strong> (marinas, opérateurs, boutiques, prestataires) : ils reçoivent uniquement ce qui est nécessaire à l’exécution du service réservé — votre nom, vos coordonnées et les détails de la commande.',
      '<strong>Stripe</strong> : traitement des paiements.',
      '<strong>Amazon Web Services</strong> : hébergement de l’infrastructure. Les données sont stockées dans la région de São Paulo.',
      '<strong>Autorités publiques</strong> : uniquement sur décision de justice ou obligation légale.'
    ] },
    { t: 'note', x: 'Boat Net ne vend pas de données personnelles et ne les partage pas avec des tiers à des fins publicitaires.' },

    { t: 'h2', x: 'Durée de conservation' },
    { t: 'table', head: ['Donnée', 'Durée', 'Motif'], rows: [
      ['Données du compte', 'Tant que le compte existe', 'Fourniture du service'],
      ['Enregistrements de transactions', '5 ans après la transaction', 'Législation fiscale et Code de la consommation brésilien'],
      ['Documents de vérification', 'Tant que le badge est actif, puis 5 ans', 'Prévention de la fraude et défense'],
      ['Journaux d’accès', '6 mois', 'Cadre civil brésilien de l’Internet'],
      ['Messages d’assistance', '2 ans', 'Historique du service']
    ] },
    { t: 'p', x: 'Après la clôture du compte, les données sont supprimées, à l’exception de celles que la loi impose de conserver — stockées en accès restreint et utilisées uniquement à cette fin.' },

    { t: 'h2', x: 'Vos droits' },
    { t: 'p', x: 'À tout moment, vous pouvez :' },
    { t: 'ul', x: [
      'Confirmer que nous traitons vos données.',
      'Accéder aux données que nous détenons sur vous.',
      'Corriger des données incomplètes, inexactes ou obsolètes.',
      'Demander l’anonymisation, le blocage ou la suppression de données inutiles ou traitées de manière non conforme.',
      'Demander la portabilité de vos données.',
      'Savoir avec qui nous partageons vos données.',
      'Retirer votre consentement.',
      'Vous opposer à un traitement fondé sur l’intérêt légitime.'
    ] },
    { t: 'p', x: `Pour exercer l’un de ces droits, écrivez à <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Nous répondons sous 15 jours.` },
    { t: 'p', x: 'Vous pouvez également supprimer votre compte directement dans l’application. Voir <a href="./excluir-conta">Supprimer mon compte</a>.' },

    { t: 'h2', x: 'Autorisations de l’application' },
    { t: 'h3', x: 'Localisation' },
    { t: 'p', x: 'Nous demandons l’accès à la localisation uniquement lorsque vous utilisez la carte ou la recherche par proximité. Vous pouvez refuser et continuer à utiliser l’application en indiquant votre région manuellement. L’autorisation peut être retirée à tout moment dans les réglages de l’appareil.' },
    { t: 'h3', x: 'Photos' },
    { t: 'p', x: 'Utilisée pour choisir des images de profil et d’annonces depuis votre galerie. Nous ne recevons que les images que vous sélectionnez ; nous ne lisons pas votre galerie.' },
    { t: 'h3', x: 'Appareil photo' },
    { t: 'p', x: 'Utilisé uniquement si vous choisissez de scanner le numéro de votre carte au paiement plutôt que de le saisir.' },
    { t: 'p', x: 'Toutes les autorisations sont facultatives et révocables dans les réglages de l’appareil.' },

    { t: 'h2', x: 'Sécurité' },
    { t: 'p', x: 'Nous utilisons le chiffrement en transit (HTTPS/TLS) et au repos, un contrôle d’accès par rôle, la journalisation d’audit des opérations sensibles et une sauvegarde continue de la base de données.' },
    { t: 'p', x: 'Aucun système n’est à l’abri d’un incident. En cas d’incident de sécurité présentant un risque important pour vos droits, nous vous en informerons ainsi que l’autorité brésilienne de protection des données, dans les délais légaux.' },

    { t: 'h2', x: 'Transferts internationaux' },
    { t: 'p', x: 'Les données sont stockées au Brésil. Certains prestataires, comme Stripe, peuvent traiter des données hors du pays pour exécuter un paiement. Dans ce cas, le transfert s’appuie sur les garanties prévues par la LGPD.' },

    { t: 'h2', x: 'Mineurs' },
    { t: 'p', x: 'Boat Net s’adresse aux personnes de 18 ans et plus et ne collecte pas sciemment de données d’enfants ou d’adolescents. Si un tel compte est identifié, il sera clôturé et les données supprimées.' },

    { t: 'h2', x: 'Modifications de cette politique' },
    { t: 'p', x: 'Nous pouvons mettre à jour cette politique. Les changements importants seront communiqués dans l’application ou par e-mail au moins 15 jours à l’avance, et la date de mise à jour en haut de cette page sera modifiée.' },

    { t: 'h2', x: 'Contact' },
    { t: 'p', x: `Questions, demandes ou réclamations concernant la confidentialité : <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>.` },
    { t: 'p', x: 'Vous pouvez également déposer une réclamation auprès de l’autorité brésilienne de protection des données (ANPD).' }
  ]
}

const conditions: LegalDoc = {
  slug: 'termos',
  title: `Conditions d’utilisation`,
  intro: `En utilisant l’application ou le site Boat Net, vous acceptez ces Conditions. Elles expliquent ce que fait la plateforme, comment fonctionnent les demandes, les paiements et les annulations, et ce qui incombe à chaque partie.`,
  seoTitle: `Conditions d’utilisation | Boat Net`,
  seoDescription: `Conditions d’utilisation de Boat Net : intermédiation, demandes, paiement, commission, annulation, vente de bateaux et responsabilités.`,
  blocks: [
    { t: 'h2', x: `1. Qui sommes-nous` },
    { t: 'p', x: `Boat Net est exploitée par ${COMPANY_NAME}, CNPJ ${COMPANY_CNPJ}, dont le siège est situé ${COMPANY_ADDRESS}, Brésil. En créant un compte ou en utilisant l’application et ce site, vous déclarez avoir lu et accepté ces Conditions et la <a href="./privacidade">Politique de confidentialité</a>.` },
    { t: 'h2', x: `2. Ce qu’est Boat Net` },
    { t: 'p', x: `Boat Net est une <strong>plateforme d’intermédiation</strong> qui met en relation des personnes avec des partenaires du secteur nautique : marinas, organisateurs de sorties, loueurs de bateaux, prestataires de services nautiques et vendeurs de bateaux. Les catégories sont : location de bateaux, sorties et tourisme, services nautiques, places de port et achat-vente.` },
    { t: 'note', x: `Boat Net n’est pas propriétaire des bateaux, ne fournit pas les services proposés et n’est pas partie au contrat de vente des bateaux. Chaque service est exécuté par le partenaire identifié dans l’annonce et dans la commande.` },
    { t: 'h2', x: `3. Qui peut l’utiliser` },
    { t: 'ul', x: [
      `Les personnes âgées de 18 ans ou plus ayant la pleine capacité juridique.`,
      `Les partenaires qui reçoivent des paiements via l’application doivent disposer d’un enregistrement d’entreprise brésilien actif (CNPJ ou MEI), fournir les documents demandés pour la vérification et accepter les <a href="./parceiros">Conditions Partenaires</a>.`
    ] },
    { t: 'h2', x: `4. Votre compte` },
    { t: 'p', x: `Vous êtes responsable des informations fournies et de la sécurité de vos identifiants. Prévenez-nous via le Support si vous soupçonnez une utilisation abusive. Nous pouvons suspendre ou clôturer les comptes comportant de fausses informations, une fraude ou une violation de ces Conditions.` },
    { t: 'h2', x: `5. Fonctionnement d’une commande (location, sortie, service et place de port)` },
    { t: 'ol', x: [
      `Vous choisissez l’offre, le jour et l’heure de début. Tous les horaires sont à l’<strong>heure de Brasília</strong>.`,
      `La commande est <strong>« En attente du partenaire »</strong>. Le partenaire peut l’accepter ou la refuser (par exemple pour indisponibilité ou mauvais temps). En cas de refus, rien n’est facturé.`,
      `Une fois acceptée, le bouton <strong>Payer</strong> apparaît. Avant le paiement, l’application affiche un récapitulatif : service, partenaire, date, montant total et politique d’annulation.`,
      `Le paiement est débité <strong>immédiatement</strong> et la commande passe à <strong>« Confirmée »</strong>.`,
      `Après le service, le partenaire marque la commande comme <strong>« Terminée »</strong>.`
    ] },
    { t: 'p', x: `Les éléments non inclus dans le prix (par exemple un skipper, du carburant supplémentaire ou les consommations à bord) sont indiqués dans l’annonce ou la commande et convenus directement avec le partenaire dans la messagerie de la commande. Si une commande n’est pas payée avant la date du service, elle expire et rien n’est facturé.` },
    { t: 'h2', x: `6. Prix et paiement` },
    { t: 'ul', x: [
      `Le prix est fixé par le partenaire et calculé par notre serveur. <strong>Le montant affiché avant le paiement est le montant débité.</strong>`,
      `<strong>Vous ne payez aucuns frais de service à Boat Net.</strong>`,
      `Les paiements sont traités par <strong>Stripe</strong>, établissement de paiement. Boat Net ne conserve pas le numéro de votre carte. Le débit apparaît sur votre relevé sous le nom <strong>BOAT NET</strong>.`,
      `Pour le moment, les paiements dans l’application se font par carte de crédit.`
    ] },
    { t: 'h2', x: `7. Rémunération de Boat Net` },
    { t: 'p', x: `Boat Net est rémunérée par ses partenaires : <strong>10 %</strong> du montant des commandes de location, sortie, tourisme, services et places de port ; et <strong>1 %</strong> du prix de vente pour les ventes de bateaux conclues à partir d’un contact établi via la plateforme, payé par le vendeur en dehors de l’application. Les clients et acheteurs ne paient aucune commission.` },
    { t: 'h2', x: `8. Annulation et remboursement` },
    { t: 'h3', x: `Annulation par le client après paiement` },
    { t: 'table', head: [`Quand vous annulez`, `Remboursement`], rows: [
      [`Dans les 7 jours suivant le paiement, si le service n’a pas encore eu lieu (droit de rétractation, art. 49 du Code de défense du consommateur brésilien)`, `<strong>100 %</strong>`],
      [`7 jours ou plus avant la date du service`, `<strong>100 %</strong>`],
      [`Entre 7 jours et 48 heures avant`, `<strong>50 %</strong>`],
      [`Moins de 48 heures avant, ou absence`, `<strong>Aucun remboursement</strong>`]
    ] },
    { t: 'p', x: `<strong>Annulation par le partenaire, pour mauvais temps, sur ordre de la Marine brésilienne ou par Boat Net :</strong> remboursement de 100 %.` },
    { t: 'ul', x: [
      `Avant le paiement, vous pouvez annuler la demande à tout moment, sans frais.`,
      `L’application indique le montant remboursé avant que vous ne confirmiez l’annulation.`,
      `Le remboursement est effectué automatiquement sur la carte utilisée pour le paiement. Le délai d’apparition sur votre relevé dépend de votre banque.`
    ] },
    { t: 'h2', x: `9. Achat et vente de bateaux` },
    { t: 'p', x: `Sur les annonces de vente, vous envoyez une <strong>demande d’achat</strong>. Il n’y a pas de paiement dans l’application. La négociation, la visite, l’expertise, les documents (comme l’immatriculation auprès de la Capitainerie) et le paiement se font directement entre acheteur et vendeur.` },
    { t: 'note', x: `Boat Net ne garantit ni l’état, ni les documents, ni la propriété du bateau. Nous recommandons une expertise professionnelle et la vérification des documents avant tout paiement.` },
    { t: 'h2', x: `10. Partenaires vérifiés` },
    { t: 'p', x: `Le badge vérifié indique que nous avons examiné les documents du partenaire et qu’ils étaient en règle au moment de l’examen. Ce n’est pas une garantie de qualité ni d’adéquation du service à vos attentes.` },
    { t: 'h2', x: `11. Sécurité et responsabilités` },
    { t: 'h3', x: `Le partenaire` },
    { t: 'ul', x: [
      `Exécute le service tel qu’annoncé.`,
      `Maintient le bateau et ses documents à jour, un pilote habilité, les équipements de sécurité et l’assurance lorsqu’elle est exigée.`,
      `Respecte les règles de l’Autorité maritime.`
    ] },
    { t: 'h3', x: `Vous` },
    { t: 'ul', x: [
      `Suivez les consignes de sécurité du partenaire et de l’équipage, respectez la capacité maximale et portez un gilet lorsque cela est demandé.`,
      `Présentez-vous à l’heure et au lieu convenus et utilisez la plateforme de bonne foi.`
    ] },
    { t: 'h3', x: `Boat Net` },
    { t: 'p', x: `Vérifie les documents des partenaires avant de débloquer les versements, offre un paiement protégé, un support et une médiation dans l’application, et répond dans les limites du Code de défense du consommateur brésilien.` },
    { t: 'h2', x: `12. Contenu, signalements et blocage` },
    { t: 'p', x: `Celui qui publie des annonces, des photos et des messages en est responsable. Un contenu faux, illégal, offensant ou trompeur peut être supprimé et le compte suspendu. Vous pouvez <strong>signaler</strong> des annonces et des messages et <strong>bloquer</strong> des utilisateurs directement dans l’application ; nous examinons les signalements et prenons des mesures.` },
    { t: 'h2', x: `13. Ce qui est interdit` },
    { t: 'p', x: `Utiliser l’application à des fins de fraude ; publier de fausses informations ; régler en dehors de la plateforme des commandes commencées dans l’application ; harceler ou offenser autrui ; extraire des données de manière automatisée ; enfreindre la loi ou les droits de tiers.` },
    { t: 'h2', x: `14. Support et réclamations` },
    { t: 'p', x: `Le support est assuré dans la <strong>messagerie Support</strong> de l’application (Profil → Support) et par e-mail à <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Nous répondons sous 5 jours. Voir la page <a href="./suporte">Assistance</a>.` },
    { t: 'h2', x: `15. Clôturer votre compte` },
    { t: 'p', x: `Vous pouvez demander la suppression de votre compte à tout moment dans <strong>Profil → Confidentialité → Demander la suppression du compte</strong> (« Solicitar exclusão da conta »), après avoir terminé ou annulé les commandes en cours. Voir <a href="./excluir-conta">Supprimer mon compte</a>.` },
    { t: 'h2', x: `16. Disponibilité` },
    { t: 'p', x: `Nous faisons en sorte que la plateforme reste disponible, mais elle peut être indisponible en raison de maintenance, de pannes techniques ou d’événements indépendants de notre volonté.` },
    { t: 'h2', x: `17. Modifications` },
    { t: 'p', x: `Nous pouvons mettre à jour ces Conditions. Les changements importants seront annoncés dans l’application au moins 15 jours à l’avance.` },
    { t: 'h2', x: `18. Droit applicable et juridiction` },
    { t: 'p', x: `Le droit brésilien s’applique. Les tribunaux de São Paulo/SP sont compétents, sans préjudice du droit du consommateur d’agir devant le tribunal de son domicile.` },
    { t: 'h2', x: `19. Contact` },
    { t: 'p', x: `${COMPANY_NAME} · CNPJ ${COMPANY_CNPJ}<br>${COMPANY_ADDRESS}<br><a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}

const partnerTerms: LegalDoc = {
  slug: 'parceiros',
  title: `Conditions Partenaires`,
  intro: `Conditions applicables aux marinas, organisateurs de sorties, loueurs, prestataires de services nautiques et vendeurs qui proposent leurs services via Boat Net. L’acceptation se fait dans l’application, lors de l’inscription en tant que partenaire.`,
  seoTitle: `Conditions Partenaires | Boat Net`,
  seoDescription: `Règles pour les partenaires Boat Net : exigences, annonces, commission de 10 % et 1 %, versements, annulations, factures et responsabilités.`,
  blocks: [
    { t: 'h2', x: `1. Parties et objet` },
    { t: 'p', x: `Les présentes Conditions sont conclues entre ${COMPANY_NAME}, CNPJ ${COMPANY_CNPJ} (« Boat Net ») et le partenaire identifié lors de l’inscription (« Partenaire »). L’objet est l’<strong>intermédiation rémunérée</strong> : Boat Net promeut les offres du Partenaire, reçoit les commandes et les paiements des clients et reverse les montants au Partenaire. Le Partenaire exécute le service et en est responsable. Ces Conditions complètent les <a href="./termos">Conditions d’utilisation</a>.` },
    { t: 'h2', x: `2. Exigences pour le Partenaire` },
    { t: 'ul', x: [
      `CNPJ ou MEI actif, avec une activité compatible.`,
      `Bateaux immatriculés auprès de la Capitainerie, documents à jour, pilote habilité, équipements de sécurité et assurance lorsqu’elle est exigée.`,
      `Inscription au Cadastur (ministère du Tourisme brésilien) lorsque l’activité l’exige (sorties et tourisme).`,
      `Compte bancaire ou clé Pix au nom du Partenaire lui-même pour recevoir les versements.`,
      `Maintenir tout ce qui précède valide pendant le partenariat et informer Boat Net de tout changement.`
    ] },
    { t: 'h2', x: `3. Annonces, prix et disponibilité` },
    { t: 'ul', x: [
      `Le Partenaire fixe les prix, conditions et informations de l’annonce et garantit leur exactitude. Les éléments non inclus dans le prix doivent être décrits.`,
      `Le Partenaire doit accepter ou refuser chaque demande rapidement et refuser lorsqu’il n’est pas disponible.`,
      `Boat Net peut réviser, suspendre ou supprimer des annonces et suspendre des comptes en cas d’informations fausses, de signalement fondé, de plaintes répétées ou de violation des présentes Conditions.`
    ] },
    { t: 'h2', x: `4. Commission` },
    { t: 'ul', x: [
      `<strong>10 %</strong> du montant de chaque commande de location, sortie, tourisme, service ou place de port payée via l’application. Les frais du moyen de paiement sont inclus dans ces 10 %.`,
      `<strong>1 %</strong> du prix de vente d’un bateau vendu à un acheteur présenté par Boat Net, payé par le vendeur en dehors de l’application (Pix ou boleto, contre facture de Boat Net) dans les 5 jours ouvrables suivant la signature du contrat de vente. La commission est due même si l’affaire est conclue directement entre les parties dans les 12 mois suivant la présentation de l’acheteur par Boat Net (art. 725 et 727 du Code civil brésilien). Le Partenaire doit indiquer dans l’application « Affaire conclue » ou « Non conclue ».`
    ] },
    { t: 'h2', x: `5. Versements` },
    { t: 'ul', x: [
      `Le montant de la commande, déduction faite de la commission, devient disponible <strong>7 jours après</strong> que la commande a été marquée comme Terminée, en l’absence de remboursement ou de litige en cours. D’ici là, il apparaît dans le tableau de bord comme « À recevoir ».`,
      `Le versement est effectué dans les <strong>30 jours</strong> suivant la fin du service, par virement sur le compte du Partenaire.`,
      `En cas d’annulation tardive par le client (remboursement de 50 % ou aucun remboursement), le montant retenu est versé au Partenaire, déduction faite de la commission, selon les mêmes règles.`
    ] },
    { t: 'h2', x: `6. Annulations par le Partenaire` },
    { t: 'ul', x: [
      `Si le Partenaire annule une commande payée pour des raisons qui lui sont propres (indisponibilité, problème sur le bateau, désistement), le client est remboursé à 100 % et les frais du moyen de paiement de cette transaction peuvent être déduits des versements futurs.`,
      `Une annulation pour mauvais temps ou sur ordre de l’Autorité maritime n’entraîne aucune déduction.`,
      `Des annulations répétées peuvent entraîner la suspension du compte.`
    ] },
    { t: 'h2', x: `7. Factures et impôts` },
    { t: 'p', x: `Le Partenaire émet la facture du service au client pour le montant total de la commande. Boat Net n’émet de facture que pour sa commission. Chaque partie est responsable de ses propres impôts.` },
    { t: 'h2', x: `8. Responsabilité et droit de recours` },
    { t: 'p', x: `Le Partenaire est responsable de l’exécution du service, de la sécurité à bord et des dommages causés aux clients ou aux tiers. Si Boat Net est condamnée ou doit indemniser quelqu’un en raison d’une défaillance du Partenaire, le Partenaire remboursera Boat Net, qui pourra déduire le montant des versements futurs.` },
    { t: 'h2', x: `9. Conduite` },
    { t: 'p', x: `Il est interdit de régler en dehors de l’application des commandes commencées dans l’application, de demander les données de carte du client, de publier un contenu faux ou appartenant à des tiers sans autorisation, de discriminer des clients et d’enfreindre les règles de sécurité.` },
    { t: 'h2', x: `10. Données personnelles` },
    { t: 'p', x: `Le Partenaire utilise les données des clients (nom, contact et détails de la commande) uniquement pour exécuter la commande, ne les partage pas avec des tiers et ne les utilise pas à des fins marketing sans le consentement du client.` },
    { t: 'h2', x: `11. Durée et résiliation` },
    { t: 'p', x: `Durée indéterminée. Chaque partie peut mettre fin au partenariat via l’application ou par e-mail, les obligations relatives aux commandes déjà confirmées et les commissions dues restant applicables.` },
    { t: 'h2', x: `12. Modifications et juridiction` },
    { t: 'p', x: `Boat Net peut mettre à jour ces Conditions avec un préavis de 15 jours. Les tribunaux de São Paulo/SP sont compétents.` },
    { t: 'h2', x: `13. Contact` },
    { t: 'p', x: `<a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}


const assistance: LegalDoc = {
  slug: 'suporte',
  title: 'Assistance',
  intro: 'L’assistance Boat Net se fait dans l’application, où nous disposons de l’historique de votre commande et de votre compte. L’aide est ainsi plus rapide et plus précise.',
  seoTitle: 'Assistance | Boat Net',
  seoDescription: 'Comment contacter Boat Net : assistance dans l’application, e-mail de contact et réponses aux questions fréquentes.',
  blocks: [
    { t: 'h2', x: 'Dans l’application' },
    { t: 'p', x: '<strong>Assistance générale :</strong> Profil → Assistance → Nouvelle conversation.' },
    { t: 'p', x: '<strong>À propos d’une commande précise :</strong> ouvrez la commande et appuyez sur Assistance. La conversation arrive déjà rattachée à la commande, avec tout le contexte.' },

    { t: 'h2', x: 'Par e-mail' },
    { t: 'p', x: `Si vous ne pouvez pas accéder à l’application, écrivez à <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Nous répondons sous 2 jours ouvrés.` },

    { t: 'h2', x: 'Confidentialité et données personnelles' },
    { t: 'p', x: `Les demandes relatives à vos données — accès, rectification, suppression, portabilité — doivent être adressées à <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Nous répondons sous 15 jours, conformément à la loi brésilienne sur la protection des données.` },

    { t: 'h2', x: 'Partenariats' },
    { t: 'p', x: 'Si vous gérez une marina, organisez des sorties, vendez des bateaux ou fournissez des services nautiques, utilisez le formulaire de partenariat sur la page d’accueil. Le formulaire du site est exclusivement réservé aux nouveaux partenariats — ce n’est pas un canal de service client.' },

    { t: 'h2', x: 'Questions fréquentes' },
    { t: 'h3', x: 'Je n’arrive pas à me connecter à mon compte.' },
    { t: 'p', x: 'Utilisez « Mot de passe oublié » sur l’écran de connexion. Si l’e-mail n’arrive pas en quelques minutes, vérifiez vos spams. Si le problème persiste, écrivez à l’adresse ci-dessus en indiquant votre e-mail enregistré.' },
    { t: 'h3', x: 'Mon paiement a été refusé.' },
    { t: 'p', x: 'Vérifiez les données de la carte, le plafond disponible et si votre banque a bloqué la transaction par sécurité. Si le problème persiste, contactez-nous via le chat de l’application.' },
    { t: 'h3', x: 'Je veux annuler une commande.' },
    { t: 'p', x: 'Ouvrez la commande dans l’application et choisissez annuler. Les conditions dépendent de la politique indiquée dans l’offre au moment de la réservation.' },
    { t: 'h3', x: 'Le service n’était pas conforme à l’annonce.' },
    { t: 'p', x: 'Ouvrez une conversation d’assistance depuis la commande elle-même. Nous assurerons la médiation avec le partenaire, avec accès à l’historique.' },
    { t: 'h3', x: 'Je n’ai pas reçu mon remboursement.' },
    { t: 'p', x: 'Les remboursements approuvés reviennent sur le moyen de paiement d’origine. Le délai dépend de l’émetteur de la carte et prend généralement de 5 à 30 jours. Passé ce délai, contactez-nous.' },
    { t: 'h3', x: 'Je veux supprimer mon compte.' },
    { t: 'p', x: 'Voir <a href="./excluir-conta">Supprimer mon compte</a>.' },

    { t: 'h2', x: 'Adresse' },
    { t: 'p', x: `${COMPANY_NAME}<br>${COMPANY_ADDRESS}<br>Brésil` }
  ]
}

const supprimerCompte: LegalDoc = {
  slug: 'excluir-conta',
  title: 'Supprimer mon compte',
  intro: 'Vous pouvez supprimer votre compte Boat Net à tout moment, directement dans l’application, sans avoir à nous contacter.',
  seoTitle: 'Comment supprimer votre compte | Boat Net',
  seoDescription: 'Marche à suivre pour supprimer votre compte Boat Net, ce qui est effacé, ce que la loi impose de conserver et pour combien de temps.',
  blocks: [
    { t: 'h2', x: 'Dans l’application' },
    { t: 'ol', x: [
      'Ouvrez l’application Boat Net.',
      'Touchez <strong>Profil</strong>.',
      'Touchez <strong>Confidentialité</strong>.',
      'Touchez <strong>Demander la suppression du compte</strong> (« Solicitar exclusão da conta »).',
      'Confirmez la demande.'
    ] },
    { t: 'p', x: 'La demande est enregistrée immédiatement et traitée sous 30 jours.' },

    { t: 'h2', x: 'Si vous n’avez plus accès à l’application' },
    { t: 'p', x: `Écrivez à <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a> depuis votre adresse e-mail enregistrée en demandant la suppression du compte.` },
    { t: 'p', x: 'Nous pouvons demander des informations complémentaires pour confirmer votre identité avant de poursuivre. C’est une protection contre les demandes de suppression émanant de tiers. Nous répondons sous 15 jours.' },

    { t: 'h2', x: 'Ce qui est effacé' },
    { t: 'ul', x: [
      'Données du compte : nom, e-mail, téléphone et ville.',
      'Photo de profil.',
      'Préférences et réglages.',
      'Liste de favoris.',
      'Documents de vérification.',
      'Historique des conversations d’assistance.',
      'Annonces publiées, si vous êtes partenaire.'
    ] },

    { t: 'h2', x: 'Ce que nous devons conserver, et pourquoi' },
    { t: 'p', x: 'Certaines données ne peuvent pas être effacées immédiatement car la loi impose de les conserver :' },
    { t: 'table', head: ['Donnée', 'Durée', 'Fondement'], rows: [
      ['Enregistrements de transactions et factures', '5 ans', 'Législation fiscale et Code de la consommation brésilien'],
      ['Journaux d’accès à l’application', '6 mois', 'Cadre civil brésilien de l’Internet (loi 12.965/2014)'],
      ['Données liées à un litige en cours', 'Jusqu’à sa résolution', 'Exercice régulier de droits en justice']
    ] },
    { t: 'p', x: 'Ces données sont conservées en accès restreint, utilisées uniquement pour satisfaire l’obligation légale, et supprimées à l’expiration du délai.' },

    { t: 'h2', x: 'Avant de supprimer' },
    { t: 'ul', x: [
      '<strong>Les commandes en cours</strong> doivent d’abord être finalisées ou annulées.',
      '<strong>Les remboursements en attente</strong> doivent être réglés au préalable, sans quoi vous pourriez avoir des difficultés à les percevoir.',
      '<strong>Partenaires :</strong> les montants encore « À recevoir » continuent d’être versés selon les Conditions Partenaires.',
      '<strong>La suppression est définitive.</strong> Le compte ne peut pas être récupéré ensuite. Pour revenir, il faudra créer un nouveau compte.'
    ] },

    { t: 'h2', x: 'Vous voulez seulement arrêter les notifications ?' },
    { t: 'p', x: 'Il n’est pas nécessaire de supprimer votre compte. Dans Profil → Notifications, vous pouvez désactiver chaque type d’alerte séparément.' },

    { t: 'h2', x: 'Questions' },
    { t: 'p', x: `<a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}

export const fr: LegalBundle = {
  chrome: {
    heading: 'Légal',
    items: {
      privacidade: 'Politique de confidentialité',
      termos: 'Conditions d’utilisation',
      suporte: 'Assistance',
      'excluir-conta': 'Supprimer mon compte',
      parceiros: 'Conditions Partenaires'
    },
    back: 'Retour à l’accueil',
    updatedLabel: 'Dernière mise à jour',
    updatedDate: '5 décembre 2026',
    prevailNotice:
      'Boat Net opère au Brésil. Cette traduction est fournie à titre de commodité ; en cas de divergence, la version portugaise prévaut.',
    rights: 'Tous droits réservés.'
  },
  docs: { privacidade: confidentialite, termos: conditions, suporte: assistance, 'excluir-conta': supprimerCompte, parceiros: partnerTerms }
}
