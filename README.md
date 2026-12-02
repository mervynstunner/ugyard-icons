# ugyard-icons

Ugyard's own picture icons, drawn to one standard. First set: Shopping's
start categories. The app and website install this package, so a drawing
changes in one place.

## The standard

- **Canvas** 48 × 48; the object stays inside the middle 40 × 40.
- **Shapes** solid fills with soft corners. One line weight: 3. No gradients,
  shadows, opacity, outlines around shapes, or text.
- **Colour** three tokens, never a colour: `main`, `accent` and `tile` (the
  square behind the icon, also used for cut-out details). The icon's family
  (`families.json`) gives them their light and dark values.
- **Subject** the object that best says it. Never a person.
- **Tile** a mildly rounded square in the `tile` colour; the icon fills about
  62% of it.

`npm run build` refuses an icon that breaks what can be checked.

## Vehicles

Side views for choosing a ride or registering a vehicle (`vehicles/`), facing
right, on a 160 × 96 canvas with the wheels on a soft ground shadow. Flat
colours by name from `vehicles.json`. Generic shapes: never a real make, logo
or person. `vehicleSvg('car')` gives the SVG.

## Adding an icon

1. Draw `icons/<name>.svg` with `fill="main"`, `"accent"` or `"tile"`.
2. Add its name, family and label to `icons.json`.
3. `npm run build`, look at it in `dist/svg/`, and commit `dist/` too:
   installs from GitHub don't build.
4. Raise the version in `package.json` and tag it (`v1.3.0`); then raise the
   tag where it's installed.

Names are stored by the server (a category's `icon`), so don't rename one.

## Using it

```
npm install github:mervynstunner/ugyard-icons#v1.2.0
```

```js
import { iconColors, iconSvg, isIcon } from '@ugyard/icons';

isIcon('phones');             // false for a name this version doesn't draw
iconSvg('phones', 'dark');    // an SVG string: <SvgXml xml={…} /> in React Native
iconColors('phones').tile;    // what goes behind it
```

Plain files for the web: `@ugyard/icons/svg/light/phones.svg`.

© Ugyard. No licence is given to reuse these drawings.
