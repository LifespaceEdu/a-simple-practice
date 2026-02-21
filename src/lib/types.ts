export type ElementType = 'breathe' | 'sun' | 'earth' | 'rest' | 'nourish' | 'movement' | 'custom';

export interface ElementConfig {
  // Breathe
  mode?: 'guided' | 'silent';
  breath_pattern?: number[]; // e.g. [4, 7, 8] for 4-7-8

  // Sun
  time_start?: string;
  time_end?: string;

  // Extensible per element type
  [key: string]: unknown;
}

export interface PracticeElement {
  id: string;
  element_type: ElementType;
  custom_name?: string;
  custom_icon?: string;
  bell_tone?: string;
  config: ElementConfig;
  added_at: string;
  removed_at?: string; // Soft delete — pebble lifted quietly
  sort_order: number;
}

export interface Arrival {
  id: string;
  element_id: string;
  arrived_at: string;
  note?: string;       // "Felt rushed" or "Deep peace"
  quality?: string;
}

export interface BellConfig {
  id: string;
  element_id: string;
  tone: string;        // 'large-bowl' | 'small-bowl' | 'wooden-block'
  timing_mode: 'fixed' | 'flow' | 'anchor';
  fixed_time?: string;
  anchor_element_id?: string;
  visual_bell: boolean;
  enabled: boolean;
}

export const CORE_ELEMENTS: { type: ElementType; label: string; icon: string }[] = [
  { type: 'breathe', label: 'Breathe', icon: '○' },
  { type: 'sun', label: 'Sun', icon: '☼' },
  { type: 'earth', label: 'Earth', icon: '◌' },
  { type: 'rest', label: 'Rest', icon: '☽' },
  { type: 'nourish', label: 'Nourish', icon: '◡' },
  { type: 'movement', label: 'Movement', icon: '∿' },
];
