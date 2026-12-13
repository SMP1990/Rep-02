// DNS Leak Test, Spanish.
import type { Strings } from './en';

export const es: Strings = {
  title: 'Test de fugas de DNS',
  subtitle: 'Descubre qué servidores DNS usa realmente tu dispositivo y comprueba si tu VPN filtra tus consultas DNS. Gratis y sin registro.',

  start: 'Iniciar el test',
  again: 'Repetir el test',
  running: 'Probando…',
  progress: 'Enviando {n} de {total} consultas de prueba…',
  reading: 'Leyendo los resultados…',
  intro: 'El test hace 50 consultas de nombres aleatorios y muestra qué servidores DNS las pidieron. Tarda unos 10 segundos.',

  errRateLimit: 'Demasiados tests en poco tiempo. Espera un minuto y vuelve a intentarlo.',
  errBusy: 'El test está ocupado ahora mismo. Inténtalo de nuevo en unos segundos.',
  errFailed: 'El servicio de prueba no responde. Inténtalo de nuevo en un momento.',
  errNetwork: 'No se pudo conectar con nuestro servidor. Revisa tu conexión a internet y vuelve a intentarlo.',

  verdictSame: 'No se encontraron fugas de DNS',
  verdictSameDesc: 'Todas tus consultas DNS pasan por la misma red que tu conexión a internet ({list}). Si hay una VPN activa, tu DNS se queda dentro de ella.',
  verdictOther: 'Tu DNS va a otra red',
  verdictOtherDesc: 'Tus consultas DNS las responde {list}, no la red de tu dirección IP. Si hay una VPN activa, es una fuga de DNS. Sin VPN es normal: es el servidor de tu proveedor de internet o de un servicio DNS público.',
  verdictNone: 'No se encontraron servidores DNS',
  verdictNoneDesc: 'Ninguna consulta de prueba llegó al servidor de prueba. Puede que una extensión del navegador, un bloqueador de anuncios o un cortafuegos las haya bloqueado. Inténtalo de nuevo.',

  ipTitle: 'Tu dirección IP pública',
  dnsTitle: 'Servidores DNS que respondieron',
  dnsCount: '{n} encontrados',
  colIp: 'Dirección IP',
  colIsp: 'Red (ISP)',
  colLocation: 'Ubicación',
  yourNetwork: 'Tu red',
  otherNetwork: 'Otra red',
  poweredBy: 'DNS lookups powered by bash.ws',

  howTitle: 'Cómo comprobar si tu VPN tiene fugas de DNS',
  step1Title: 'Activa tu VPN',
  step1Desc: 'Conecta tu VPN como siempre. También puedes hacer el test una vez sin VPN para ver los servidores DNS de tu proveedor de internet.',
  step2Title: 'Inicia el test',
  step2Desc: 'Tu navegador busca 50 nombres aleatorios. Solo tus servidores DNS pueden verlos, así el test sabe qué servidores usas realmente.',
  step3Title: 'Lee el resultado',
  step3Desc: 'Si con la VPN activa los servidores DNS son de tu proveedor de internet, tu DNS tiene fugas. Activa la protección contra fugas de DNS de tu VPN y repite el test.',
  faqTitle: 'Preguntas frecuentes',
  faq1Q: '¿Qué es una fuga de DNS?',
  faq1A: 'Cada web que abres empieza con una consulta DNS que convierte su nombre en una dirección. Con una VPN, estas consultas deberían pasar por la VPN. Hay una fuga de DNS cuando van a tu proveedor de internet, que así puede ver qué webs visitas aunque la VPN esté activa.',
  faq2Q: '¿Cómo funciona este test?',
  faq2A: 'Tu navegador pide 50 nombres aleatorios que nadie más pide. Los servidores DNS de tu dispositivo los consultan en un servidor de prueba, que anota sus direcciones. Luego mostramos esos servidores con su red y su ubicación.',
  faq3Q: 'Veo Google, Cloudflare u otra empresa. ¿Es una fuga?',
  faq3A: 'No por sí solo. Muchos dispositivos, routers y VPN usan servicios DNS públicos. Es una fuga cuando la VPN está activa y los servidores son de tu propio proveedor de internet, o de un servicio DNS que la VPN no eligió.',
  faq4Q: '¿Cómo soluciono una fuga de DNS?',
  faq4A: 'Activa "DNS leak protection" (o "use VPN DNS") en la app de tu VPN, desactiva el "DNS seguro" o un DNS personalizado en el navegador si la VPN debe encargarse del DNS y, en Windows, desactiva "smart multi-homed name resolution". Después repite el test.',
  faq5Q: '¿El test es privado?',
  faq5A: 'No se guarda nada en nuestro servidor. Las consultas de prueba van al servicio de prueba gratuito bash.ws, que ve tu dirección IP y tus servidores DNS para crear el resultado. Para proteger el servicio, cada visitante puede iniciar 5 tests por minuto.',

  moreTools: 'Más herramientas gratis',
};
