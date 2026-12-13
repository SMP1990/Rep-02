// DNS Leak Test, German.
import type { Strings } from './en';

export const de: Strings = {
  title: 'DNS-Leak-Test',
  subtitle: 'Sehen Sie, welche DNS-Server Ihr Gerät wirklich nutzt, und prüfen Sie, ob Ihr VPN Ihre DNS-Anfragen durchsickern lässt. Kostenlos, ohne Anmeldung.',

  start: 'Test starten',
  again: 'Erneut testen',
  running: 'Test läuft…',
  progress: 'Sende {n} von {total} Testabfragen…',
  reading: 'Ergebnisse werden gelesen…',
  intro: 'Der Test fragt 50 zufällige Namen ab und zeigt, welche DNS-Server sie angefragt haben. Er dauert etwa 10 Sekunden.',

  errRateLimit: 'Zu viele Tests in kurzer Zeit. Bitte warten Sie eine Minute und versuchen Sie es erneut.',
  errBusy: 'Der Test ist gerade ausgelastet. Bitte versuchen Sie es in ein paar Sekunden erneut.',
  errFailed: 'Der Testdienst antwortet nicht. Bitte versuchen Sie es gleich noch einmal.',
  errNetwork: 'Unser Server ist nicht erreichbar. Prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.',

  verdictSame: 'Kein DNS-Leak gefunden',
  verdictSameDesc: 'Alle Ihre DNS-Anfragen laufen über dasselbe Netz wie Ihre Internetverbindung ({list}). Ist ein VPN aktiv, bleibt Ihr DNS darin.',
  verdictOther: 'Ihr DNS geht in ein anderes Netz',
  verdictOtherDesc: 'Ihre DNS-Anfragen beantwortet {list}, nicht das Netz Ihrer IP-Adresse. Ist ein VPN aktiv, ist das ein DNS-Leak. Ohne VPN ist das normal: Es ist der Server Ihres Internetanbieters oder eines öffentlichen DNS-Dienstes.',
  verdictNone: 'Keine DNS-Server gefunden',
  verdictNoneDesc: 'Keine Testabfrage hat den Testserver erreicht. Eine Browsererweiterung, ein Werbeblocker oder eine Firewall hat sie vielleicht blockiert. Bitte versuchen Sie es erneut.',

  ipTitle: 'Ihre öffentliche IP-Adresse',
  dnsTitle: 'DNS-Server, die geantwortet haben',
  dnsCount: '{n} gefunden',
  colIp: 'IP-Adresse',
  colIsp: 'Netz (ISP)',
  colLocation: 'Standort',
  yourNetwork: 'Ihr Netz',
  otherNetwork: 'Anderes Netz',
  poweredBy: 'DNS lookups powered by bash.ws',

  howTitle: 'So testen Sie Ihr VPN auf DNS-Leaks',
  step1Title: 'VPN einschalten',
  step1Desc: 'Verbinden Sie Ihr VPN wie gewohnt. Sie können den Test auch einmal ohne VPN machen, um die DNS-Server Ihres Internetanbieters zu sehen.',
  step2Title: 'Test starten',
  step2Desc: 'Ihr Browser fragt 50 zufällige Namen ab. Nur Ihre DNS-Server sehen sie, so erkennt der Test, welche Server Sie wirklich nutzen.',
  step3Title: 'Ergebnis lesen',
  step3Desc: 'Gehören die DNS-Server bei aktivem VPN Ihrem Internetanbieter, hat Ihr DNS ein Leak. Schalten Sie den DNS-Leak-Schutz Ihres VPN ein und testen Sie erneut.',
  faqTitle: 'Häufige Fragen',
  faq1Q: 'Was ist ein DNS-Leak?',
  faq1A: 'Jede Website, die Sie öffnen, beginnt mit einer DNS-Abfrage, die ihren Namen in eine Adresse umwandelt. Mit einem VPN sollten diese Abfragen durch das VPN laufen. Ein DNS-Leak liegt vor, wenn sie stattdessen an Ihren Internetanbieter gehen. Er kann dann sehen, welche Websites Sie besuchen, obwohl das VPN aktiv ist.',
  faq2Q: 'Wie funktioniert dieser Test?',
  faq2A: 'Ihr Browser fragt 50 zufällige Namen an, die sonst niemand anfragt. Die DNS-Server Ihres Geräts fragen sie bei einem Testserver nach, der ihre Adressen notiert. Danach zeigen wir diese Server mit Netz und Standort.',
  faq3Q: 'Ich sehe Google, Cloudflare oder eine andere Firma. Ist das ein Leak?',
  faq3A: 'Nicht von selbst. Viele Geräte, Router und VPNs nutzen öffentliche DNS-Dienste. Ein Leak ist es, wenn das VPN aktiv ist und die Server Ihrem eigenen Internetanbieter gehören oder einem DNS-Dienst, den das VPN nicht gewählt hat.',
  faq4Q: 'Wie behebe ich ein DNS-Leak?',
  faq4A: 'Schalten Sie in Ihrer VPN-App "DNS leak protection" (oder "use VPN DNS") ein, schalten Sie im Browser "sicheres DNS" oder ein eigenes DNS aus, wenn das VPN das DNS übernehmen soll, und schalten Sie unter Windows "smart multi-homed name resolution" aus. Testen Sie danach erneut.',
  faq5Q: 'Ist der Test privat?',
  faq5A: 'Auf unserem Server wird nichts gespeichert. Die Testabfragen gehen an den kostenlosen Testdienst bash.ws, der Ihre IP-Adresse und Ihre DNS-Server sieht, um das Ergebnis zu erstellen. Zum Schutz des Dienstes kann jeder Besucher 5 Tests pro Minute starten.',

  moreTools: 'Weitere kostenlose Tools',
};
