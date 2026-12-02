import { families, icons, vehicleColors, vehicles } from './dist/data.js';

export { families, icons, vehicles };

/** Whether this version of the package draws an icon: the server may name a newer one. */
export const isIcon = (name) => Object.hasOwn(icons, name);

/** The icon's three colours; `tile` goes behind it. */
export const iconColors = (name, theme = 'light') => families[icons[name].family][theme];

/** The icon as an SVG string, coloured, without its tile. */
export function iconSvg(name, theme = 'light') {
  const colors = iconColors(name, theme);
  const body = icons[name].body.replace(/(fill|stroke)="(main|accent|tile)"/g, (_, attribute, token) => `${attribute}="${colors[token]}"`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">${body}</svg>`;
}

/** A vehicle's side view as an SVG string, 160 × 96. */
export function vehicleSvg(name) {
  const body = vehicles[name].replace(/(fill|stroke)="(\w+)"/g, (all, attribute, token) => (vehicleColors[token] ? `${attribute}="${vehicleColors[token]}"` : all));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 96">${body}</svg>`;
}
