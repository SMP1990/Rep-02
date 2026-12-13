// DNS Leak Test, French.
import type { Strings } from './en';

export const fr: Strings = {
  title: 'Test de fuite DNS',
  subtitle: 'Découvrez quels serveurs DNS votre appareil utilise vraiment et vérifiez si votre VPN laisse fuiter vos requêtes DNS. Gratuit, sans inscription.',

  start: 'Lancer le test',
  again: 'Refaire le test',
  running: 'Test en cours…',
  progress: 'Envoi de {n} requêtes de test sur {total}…',
  reading: 'Lecture des résultats…',
  intro: 'Le test effectue 50 recherches de noms aléatoires et montre quels serveurs DNS les ont demandés. Il dure environ 10 secondes.',

  errRateLimit: 'Trop de tests en peu de temps. Veuillez patienter une minute puis réessayer.',
  errBusy: 'Le test est occupé pour le moment. Réessayez dans quelques secondes.',
  errFailed: 'Le service de test ne répond pas. Réessayez dans un instant.',
  errNetwork: 'Impossible de joindre notre serveur. Vérifiez votre connexion internet et réessayez.',

  verdictSame: 'Aucune fuite DNS détectée',
  verdictSameDesc: 'Toutes vos requêtes DNS passent par le même réseau que votre connexion internet ({list}). Si un VPN est actif, votre DNS reste à l\'intérieur.',
  verdictOther: 'Votre DNS passe par un autre réseau',
  verdictOtherDesc: 'Vos requêtes DNS sont traitées par {list}, et non par le réseau de votre adresse IP. Si un VPN est actif, c\'est une fuite DNS. Sans VPN, c\'est normal : il s\'agit du serveur de votre fournisseur d\'accès ou d\'un service DNS public.',
  verdictNone: 'Aucun serveur DNS trouvé',
  verdictNoneDesc: 'Aucune requête de test n\'a atteint le serveur de test. Une extension du navigateur, un bloqueur de publicités ou un pare-feu les a peut-être bloquées. Veuillez réessayer.',

  ipTitle: 'Votre adresse IP publique',
  dnsTitle: 'Serveurs DNS qui ont répondu',
  dnsCount: '{n} trouvés',
  colIp: 'Adresse IP',
  colIsp: 'Réseau (FAI)',
  colLocation: 'Emplacement',
  yourNetwork: 'Votre réseau',
  otherNetwork: 'Autre réseau',
  poweredBy: 'DNS lookups powered by bash.ws',

  howTitle: 'Comment tester votre VPN contre les fuites DNS',
  step1Title: 'Activez votre VPN',
  step1Desc: 'Connectez votre VPN comme d\'habitude. Vous pouvez aussi faire le test une fois sans VPN pour voir les serveurs DNS de votre fournisseur d\'accès.',
  step2Title: 'Lancez le test',
  step2Desc: 'Votre navigateur recherche 50 noms aléatoires. Seuls vos serveurs DNS peuvent les voir : le test sait ainsi quels serveurs vous utilisez vraiment.',
  step3Title: 'Lisez le résultat',
  step3Desc: 'Si, VPN actif, les serveurs DNS appartiennent à votre fournisseur d\'accès, votre DNS fuit. Activez la protection contre les fuites DNS de votre VPN et refaites le test.',
  faqTitle: 'Questions fréquentes',
  faq1Q: 'Qu\'est-ce qu\'une fuite DNS ?',
  faq1A: 'Chaque site que vous ouvrez commence par une requête DNS qui transforme son nom en adresse. Avec un VPN, ces requêtes devraient passer par le VPN. Il y a fuite DNS lorsqu\'elles partent vers votre fournisseur d\'accès, qui peut alors voir les sites que vous visitez malgré le VPN.',
  faq2Q: 'Comment fonctionne ce test ?',
  faq2A: 'Votre navigateur demande 50 noms aléatoires que personne d\'autre ne demande. Les serveurs DNS de votre appareil les recherchent auprès d\'un serveur de test, qui note leurs adresses. Nous affichons ensuite ces serveurs avec leur réseau et leur emplacement.',
  faq3Q: 'Je vois Google, Cloudflare ou une autre entreprise. Est-ce une fuite ?',
  faq3A: 'Pas en soi. Beaucoup d\'appareils, de routeurs et de VPN utilisent des services DNS publics. C\'est une fuite lorsque le VPN est actif et que les serveurs appartiennent à votre propre fournisseur d\'accès, ou à un service DNS que le VPN n\'a pas choisi.',
  faq4Q: 'Comment corriger une fuite DNS ?',
  faq4A: 'Activez « DNS leak protection » (ou « use VPN DNS ») dans l\'application VPN, désactivez le « DNS sécurisé » ou un DNS personnalisé dans le navigateur si le VPN doit gérer le DNS et, sous Windows, désactivez « smart multi-homed name resolution ». Refaites ensuite le test.',
  faq5Q: 'Le test est-il privé ?',
  faq5A: 'Rien n\'est enregistré sur notre serveur. Les requêtes de test vont au service de test gratuit bash.ws, qui voit votre adresse IP et vos serveurs DNS pour établir le résultat. Pour protéger le service, chaque visiteur peut lancer 5 tests par minute.',

  moreTools: 'Plus d\'outils gratuits',
};
