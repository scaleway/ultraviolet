export const EXPANDABLE_CARD_SIZE = ['large', 'medium', 'small'] as const
export type ExpandableCardSize = (typeof EXPANDABLE_CARD_SIZE)[number]
