import { families, icons } from './dist/data.js';

export { families, icons };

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
