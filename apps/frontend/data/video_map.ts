export interface VideoMapping {
  routineId: string;
  outcome: 'positive' | 'negative';
  videoUrl: string;
  description: string;
}

export const videoMap: VideoMapping[] = [
  {
    routineId: 'gpt5',
    outcome: 'positive',
    videoUrl: '/videos/positive_gpt5.mp4',
    description: 'Successful GPT-5 launch leads to industry recognition',
  },
  {
    routineId: 'gpt5',
    outcome: 'negative',
    videoUrl: '/videos/negative_unprepared.mp4',
    description: 'Unprepared presentation damages credibility',
  },
  {
    routineId: 'worldcoin',
    outcome: 'positive',
    videoUrl: '/videos/positive_worldcoin.mp4',
    description: 'Smooth Worldcoin rollout with strong privacy messaging',
  },
  {
    routineId: 'worldcoin',
    outcome: 'negative',
    videoUrl: '/videos/negative_privacy_concerns.mp4',
    description: 'Privacy concerns escalate without proper communication',
  },
  {
    routineId: 'investors',
    outcome: 'positive',
    videoUrl: '/videos/positive_investors.mp4',
    description: 'Strong investor relations lead to new opportunities',
  },
  {
    routineId: 'investors',
    outcome: 'negative',
    videoUrl: '/videos/negative_isolation.mp4',
    description: 'Isolation from investors creates funding challenges',
  },
  {
    routineId: 'sleep',
    outcome: 'positive',
    videoUrl: '/videos/positive_wellbeing.mp4',
    description: 'Well-rested Sam maintains peak performance',
  },
  {
    routineId: 'sleep',
    outcome: 'negative',
    videoUrl: '/videos/negative_burnout.mp4',
    description: 'Burnout affects decision-making and health',
  },
];

// Helper function to get video URL based on routine completion
export function getVideoForRoutine(
  routineId: string,
  isCompleted: boolean
): string | undefined {
  const mapping = videoMap.find(
    (m) => m.routineId === routineId && m.outcome === (isCompleted ? 'positive' : 'negative')
  );
  return mapping?.videoUrl;
}
