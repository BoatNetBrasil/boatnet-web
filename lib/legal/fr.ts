import { pt } from './pt'
import type { LegalBundle, LegalDoc } from './types'
import { COMPANY_ADDRESS, COMPANY_NAME, LEGAL_EMAIL } from './types'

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
  title: 'Conditions d’utilisation',
  intro:
    'En utilisant l’application ou le site Boat Net, vous acceptez ces Conditions. Elles expliquent ce que fait la plateforme, de quoi chaque partie est responsable, et comment fonctionnent les commandes, les paiements et les annulations.',
  seoTitle: 'Conditions d’utilisation | Boat Net',
  seoDescription: 'Conditions de la plateforme Boat Net : intermédiation, commandes, paiements, annulation et responsabilités.',
  blocks: [
    { t: 'h2', x: '1. Ce qu’est Boat Net' },
    { t: 'p', x: `Boat Net est une <strong>plateforme d’intermédiation</strong> exploitée par ${COMPANY_NAME}. Nous mettons en relation des personnes intéressées par des bateaux, des sorties, des services nautiques et des places de port avec des partenaires qui proposent ces produits et services.` },
    { t: 'note', x: 'Boat Net n’est pas propriétaire des bateaux, n’exploite pas de sorties et n’exécute pas de services nautiques. C’est le partenaire qui fournit la prestation. Boat Net fournit l’environnement numérique, le processus de vérification, le moyen de paiement et l’assistance.' },

    { t: 'h2', x: '2. Qui peut l’utiliser' },
    { t: 'p', x: 'Vous devez avoir 18 ans ou plus et la pleine capacité juridique. Les partenaires doivent disposer d’une immatriculation d’entreprise active ou d’une licence professionnelle compatible avec l’activité proposée, ainsi que des licences exigées par la législation maritime brésilienne.' },

    { t: 'h2', x: '3. Votre compte' },
    { t: 'p', x: 'Vous êtes responsable de la sécurité de vos identifiants et de toute activité effectuée depuis votre compte. Fournissez des informations exactes et tenez-les à jour.' },
    { t: 'p', x: 'Nous pouvons suspendre ou clôturer les comptes comportant de fausses informations, des signes d’usage frauduleux ou une violation de ces Conditions.' },

    { t: 'h2', x: '4. Partenaires vérifiés' },
    { t: 'p', x: 'Le badge de partenaire vérifié signifie que nous avons examiné les documents fournis par le partenaire et qu’ils étaient en règle au moment de l’examen.' },
    { t: 'note', x: 'La vérification confirme l’identité et la conformité documentaire. Elle ne garantit ni la qualité, ni la disponibilité, ni l’adéquation du service à vos attentes.' },

    { t: 'h2', x: '5. Comment fonctionne une commande' },
    { t: 'ol', x: [
      'Vous choisissez une offre et passez une commande.',
      'Le partenaire accepte ou refuse.',
      'Une fois acceptée, le paiement est traité.',
      'Le service est exécuté selon les conditions indiquées dans l’offre.',
      'Une fois exécuté, la commande est clôturée.'
    ] },
    { t: 'p', x: 'Les conditions propres à chaque offre — date, horaire, durée, éléments inclus, nombre de personnes, point de rendez-vous et règles d’annulation — sont fixées par le partenaire et affichées avant votre confirmation.' },

    { t: 'h2', x: '6. Paiements' },
    { t: 'p', x: 'Les paiements sont traités par <strong>Stripe</strong>. Boat Net ne conserve pas les données complètes de carte.' },
    { t: 'p', x: 'En confirmant une commande, vous autorisez le prélèvement du montant total affiché. Dans certains parcours, le montant est autorisé au moment de la commande et capturé seulement lorsque le partenaire confirme la prestation.' },
    { t: 'p', x: 'Les moyens de paiement acceptés sont indiqués dans l’application et peuvent varier selon le type de service.' },

    { t: 'h2', x: '7. Rémunération de Boat Net' },
    { t: 'p', x: 'Boat Net perçoit des <strong>frais d’intermédiation</strong> sur les transactions réalisées via la plateforme. Le pourcentage varie selon le type de service, la catégorie de l’offre et les conditions convenues avec chaque partenaire.' },
    { t: 'note', x: 'Le montant exact que vous payez est toujours affiché de façon détaillée avant la confirmation de la commande. Vous n’êtes jamais facturé d’un montant que vous n’avez pas vu et confirmé au préalable.' },
    { t: 'p', x: 'Pour les partenaires, les conditions commerciales applicables — pourcentages, délais de reversement et éventuels frais fixes — figurent dans le contrat de partenariat signé avec Boat Net.' },

    { t: 'h2', x: '8. Annulation et remboursement' },
    { t: 'p', x: 'Les règles d’annulation de chaque offre sont fixées par le partenaire et indiquées avant la réservation. Lisez-les avant de confirmer.' },
    { t: 'h3', x: 'Droit de rétractation' },
    { t: 'p', x: 'Conformément à l’article 49 du Code de la consommation brésilien, vous pouvez renoncer à la réservation dans un délai de 7 jours calendaires à compter de l’achat, à condition que le service n’ait pas encore été fourni.' },
    { t: 'h3', x: 'Remboursements' },
    { t: 'p', x: 'Les remboursements approuvés sont effectués sur le moyen de paiement d’origine. Le délai de crédit dépend de l’émetteur de la carte et échappe au contrôle de Boat Net.' },
    { t: 'h3', x: 'Absence' },
    { t: 'p', x: 'En cas d’absence de l’une des parties au lieu et à l’heure convenus, les conditions indiquées dans l’offre au moment de la réservation s’appliquent.' },
    { t: 'h3', x: 'Annulation par le partenaire' },
    { t: 'p', x: 'Si le partenaire annule un service déjà payé, vous avez droit au remboursement intégral du montant versé, sans préjudice des autres droits prévus par la loi.' },

    { t: 'h2', x: '9. Litiges' },
    { t: 'p', x: 'Si quelque chose ne se déroule pas comme convenu, ouvrez une conversation d’assistance depuis la commande elle-même dans l’application. Boat Net interviendra comme médiateur entre vous et le partenaire, avec accès à l’historique.' },
    { t: 'p', x: 'La médiation de Boat Net ne prive pas de votre droit de saisir les organismes de protection des consommateurs ou les tribunaux.' },

    { t: 'h2', x: '10. Responsabilités' },
    { t: 'h3', x: 'De Boat Net' },
    { t: 'ul', x: [
      'Maintenir la plateforme disponible et fonctionnelle.',
      'Traiter les paiements en toute sécurité.',
      'Vérifier les documents fournis par les partenaires.',
      'Fournir l’assistance et assurer la médiation des litiges.',
      'Traiter vos données conformément à la Politique de confidentialité.'
    ] },
    { t: 'h3', x: 'Du partenaire' },
    { t: 'ul', x: [
      'Fournir le service tel qu’annoncé.',
      'Tenir à jour les documents, licences et assurances exigés par la législation maritime.',
      'Garantir des conditions adéquates de sécurité et d’entretien des bateaux et équipements.',
      'Respecter les règles de l’autorité maritime.',
      'Fournir des informations exactes dans les annonces.'
    ] },
    { t: 'h3', x: 'La vôtre' },
    { t: 'ul', x: [
      'Fournir des informations exactes.',
      'Vous présenter au lieu et à l’heure convenus.',
      'Suivre les consignes de sécurité du partenaire et de l’équipage.',
      'Utiliser la plateforme de bonne foi et conformément à la loi.'
    ] },
    { t: 'p', x: 'Boat Net n’est pas responsable des dommages résultant de l’exécution du service par le partenaire, sauf dans les cas de responsabilité prévus par la loi, notamment le Code de la consommation, et sans préjudice de la médiation des litiges.' },

    { t: 'h2', x: '11. Contenu publié' },
    { t: 'p', x: 'Les partenaires sont responsables du contenu de leurs annonces. En publiant, le partenaire déclare détenir les droits sur les images et informations et autorise Boat Net à les afficher sur la plateforme et dans ses supports de communication.' },
    { t: 'p', x: 'Nous pouvons retirer, sans préavis, tout contenu illicite, trompeur, offensant, portant atteinte aux droits de tiers ou contraire à ces Conditions.' },

    { t: 'h2', x: '12. Usage abusif' },
    { t: 'p', x: 'Il est interdit d’utiliser la plateforme pour : contourner le processus de paiement, réserver hors plateforme des services découverts par son intermédiaire, publier de fausses informations, discriminer, harceler d’autres utilisateurs, extraire des données de façon automatisée ou tenter de compromettre la sécurité du système.' },

    { t: 'h2', x: '13. Assistance' },
    { t: 'p', x: 'L’assistance Boat Net se fait <strong>dans l’application</strong>, via notre propre chat, qui conserve le contexte et l’historique de votre parcours. Voir la page <a href="./suporte">Assistance</a>.' },

    { t: 'h2', x: '14. Clôture du compte' },
    { t: 'p', x: 'Vous pouvez clôturer votre compte à tout moment dans l’application. Les commandes en cours doivent d’abord être finalisées ou annulées. Voir <a href="./excluir-conta">Supprimer mon compte</a>.' },
    { t: 'p', x: 'Nous pouvons clôturer les comptes qui enfreignent ces Conditions, avec préavis lorsque cela est possible.' },

    { t: 'h2', x: '15. Disponibilité' },
    { t: 'p', x: 'Nous œuvrons à maintenir la plateforme disponible, mais elle peut être indisponible pour maintenance, défaillance technique ou événement hors de notre contrôle. Nous ne garantissons pas une disponibilité ininterrompue.' },

    { t: 'h2', x: '16. Modifications de ces Conditions' },
    { t: 'p', x: 'Nous pouvons modifier ces Conditions. Les changements importants seront communiqués au moins 15 jours à l’avance dans l’application ou par e-mail. La poursuite de l’utilisation après ce délai vaut acceptation de la nouvelle version.' },

    { t: 'h2', x: '17. Droit applicable et juridiction' },
    { t: 'p', x: 'Ces Conditions sont régies par le droit brésilien. Le for de la comarca de São Paulo/SP est désigné pour trancher les litiges, sans préjudice du droit du consommateur d’agir devant le tribunal de son domicile.' },

    { t: 'h2', x: '18. Contact' },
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
      'Appuyez sur <strong>Profil</strong>.',
      'Appuyez sur <strong>Réglages</strong>.',
      'Appuyez sur <strong>Supprimer le compte</strong>.',
      'Confirmez la suppression.'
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
      '<strong>Le solde du portefeuille</strong>, le cas échéant, doit être retiré au préalable.',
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
    updatedDate: '2 août 2026',
    prevailNotice:
      'Boat Net opère au Brésil. Cette traduction est fournie à titre de commodité ; en cas de divergence, la version portugaise prévaut.',
    rights: 'Tous droits réservés.'
  },
  docs: { privacidade: confidentialite, termos: conditions, suporte: assistance, 'excluir-conta': supprimerCompte, parceiros: pt.docs.parceiros }
}
