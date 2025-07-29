/**
 * Creates a Metro configuration optimized for monorepo structure
 * @param projectDir - The directory of the specific app/project 
 * @param options - Optional configuration overrides
 * @returns Metro configuration object
 */
export function createMonorepoMetroConfig(
  projectDir: string, 
  options?: Record<string, any>
): Record<string, any>;