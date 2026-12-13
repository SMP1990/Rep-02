// Every word of the DNS Leak Test (tool + its page), English. The other
// 10 languages live next to this file, typed as `Strings`, so TypeScript
// fails if one misses a key. They load only with the tool page.
// Placeholders: {n} number, {total} number, {list} names.
export const en = {
  title: 'DNS Leak Checker',
  subtitle: 'See which DNS servers your device really uses and check whether your VPN leaks your DNS requests. Free, no sign-up.',

  start: 'Start the test',
  again: 'Test again',
  running: 'Testing…',
  progress: 'Sending {n} of {total} test lookups…',
  reading: 'Reading the results…',
  intro: 'The test makes 50 lookups of random names and shows which DNS servers asked for them. It takes about 10 seconds.',

  errRateLimit: 'Too many tests in a short time. Please wait a minute and try again.',
  errBusy: 'The test is busy right now. Please try again in a few seconds.',
  errFailed: 'The test service is not responding. Please try again in a moment.',
  errNetwork: 'Could not reach our server. Check your internet connection and try again.',

  verdictSame: 'No DNS leak found',
  verdictSameDesc: 'All your DNS requests go through the same network as your internet connection ({list}). If a VPN is on, your DNS stays inside it.',
  verdictCountryDesc: 'Your DNS requests are answered by {list}. They are all in {country}, the same country as your IP address, so no DNS request leaves it. If a VPN is on, your DNS stays at the VPN\'s location.',
  verdictOther: 'Your DNS goes to another country',
  verdictOtherDesc: 'Your IP address is in {country}, but some DNS servers are in {list}. If a VPN is on, this is a DNS leak: your DNS requests go around the VPN. Without a VPN this is normal: it is your internet provider\'s or a public DNS service.',
  verdictNone: 'No DNS servers were found',
  verdictNoneDesc: 'No test lookup reached the test server. A browser extension, an ad blocker or a firewall may have blocked them. Please try again.',

  ipTitle: 'Your public IP address',
  dnsTitle: 'DNS servers that answered',
  dnsCount: '{n} found',
  colIp: 'IP address',
  colIsp: 'Network (ISP)',
  colLocation: 'Location',
  yourNetwork: 'Your network',
  sameCountry: 'Same country',
  otherCountry: 'Other country',
  groupCount: '{n} servers',
  groupCountOne: '1 server',
  poweredBy: 'DNS lookups powered by bash.ws',

  howTitle: 'How to test your VPN for a DNS leak',
  step1Title: 'Turn on your VPN',
  step1Desc: 'Connect your VPN as you normally do. You can also run the test once without the VPN to see your internet provider\'s DNS servers.',
  step2Title: 'Start the test',
  step2Desc: 'Your browser looks up 50 random names. Only your DNS servers can see them, so the test learns which servers you really use.',
  step3Title: 'Read the result',
  step3Desc: 'If the DNS servers belong to your internet provider while the VPN is on, your DNS is leaking. Turn on your VPN\'s DNS leak protection and test again.',
  faqTitle: 'Frequently asked questions',
  faq1Q: 'What is a DNS leak?',
  faq1A: 'Every website you open starts with a DNS lookup that turns its name into an address. With a VPN these lookups should go through the VPN. A DNS leak is when they go to your internet provider instead, so it can see which websites you visit even though the VPN is on.',
  faq2Q: 'How does this test work?',
  faq2A: 'Your browser asks for 50 random names that nobody else asks for. The DNS servers your device uses look them up at a test server, which notes their addresses. We then show those servers with their network and location.',
  faq3Q: 'I see Google, Cloudflare or another company. Is that a leak?',
  faq3A: 'Not by itself. Many devices, routers and VPNs use public DNS services. It is a leak when a VPN is on and the servers belong to your own internet provider, or to a DNS service the VPN did not choose.',
  faq4Q: 'How do I fix a DNS leak?',
  faq4A: 'Turn on "DNS leak protection" (or "use VPN DNS") in your VPN app, turn off "secure DNS" or a custom DNS in your browser if the VPN should handle DNS, and on Windows turn off "smart multi-homed name resolution". Then run the test again.',
  faq5Q: 'Is the test private?',
  faq5A: 'Nothing is saved on our server. The test lookups go to the free bash.ws test service, which sees your IP address and your DNS servers to build the result. To protect the service, each visitor can start 5 tests a minute.',

  moreTools: 'More free tools',
};

export type Strings = typeof en;

/** Replaces {key} placeholders, like the site's fill() helper. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k]) : m));
}
