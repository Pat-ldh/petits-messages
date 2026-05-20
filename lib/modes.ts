export const MODES = {
  bday:   { key: 'bday',   emoji: '🎂', label: 'Anniversaire', amorce: 'Joyeux anniversaire,', tag: "fêter quelqu'un",   placeholder: "Plein de bonheur pour cette nouvelle année — j'pense fort à toi 🎂" },
  coffee: { key: 'coffee', emoji: '☕', label: 'Café',          amorce: 'On prend un café ?',   tag: 'inviter à un café', placeholder: "Demain 11h, le bar d'en bas ? Tu me manques." },
  flower: { key: 'flower', emoji: '🌸', label: 'Fleur',         amorce: 'Une fleur pour toi,',  tag: 'faire sourire',     placeholder: 'Une petite fleur pour ton lundi. Bisous.' },
  kiss:   { key: 'kiss',   emoji: '💌', label: 'Pense à toi',  amorce: 'Je pense à toi,',      tag: 'envoyer du cœur',   placeholder: "Juste un mot pour dire que je pense à toi aujourd'hui." },
  bravo:  { key: 'bravo',  emoji: '🎉', label: 'Bravo',         amorce: 'Bravo,',               tag: 'féliciter',         placeholder: "C'est mérité — j'suis fière de toi." },
  hi:     { key: 'hi',     emoji: '👋', label: 'Coucou',        amorce: 'Coucou,',              tag: 'dire bonjour',      placeholder: 'On dit 19h alors ? 😉' },
} as const

export type ModeKey = keyof typeof MODES
export const MODE_ORDER: ModeKey[] = ['bday', 'coffee', 'flower', 'kiss', 'bravo', 'hi']

export function isValidMode(mode: string): mode is ModeKey {
  return mode in MODES
}
