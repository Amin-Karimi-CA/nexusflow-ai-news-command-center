export interface NewsItem {
  id: string;
  title: string;
  source: string;
  timestamp: string;
  status: 'normalized' | 'enriched' | 'deduplicated';
  confidence: number;
  category: string;
}
const SOURCES = ['Reuters', 'AP News', 'Bloomberg', 'TechCrunch', 'WSJ', 'BBC', 'Verge'];
const CATEGORIES = ['Technology', 'Finance', 'Geopolitics', 'Health', 'Environment'];
const TITLES = [
  'Quantum Computing Breakthrough in Silicon Valley',
  'Global Markets React to New Trade Agreement',
  'AI Normalization Protocol Reaches Version 4.0',
  'Renewable Energy Output Surpasses Fossil Fuels in EU',
  'New Cybersecurity Threat Neutralized by Neural Shield',
  'SpaceX Successfully Lands Mars Reconnaissance Orbiter',
  'Major Tech Merger Facing Regulatory Scrutiny',
  'Breakthrough in Solid-State Battery Tech Reported',
];
export const generateNewsItem = (): NewsItem => {
  const statusOptions: NewsItem['status'][] = ['normalized', 'enriched', 'deduplicated'];
  return {
    id: Math.random().toString(36).substring(2, 9),
    title: TITLES[Math.floor(Math.random() * TITLES.length)],
    source: SOURCES[Math.floor(Math.random() * SOURCES.length)],
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    status: statusOptions[Math.floor(Math.random() * statusOptions.length)],
    confidence: Number((Math.random() * (0.99 - 0.92) + 0.92).toFixed(4)),
    category: CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)],
  };
};
export const getInitialStats = () => ({
  processed: 1245890,
  duplicates: 45210,
  timeSaved: 8420,
});