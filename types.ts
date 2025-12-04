export interface ViewerState {
  autoRotate: boolean;
  environmentPreset: string;
  backgroundColor: string;
  showGrid: boolean;
}

export enum EnvironmentPreset {
  Sunset = 'sunset',
  Dawn = 'dawn',
  Night = 'night',
  Warehouse = 'warehouse',
  Forest = 'forest',
  City = 'city',
  Studio = 'studio'
}