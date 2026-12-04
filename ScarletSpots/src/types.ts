export type Campus =
  | 'College Ave'
  | 'Busch'
  | 'Livingston'
  | 'Cook/Douglass';

export type NoiseLevel = 'Silent' | 'Quiet' | 'Moderate' | 'Loud';

export type CrowdLevel = 'Empty' | 'Moderate' | 'Busy' | 'Packed';

export interface StudySpot {
  id: string;
  name: string;
  building: string;
  campus: Campus;
  noiseLevel: NoiseLevel;
  crowdLevel: CrowdLevel;
  hasOutlets: boolean;
  hasWhiteboards: boolean;
  hours: string;
  nearestBusStop: string;
  description: string;
  proTip: string;
}