/** Tiny i18n — PT primary, EN for incoming volunteers. Swap LANG to 'en'. */
export type Lang = 'pt' | 'en';
export let LANG: Lang = 'pt';
export function setLang(l: Lang) { LANG = l; }

const DICT = {
  pt: {
    appName: 'Angels Network',
    discover: 'Descobrir', messages: 'Mensagens', profile: 'Perfil',
    tagline: 'Faça parte. Faça companhia.',
    nearYou: 'Perto de si', remote: 'À distância',
    spots: 'vagas', spot: 'vaga', filled: 'preenchida',
    needsVetting: 'Requer verificação', apply: 'Quero ajudar',
    applied: 'Candidatura enviada', back: 'Voltar',
    when: 'Quando', where: 'Onde', org: 'Organização', about: 'Sobre',
    hours: 'horas', impact: 'O seu impacto', vetting: 'Verificação',
    becomeAngel: 'Torne-se um Angel', comingSoon: 'Em breve',
    filtersAll: 'Tudo',
  },
  en: {
    appName: 'Angels Network',
    discover: 'Discover', messages: 'Messages', profile: 'Profile',
    tagline: 'Belong. Bring company.',
    nearYou: 'Near you', remote: 'Remote',
    spots: 'spots', spot: 'spot', filled: 'filled',
    needsVetting: 'Needs vetting', apply: 'I want to help',
    applied: 'Application sent', back: 'Back',
    when: 'When', where: 'Where', org: 'Organisation', about: 'About',
    hours: 'hours', impact: 'Your impact', vetting: 'Vetting',
    becomeAngel: 'Become an Angel', comingSoon: 'Coming soon',
    filtersAll: 'All',
  },
} as const;

export function t(key: keyof typeof DICT['pt']): string {
  return (DICT[LANG] as any)[key] ?? (DICT.pt as any)[key] ?? String(key);
}
