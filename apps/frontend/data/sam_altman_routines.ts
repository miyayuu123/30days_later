export interface RoutineDefinition {
  id: string;
  title: string;
  description: string;
  impact: string;
}

export const samAltmanRoutines: RoutineDefinition[] = [
  {
    id: 'gpt5',
    title: 'GPT-5 keynote rehearsal',
    description: 'Block 2 hours with the comms team.',
    impact: 'Boosts positive future brightness.',
  },
  {
    id: 'worldcoin',
    title: 'Worldcoin ecosystem sync',
    description: 'Align on privacy narrative.',
    impact: 'Stabilizes both futures.',
  },
  {
    id: 'investors',
    title: 'Morning walk with investors',
    description: 'Keep relationships warm and aligned.',
    impact: 'Enhances collaboration opportunities.',
  },
  {
    id: 'sleep',
    title: 'Lights out before midnight',
    description: 'Keeps burnout at bay.',
    impact: 'Prevents negative future escalation.',
  },
];
