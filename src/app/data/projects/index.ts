import { projectsData } from './projects.data';
import { Project, ProjectFilters, ProjectSortKey, SortDirection } from './types';

/**
 * Get all projects with optional filtering
 *
 * @param filters - Optional filters to apply (category, isPinned, isHidden)
 * @returns Filtered array of projects
 *
 * @example
 * // Get all visible projects
 * const projects = getProjects();
 *
 * @example
 * // Get only web3 projects
 * const web3Projects = getProjects({ category: 'web3' });
 *
 * @example
 * // Get only pinned projects
 * const featured = getProjects({ isPinned: true });
 */
export function getProjects(filters?: ProjectFilters): Project[] {
  let projects = [...projectsData];

  // Apply filters
  if (filters) {
    if (filters.category) {
      projects = projects.filter(p => p.category === filters.category);
    }
    if (filters.isPinned !== undefined) {
      projects = projects.filter(p => p.isPinned === filters.isPinned);
    }
  }

  // Always filter out hidden projects by default (unless explicitly requested)
  if (filters?.isHidden !== true) {
    projects = projects.filter(p => !p.isHidden);
  }

  return projects;
}

/**
 * Sort projects by specified key and direction
 * Note: Pinned projects always appear first, regardless of sort order
 *
 * @param projects - Array of projects to sort
 * @param sortBy - Key to sort by (order, createdAt, title)
 * @param direction - Sort direction (asc or desc)
 * @returns Sorted array of projects
 *
 * @example
 * // Sort by order (default)
 * const sorted = sortProjects(getProjects());
 *
 * @example
 * // Sort by newest first
 * const newest = sortProjects(getProjects(), 'createdAt', 'desc');
 *
 * @example
 * // Sort alphabetically
 * const alpha = sortProjects(getProjects(), 'title', 'asc');
 */
export function sortProjects(
  projects: Project[],
  sortBy: ProjectSortKey = 'order',
  direction: SortDirection = 'asc'
): Project[] {
  const sorted = [...projects].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'order':
        comparison = a.order - b.order;
        break;
      case 'createdAt':
        const dateA = new Date(a.createdAt || '1970-01-01').getTime();
        const dateB = new Date(b.createdAt || '1970-01-01').getTime();
        comparison = dateA - dateB;
        break;
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
    }

    return direction === 'asc' ? comparison : -comparison;
  });

  // Pinned projects always come first, regardless of sort
  return sorted.sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return 0;
  });
}

/**
 * Get featured/pinned projects only
 *
 * @returns Array of pinned projects, sorted by order
 *
 * @example
 * const featured = getPinnedProjects();
 */
export function getPinnedProjects(): Project[] {
  return sortProjects(getProjects({ isPinned: true }));
}

/**
 * Get projects by category
 *
 * @param category - Project category to filter by
 * @returns Array of projects in the specified category, sorted by order
 *
 * @example
 * const webProjects = getProjectsByCategory('web3');
 * const toolProjects = getProjectsByCategory('tools');
 */
export function getProjectsByCategory(category: Project['category']): Project[] {
  return sortProjects(getProjects({ category }));
}

/**
 * Get single project by ID
 *
 * @param id - Unique project identifier
 * @returns Project object if found and not hidden, undefined otherwise
 *
 * @example
 * const project = getProjectById('trading-wrapped');
 */
export function getProjectById(id: string): Project | undefined {
  return projectsData.find(p => p.id === id && !p.isHidden);
}

// Re-export types for convenience
export type { Project, ProjectCategory, ProjectFilters } from './types';
