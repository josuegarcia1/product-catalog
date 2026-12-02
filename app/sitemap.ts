import type {MetadataRoute} from "next";
import {products} from "../src/features/catalog/data/products";
import {siteOrigin} from "../src/shared/lib/site";
export default function sitemap():MetadataRoute.Sitemap{return ["/","/products",...products.map(p=>"/products/"+p.slug)].map(path=>({url:new URL(path,siteOrigin).href}));}
