import type { Colors, IconName, Theme } from './dist/data.js';

export type { Colors, Family, IconName, Theme } from './dist/data.js';
export { families, icons } from './dist/data.js';
export function isIcon(name: string): name is IconName;
export function iconColors(name: IconName, theme?: Theme): Colors;
export function iconSvg(name: IconName, theme?: Theme): string;
