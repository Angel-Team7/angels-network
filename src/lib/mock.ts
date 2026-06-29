import { Opportunity, Profile } from './types';

/** Mock data so the app runs instantly without a backend.
 *  Replaced by Supabase queries in the auth/data phase. */

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  { id: '1', title: 'Visita de companhia à Dona Amélia', summary: 'Uma tarde de conversa e companhia, em casa, no centro de Beja.', cause: 'companhia', town: 'Beja', when: 'Ter · 15h00', recurring: 'semanal', spots: 1, spotsTaken: 0, requiresVetting: true, org: 'Community Angels', emoji: '🌿' },
  { id: '2', title: 'Boleia ao centro de saúde', summary: 'Acompanhar o Sr. Joaquim à consulta e de volta a casa.', cause: 'boleia', town: 'Serpa', when: 'Qui · 09h30', recurring: 'pontual', spots: 1, spotsTaken: 0, requiresVetting: true, org: 'Community Angels', emoji: '🚗' },
  { id: '3', title: 'Tarde de convívio comunitário', summary: 'Ajudar a animar o lanche-convívio mensal: música, jogos e companhia.', cause: 'evento', town: 'Moura', when: 'Sáb · 16h00', recurring: 'quinzenal', spots: 5, spotsTaken: 2, requiresVetting: false, org: 'Community Angels', emoji: '👥' },
  { id: '4', title: 'Apoio às compras no mercado', summary: 'Acompanhar a Dona Rosa ao mercado semanal e ajudar com as compras.', cause: 'apoio', town: 'Castro Verde', when: 'Sex · 10h00', recurring: 'semanal', spots: 2, spotsTaken: 1, requiresVetting: true, org: 'Community Angels', emoji: '🧺' },
  { id: '5', title: 'Chamadas de companhia (à distância)', summary: 'Ligações semanais de boa-disposição a quem vive só. Pode ser feito de qualquer lugar.', cause: 'companhia', town: 'Remoto', when: 'Flexível', recurring: 'semanal', spots: 8, spotsTaken: 3, requiresVetting: false, org: 'Community Angels', emoji: '☎️' },
  { id: '6', title: 'Bastidores: organizar materiais', summary: 'Ajudar a equipa com listas, telefonemas e logística dos eventos.', cause: 'admin', town: 'Beja', when: 'Flexível', recurring: 'pontual', spots: 3, spotsTaken: 0, requiresVetting: false, org: 'Community Angels', emoji: '🗂️' },
];

export const MOCK_PROFILE: Profile = {
  id: 'me',
  fullName: 'O seu nome',
  town: 'Beja',
  kind: 'local',
  languages: ['pt'],
  skills: ['conversa', 'condução'],
  interests: ['companhia', 'eventos'],
  vetting: 'none',
  hoursTotal: 0,
  onboarded: false,
  avatarEmoji: '🪽',
};
