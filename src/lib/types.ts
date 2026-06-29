export type Cause = 'companhia' | 'boleia' | 'evento' | 'apoio' | 'admin';

export type Opportunity = {
  id: string;
  title: string;
  summary: string;
  cause: Cause;
  town: string;
  when: string;          // human label, e.g. "Sáb · 15h00"
  recurring?: 'semanal' | 'pontual' | 'quinzenal';
  spots: number;
  spotsTaken: number;
  requiresVetting: boolean;
  org: string;
  emoji: string;         // placeholder visual until real images
};

export type Profile = {
  id: string;
  fullName: string;
  town: string;
  kind: 'local' | 'relocating';
  languages: string[];
  skills: string[];
  interests: string[];
  vetting: 'none' | 'submitted' | 'in_review' | 'approved';
  hoursTotal: number;
  onboarded: boolean;
  avatarEmoji: string;
};

export const CAUSE_META: Record<Cause, { label: string; emoji: string }> = {
  companhia: { label: 'Companhia', emoji: '💬' },
  boleia: { label: 'Boleia', emoji: '🚗' },
  evento: { label: 'Evento', emoji: '👥' },
  apoio: { label: 'Apoio prático', emoji: '🤝' },
  admin: { label: 'Bastidores', emoji: '🗂️' },
};
