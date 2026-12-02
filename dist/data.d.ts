export type IconName = 'phones' | 'computers' | 'audio-video' | 'electronics' | 'cameras' | 'video-games' | 'software' | 'womens-fashion' | 'mens-fashion' | 'girls-fashion' | 'boys-fashion' | 'shoes' | 'bags' | 'jewellery' | 'home-kitchen' | 'appliances' | 'tools' | 'industrial' | 'grocery' | 'beauty' | 'personal-care' | 'health' | 'pharmacy' | 'baby' | 'pets' | 'toys' | 'sports' | 'automotive' | 'arts-crafts' | 'flowers-gifts' | 'books' | 'movies-music' | 'office';
export type Family = 'tech' | 'fashion' | 'home' | 'food' | 'care' | 'leisure';
export type Theme = 'light' | 'dark';
export type Colors = { main: string; accent: string; tile: string };
export const families: Record<Family, Record<Theme, Colors>>;
export const icons: Record<IconName, { family: Family; body: string }>;
export type VehicleName = 'motorbike' | 'car' | 'bicycle' | 'foot';
export const vehicles: Record<VehicleName, string>;
export const vehicleColors: Record<'body' | 'shade' | 'glass' | 'tyre' | 'metal' | 'light' | 'signal' | 'ground', string>;
