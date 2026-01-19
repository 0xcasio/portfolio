// Project categories for filtering and organization
export type ProjectCategory =
  | 'web3'
  | 'fintech'
  | 'tools'
  | 'analytics'
  | 'productivity'
  | 'other';

/**
 * Core project interface defining all project data fields
 */
export interface Project {
  // Identification
  id: string;                    // Unique identifier (URL-safe slug)

  // Content
  title: string;                 // Display title
  shortDescription: string;      // Mobile list preview (1-2 lines)
  description: string;           // Full description (supports \n for multiline)

  // Technical
  tech: string[];                // Technology stack badges

  // Links & Assets
  liveUrl: string;               // Production URL
  image: string;                 // Import path or public URL
  bgColor: string;               // Tailwind class for card background
  deviceFrame?: 'iphone' | 'browser' | 'none'; // Optional device mockup frame

  // Metadata
  category: ProjectCategory;     // Primary category
  tags?: string[];               // Additional searchable tags

  // Display control
  order: number;                 // Sort priority (lower number = appears first)
  isPinned: boolean;             // Featured project (always appears first)
  isHidden?: boolean;            // Exclude from display (soft delete)

  // Optional fields
  githubUrl?: string;            // Source code link
  createdAt?: string;            // ISO date string for "newest first" sorting
}

/**
 * Filter options for querying projects
 */
export interface ProjectFilters {
  category?: ProjectCategory;
  isPinned?: boolean;
  isHidden?: boolean;
}

/**
 * Sort key options for project ordering
 */
export type ProjectSortKey = 'order' | 'createdAt' | 'title';

/**
 * Sort direction options
 */
export type SortDirection = 'asc' | 'desc';
