// DNS Leak Test, Portuguese.
import type { Strings } from './en';

export const pt: Strings = {
  title: 'Teste de vazamento de DNS',
  subtitle: 'Veja quais servidores DNS o seu dispositivo realmente usa e verifique se a sua VPN vaza as suas consultas DNS. Grátis, sem cadastro.',

  start: 'Iniciar o teste',
  again: 'Testar de novo',
  running: 'Testando…',
  progress: 'Enviando {n} de {total} consultas de teste…',
  reading: 'Lendo os resultados…',
  intro: 'O teste faz 50 consultas de nomes aleatórios e mostra quais servidores DNS as pediram. Leva cerca de 10 segundos.',

  errRateLimit: 'Muitos testes em pouco tempo. Aguarde um minuto e tente de novo.',
  errBusy: 'O teste está ocupado agora. Tente de novo em alguns segundos.',
  errFailed: 'O serviço de teste não está respondendo. Tente de novo daqui a pouco.',
  errNetwork: 'Não foi possível acessar o nosso servidor. Verifique sua conexão com a internet e tente de novo.',

  verdictSame: 'Nenhum vazamento de DNS encontrado',
  verdictSameDesc: 'Todas as suas consultas DNS passam pela mesma rede da sua conexão com a internet ({list}). Se uma VPN estiver ativa, o seu DNS fica dentro dela.',
  verdictOther: 'O seu DNS vai para outra rede',
  verdictOtherDesc: 'As suas consultas DNS são respondidas por {list}, não pela rede do seu endereço IP. Se uma VPN estiver ativa, isso é um vazamento de DNS. Sem VPN é normal: é o servidor do seu provedor de internet ou de um serviço DNS público.',
  verdictNone: 'Nenhum servidor DNS encontrado',
  verdictNoneDesc: 'Nenhuma consulta de teste chegou ao servidor de teste. Uma extensão do navegador, um bloqueador de anúncios ou um firewall pode tê-las bloqueado. Tente de novo.',

  ipTitle: 'O seu endereço IP público',
  dnsTitle: 'Servidores DNS que responderam',
  dnsCount: '{n} encontrados',
  colIp: 'Endereço IP',
  colIsp: 'Rede (ISP)',
  colLocation: 'Local',
  yourNetwork: 'Sua rede',
  otherNetwork: 'Outra rede',
  poweredBy: 'DNS lookups powered by bash.ws',

  howTitle: 'Como testar a sua VPN contra vazamento de DNS',
  step1Title: 'Ative a sua VPN',
  step1Desc: 'Conecte a sua VPN como de costume. Você também pode fazer o teste uma vez sem VPN para ver os servidores DNS do seu provedor de internet.',
  step2Title: 'Inicie o teste',
  step2Desc: 'O seu navegador procura 50 nomes aleatórios. Só os seus servidores DNS podem vê-los, então o teste descobre quais servidores você realmente usa.',
  step3Title: 'Leia o resultado',
  step3Desc: 'Se, com a VPN ativa, os servidores DNS forem do seu provedor de internet, o seu DNS está vazando. Ative a proteção contra vazamento de DNS da VPN e teste de novo.',
  faqTitle: 'Perguntas frequentes',
  faq1Q: 'O que é um vazamento de DNS?',
  faq1A: 'Cada site que você abre começa com uma consulta DNS que transforma o nome dele em um endereço. Com uma VPN, essas consultas deveriam passar pela VPN. Há vazamento de DNS quando elas vão para o seu provedor de internet, que assim pode ver quais sites você visita mesmo com a VPN ativa.',
  faq2Q: 'Como funciona este teste?',
  faq2A: 'O seu navegador pede 50 nomes aleatórios que ninguém mais pede. Os servidores DNS do seu dispositivo os consultam em um servidor de teste, que anota os endereços deles. Depois mostramos esses servidores com a rede e o local de cada um.',
  faq3Q: 'Vejo Google, Cloudflare ou outra empresa. Isso é vazamento?',
  faq3A: 'Não por si só. Muitos dispositivos, roteadores e VPNs usam serviços DNS públicos. É vazamento quando a VPN está ativa e os servidores são do seu próprio provedor de internet, ou de um serviço DNS que a VPN não escolheu.',
  faq4Q: 'Como corrijo um vazamento de DNS?',
  faq4A: 'Ative "DNS leak protection" (ou "use VPN DNS") no app da VPN, desative o "DNS seguro" ou um DNS personalizado no navegador se a VPN deve cuidar do DNS e, no Windows, desative "smart multi-homed name resolution". Depois teste de novo.',
  faq5Q: 'O teste é privado?',
  faq5A: 'Nada é salvo no nosso servidor. As consultas de teste vão para o serviço de teste gratuito bash.ws, que vê o seu endereço IP e os seus servidores DNS para montar o resultado. Para proteger o serviço, cada visitante pode iniciar 5 testes por minuto.',

  moreTools: 'Mais ferramentas grátis',
};
