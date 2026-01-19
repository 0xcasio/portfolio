import { Project } from './types';

// Import project images
import coachRxImage from '@/assets/projects/coach-rx.png';
import tradingWrappedImage from '@/assets/projects/trading-wrapped.png';
import bodyPulseImage from '@/assets/projects/body-pulse.png';

/**
 * Centralized project data array
 *
 * To add a new project:
 * 1. Add image to src/assets/projects/
 * 2. Import image at top: import newProjectImage from '@/assets/projects/new-project.png';
 * 3. Add object to this array with all required fields
 *
 * Example:
 * {
 *   id: 'new-project',
 *   title: 'New Project Name',
 *   shortDescription: 'Brief one-liner for mobile',
 *   description: 'Full description...',
 *   tech: ['React', 'TypeScript'],
 *   liveUrl: 'https://example.com',
 *   image: newProjectImage,
 *   bgColor: 'bg-slate-900',
 *   category: 'tools',
 *   order: 10,
 *   isPinned: false,
 *   createdAt: '2025-01-19',
 * }
 */
export const projectsData: Project[] = [
  {
    id: 'trading-wrapped',
    title: 'Trading Wrapped',
    shortDescription: 'Visualize and analyze your trading performance.',
    description: 'Trading Wrapped turns raw data into actionable hindsight. By analyzing your entire year\'s on-Hyperliquid chain history, it helps you understand your true performance against the market (and yourself). It\'s a tool for honest reflection—packaged in an engaging story that helps you make better decisions for 2026.',
    tech: ['Next.js', 'React', 'Analytics', 'Chart.js'],
    liveUrl: 'https://trading-wrapped.vercel.app',
    image: tradingWrappedImage,
    bgColor: 'bg-[#F3F4F6]',
    category: 'web3',
    tags: ['analytics', 'trading', 'hyperliquid'],
    deviceFrame: 'browser',
    order: 2,
    isPinned: true,
    createdAt: '2024-12-01',
  },
  {
    id: 'coach-rx-exporter',
    title: 'CoachRX Workout Exporter',
    shortDescription: 'Export and manage workout data from CoachRX.',
    description: 'I built this tool to own my workout data and use it any way I wanted to. Data analysis, social media posting, a backup, or just to have a record of my progress in case I need to switch to a different app.\n\nI see this as my workout iCloud that no matter what app I use in the present/future. I can look through my workout journal as long as I have an internet connection.',
    tech: ['React', 'TypeScript', 'Next.js', 'Data Visualization'],
    liveUrl: 'https://coach-rx-workout-exporter.vercel.app/',
    image: coachRxImage,
    bgColor: 'bg-[#121212]',
    category: 'tools',
    tags: ['fitness', 'data-export', 'personal'],
    deviceFrame: 'browser',
    order: 3,
    isPinned: true,
    createdAt: '2024-10-15',
  },
  {
    id: 'body-pulse',
    title: 'BodyPulse',
    shortDescription: 'Transform InBody scans into actionable health insights with AI.',
    description: 'BodyPulse transforms InBody body composition scans into understandable health insights. Upload scan images, and AI-powered analysis extracts metrics automatically. Track your progress across multiple scans with interactive visualizations, color-coded indicators, and comparative analysis—making sense of raw numbers that traditional reports leave unexplained.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Claude AI'],
    liveUrl: 'https://body-pulse-black.vercel.app',
    githubUrl: 'https://github.com/0xcasio/BodyPulse',
    image: bodyPulseImage,
    bgColor: 'bg-gradient-to-br from-blue-900 to-cyan-900',
    category: 'analytics',
    tags: ['health', 'ai', 'body-composition', 'data-analysis'],
    deviceFrame: 'iphone',
    order: 1,
    isPinned: true,
    createdAt: '2025-01-19',
  },
];
