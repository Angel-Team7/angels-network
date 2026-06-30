import { ImgKey } from './images';

export type Cause = 'companhia' | 'boleia' | 'evento' | 'apoio' | 'admin';

export type Opportunity = {
  id: string;
  title: string;
  summary: string;
  story: string;          // the longer, human description
  cause: Cause;
  town: string;
  when: string;           // e.g. "Terças · 15h00"
  cadence: string;        // human cadence label, e.g. "Toda a semana"
  spots: number;
  spotsTaken: number;
  requiresVetting: boolean;
  org: string;
  host: string;           // coordinator name
  image: ImgKey;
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
  companhia: { label: 'Companhia', emoji: '☕' },
  boleia: { label: 'Boleia', emoji: '🚗' },
  evento: { label: 'Convívio', emoji: '🎉' },
  apoio: { label: 'Apoio', emoji: '🤝' },
  admin: { label: 'Bastidores', emoji: '🗂️' },
};
