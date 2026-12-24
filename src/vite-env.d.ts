/// <reference types="vite/client" />

declare module 'virtual:exorift-project-snapshot' {
  export type SnapshotFileCategory = 'config' | 'core' | 'components' | 'data' | 'utils';

  export interface ProjectSnapshotFile {
    path: string;
    category: SnapshotFileCategory;
    language: string;
    lines: number;
    bytes: number;
    content: string;
  }

  export interface ProjectAssetEntry {
    path: string;
    ext: string;
    sizeBytes: number;
    role: string;
  }

  export interface ProjectSnapshot {
    generatedAt: string;
    projectName: string;
    files: ProjectSnapshotFile[];
    assets: ProjectAssetEntry[];
  }

  export const PROJECT_SNAPSHOT: ProjectSnapshot;
  export default PROJECT_SNAPSHOT;
}
