import manifest from "../../../../public/images/editorial/manifest.json";
import type {Product,ProductImage} from "../domain/models";
interface EditorialImage {src:string;width:number;height:number;sha256:string;bytes:number}
interface EditorialManifest {version:number;products:Record<string,EditorialImage[]>;hero:EditorialImage|null}
const assets:EditorialManifest=manifest;
export function resolveProductImages(p:Product):Product {
 const images=assets.products[p.slug];
 if(!images?.length)return p;
 return {...p,images:images.map((image,i)=>({src:image.src,width:image.width,height:image.height,alt:(i===0?"Imagen ilustrativa de ":"Acercamiento de la imagen ilustrativa de ")+p.name}))};
}
export const heroImage:ProductImage=assets.hero?{src:assets.hero.src,width:assets.hero.width,height:assets.hero.height,alt:"Notebook, audífonos y lámpara sobre un escritorio de madera, ambientación editorial ilustrativa"}:{src:"/images/hero.svg",width:960,height:540,alt:"Ilustración editorial de un escritorio con notebook, audífonos y lámpara"};
