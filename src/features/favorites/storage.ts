export const FAVORITES_KEY="product-catalog:favorites:v1";
export function decodeFavorites(raw:string|null,known:ReadonlySet<string>):string[]{if(raw===null)return [];const value:unknown=JSON.parse(raw);if(typeof value!=="object"||value===null||!("version" in value)||value.version!==1||!("ids" in value)||!Array.isArray(value.ids))throw new Error("Datos locales no válidos");return [...new Set(value.ids.filter((id):id is string=>typeof id==="string"&&known.has(id)))];}
export function encodeFavorites(ids:readonly string[]):string{return JSON.stringify({version:1,ids:[...new Set(ids)]});}
