import { createClient, createAccount } from 'genlayer-js';
import { studionet } from 'genlayer-js/chains';

// In a real app, these would come from environment variables
const RPC_ENDPOINT = 'https://studio.genlayer.com/api';
// This is a placeholder address. In a real scenario, the user would deploy the contract and paste the address here.
export const MARKETPLACE_CONTRACT_ADDRESS = '0x1234567890123456789012345678901234567890' as `0x${string}`;

export const getGenLayerClient = () => {
  try {
    return createClient({
      chain: studionet, // Or custom chain with RPC_ENDPOINT
      account: createAccount(), // In production, use a connected wallet
    });
  } catch (error) {
    console.error('Failed to create GenLayer client', error);
    return null;
  }
};

// ─── Category Taxonomy (mirrors smart contract) ─────────────────────────────

export const VALID_CATEGORIES = [
  "creative-writing", "code-assistant", "data-analysis",
  "education", "entertainment", "finance", "health",
  "legal", "marketing", "productivity", "research",
  "roleplay", "translation", "general"
] as const;

export type ModelCategory = typeof VALID_CATEGORIES[number];

export const CATEGORY_LABELS: Record<ModelCategory, string> = {
  "creative-writing": "Creative Writing",
  "code-assistant": "Code Assistant",
  "data-analysis": "Data Analysis",
  "education": "Education",
  "entertainment": "Entertainment",
  "finance": "Finance",
  "health": "Health",
  "legal": "Legal",
  "marketing": "Marketing",
  "productivity": "Productivity",
  "research": "Research",
  "roleplay": "Roleplay",
  "translation": "Translation",
  "general": "General",
};

// ─── Model Type ─────────────────────────────────────────────────────────────

export interface Model {
  id: string;
  name: string;
  description: string;
  author: string;
  category: ModelCategory;
  usage_count: number;
  rating_avg: number;
  rating_count: number;
  instructions: string;
  price_per_use: number;
  is_active: boolean;
  version: number;
  tags: string[];
}

// ─── Mock Data ──────────────────────────────────────────────────────────────

export const MOCK_MODELS: Model[] = [
  {
    id: 'writer-v1',
    name: 'GhostWriter Pro',
    description: 'A trustless creative writing agent for high-quality content generation. Excels at short stories, blog posts, and narrative fiction with a distinctive literary voice.',
    author: '0x71C7...B4A2',
    category: 'creative-writing',
    usage_count: 1240,
    rating_avg: 4.8,
    rating_count: 156,
    instructions: 'Write engaging and creative stories based on minimal prompts.',
    price_per_use: 0.15,
    is_active: true,
    version: 3,
    tags: ['writing', 'stories', 'content'],
  },
  {
    id: 'coder-v1',
    name: 'SmartDev Copilot',
    description: 'AI code auditor and generation tool verified on-chain. Specializes in Solidity, Rust, and Python with built-in vulnerability scanning.',
    author: '0xA8F3...D1E9',
    category: 'code-assistant',
    usage_count: 2850,
    rating_avg: 4.9,
    rating_count: 310,
    instructions: 'Analyze code for vulnerabilities and suggest optimizations.',
    price_per_use: 0.25,
    is_active: true,
    version: 7,
    tags: ['code', 'audit', 'solidity'],
  },
  {
    id: 'trader-v1',
    name: 'QuantArb Agent',
    description: 'Financial analysis agent for calculating cross-chain arbitrage opportunities. Uses real-time data feeds validated through multi-node consensus.',
    author: '0x3B2E...7F4C',
    category: 'finance',
    usage_count: 3200,
    rating_avg: 4.7,
    rating_count: 450,
    instructions: 'Retrieve market data and identify profitable trade setups.',
    price_per_use: 0.50,
    is_active: true,
    version: 5,
    tags: ['trading', 'defi', 'arbitrage'],
  },
  {
    id: 'designer-v1',
    name: 'UX Visionary',
    description: 'Generates wireframes and UI component suggestions based on user personas. Outputs structured design tokens and component hierarchies.',
    author: '0xE5D1...2A8B',
    category: 'productivity',
    usage_count: 670,
    rating_avg: 4.5,
    rating_count: 88,
    instructions: 'Convert user requirements into aesthetic design principles.',
    price_per_use: 0.20,
    is_active: true,
    version: 2,
    tags: ['design', 'ui', 'ux'],
  },
  {
    id: 'tutor-v1',
    name: 'NeuralTutor',
    description: 'Adaptive learning agent that creates personalized study plans and quizzes. Covers mathematics, sciences, and programming fundamentals.',
    author: '0x9C4A...6E3D',
    category: 'education',
    usage_count: 1890,
    rating_avg: 4.6,
    rating_count: 234,
    instructions: 'Create personalized learning experiences. Adapt difficulty based on user responses. Provide detailed explanations.',
    price_per_use: 0.10,
    is_active: true,
    version: 4,
    tags: ['learning', 'tutor', 'education'],
  },
  {
    id: 'legal-v1',
    name: 'ClauseGuard',
    description: 'Contract analysis agent that identifies risky clauses, compliance gaps, and suggests standard legal language improvements.',
    author: '0x2F8B...C5A1',
    category: 'legal',
    usage_count: 420,
    rating_avg: 4.4,
    rating_count: 67,
    instructions: 'Analyze legal documents for risks. Highlight problematic clauses. Suggest improvements using standard legal frameworks.',
    price_per_use: 0.35,
    is_active: true,
    version: 2,
    tags: ['legal', 'contracts', 'compliance'],
  },
  {
    id: 'translator-v1',
    name: 'PolyGlot Engine',
    description: 'Multi-language translation agent supporting 40+ languages with context-aware translation and cultural adaptation.',
    author: '0x7D3F...A9E2',
    category: 'translation',
    usage_count: 5100,
    rating_avg: 4.3,
    rating_count: 620,
    instructions: 'Translate text while preserving context, tone, and cultural nuances. Support formal and informal registers.',
    price_per_use: 0.08,
    is_active: true,
    version: 6,
    tags: ['translation', 'languages', 'localization'],
  },
  {
    id: 'analyst-v1',
    name: 'DataForge',
    description: 'Automated data analysis agent that generates insights, visualizations suggestions, and statistical summaries from structured datasets.',
    author: '0x1E6C...D4B7',
    category: 'data-analysis',
    usage_count: 980,
    rating_avg: 4.7,
    rating_count: 145,
    instructions: 'Analyze provided data. Generate statistical summaries. Recommend visualization types. Identify trends and anomalies.',
    price_per_use: 0.30,
    is_active: true,
    version: 3,
    tags: ['data', 'analytics', 'statistics'],
  },
];

// ─── Mock Reviews ───────────────────────────────────────────────────────────

export interface Review {
  user: string;
  score: number;
  comment: string;
  timestamp: string;
}

export const MOCK_REVIEWS: Record<string, Review[]> = {
  'writer-v1': [
    { user: '0x8A2F...C3D1', score: 9, comment: 'Exceptional quality output. The prose feels genuinely human.', timestamp: '2h ago' },
    { user: '0x4E7B...A2F5', score: 8, comment: 'Great for blog posts. Occasionally needs minor edits.', timestamp: '1d ago' },
    { user: '0x1C3D...E8A9', score: 10, comment: 'Best writing agent on the network. Period.', timestamp: '3d ago' },
  ],
  'coder-v1': [
    { user: '0x5F9A...B1C3', score: 10, comment: 'Found a critical re-entrancy bug that Slither missed. Incredible.', timestamp: '4h ago' },
    { user: '0x2D8E...F4A7', score: 9, comment: 'Solid code suggestions. The Rust support is surprisingly good.', timestamp: '12h ago' },
  ],
  'trader-v1': [
    { user: '0x6B3C...D5E2', score: 8, comment: 'Reliable signals but needs faster data ingestion for real-time arb.', timestamp: '6h ago' },
  ],
};
