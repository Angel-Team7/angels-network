import { Opportunity, Profile } from './types';

/** Mock data so the app runs instantly without a backend.
 *  Replaced by Supabase queries in the data phase. */

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: '1', title: 'Tardes de conversa com a Dona Amélia', summary: 'Uma tarde por semana de café, histórias e companhia, em casa.',
    story: 'A Dona Amélia tem 82 anos e adora falar do tempo em que era costureira. Vive sozinha no centro de Beja e o que mais lhe falta é alguém com quem partilhar a tarde. Basta presença, paciência e vontade de ouvir.',
    cause: 'companhia', town: 'Beja', when: 'Terças · 15h00', cadence: 'Toda a semana',
    spots: 1, spotsTaken: 0, requiresVetting: true, org: 'Community Angels', host: 'Sofia (coordenadora)', image: 'cafe',
  },
  {
    id: '2', title: 'Acompanhar o Sr. Joaquim à consulta', summary: 'Boleia e companhia até ao centro de saúde, e de volta a casa.',
    story: 'O Sr. Joaquim precisa de chegar à consulta mensal em Serpa. Sem carro e sem família por perto, uma boleia amiga faz toda a diferença — e a conversa no caminho ainda mais.',
    cause: 'boleia', town: 'Serpa', when: 'Quinta, 9h30', cadence: 'Uma manhã',
    spots: 1, spotsTaken: 0, requiresVetting: true, org: 'Community Angels', host: 'Miguel (coordenador)', image: 'walk',
  },
  {
    id: '3', title: 'Lanche-convívio de fim de tarde', summary: 'Ajudar a animar o convívio mensal: música, jogos e boa companhia.',
    story: 'Uma vez por mês juntamos uma dúzia de pessoas idosas para um lanche com música e jogos. Precisamos de mãos amigas para acolher, conversar e fazer com que ninguém fique de lado.',
    cause: 'evento', town: 'Moura', when: 'Sábado · 16h00', cadence: 'De 15 em 15 dias',
    spots: 5, spotsTaken: 2, requiresVetting: false, org: 'Community Angels', host: 'Rita (coordenadora)', image: 'field',
  },
  {
    id: '4', title: 'Companhia no mercado semanal', summary: 'Acompanhar a Dona Rosa ao mercado e ajudar com as compras.',
    story: 'A Dona Rosa adora o mercado de sexta — é o seu programa da semana. Já não consegue carregar os sacos sozinha, e gosta de ter companhia para escolher a fruta e tomar um café no fim.',
    cause: 'apoio', town: 'Castro Verde', when: 'Sextas · 10h00', cadence: 'Toda a semana',
    spots: 2, spotsTaken: 1, requiresVetting: true, org: 'Community Angels', host: 'Sofia (coordenadora)', image: 'hands',
  },
  {
    id: '5', title: 'Chamadas de boa-disposição', summary: 'Ligações semanais a quem vive só. De qualquer lugar do mundo.',
    story: 'Nem toda a companhia é presencial. Uma chamada semanal de dez minutos quebra o silêncio de quem passa dias sem falar com ninguém. Ideal para quem quer ajudar à distância.',
    cause: 'companhia', town: 'À distância', when: 'Flexível', cadence: 'Toda a semana',
    spots: 8, spotsTaken: 3, requiresVetting: false, org: 'Community Angels', host: 'Equipa Angels', image: 'light',
  },
  {
    id: '6', title: 'Mãos amigas nos bastidores', summary: 'Ajudar a equipa com listas, telefonemas e logística dos eventos.',
    story: 'Por trás de cada visita há organização. Se prefere ajudar com computador e telefone em vez de no terreno, este é o seu lugar — flexível e essencial.',
    cause: 'admin', town: 'Beja', when: 'Flexível', cadence: 'Ao seu ritmo',
    spots: 3, spotsTaken: 0, requiresVetting: false, org: 'Community Angels', host: 'Equipa Angels', image: 'lavender',
  },
];

export const MOCK_PROFILE: Profile = {
  id: 'me', fullName: 'O seu nome', town: 'Beja', kind: 'local',
  languages: ['Português'], skills: ['Conversa', 'Condução'], interests: ['Companhia', 'Convívio'],
  vetting: 'none', hoursTotal: 0, onboarded: false, avatarEmoji: '🪽',
};
