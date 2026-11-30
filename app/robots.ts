import type {MetadataRoute} from "next";
import {siteOrigin,indexable} from "../src/shared/lib/site";
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:"*",allow:"/"},...(indexable?{sitemap:siteOrigin+"/sitemap.xml"}:{})};}
