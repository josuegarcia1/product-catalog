import type {Metadata} from "next";
import type {ReactNode} from "react";
import {Header} from "../src/shared/components/Header";
import {Footer} from "../src/shared/components/Footer";
import {FavoritesProvider,StorageNotice} from "../src/features/favorites/provider";
import {products} from "../src/features/catalog/data/products";
import {siteOrigin,indexable} from "../src/shared/lib/site";
import "./globals.css";
export const metadata:Metadata={metadataBase:new URL(siteOrigin),title:{default:"Product Catalog",template:"%s | Product Catalog"},description:"Catálogo demostrativo de tecnología y accesorios electrónicos.",robots:indexable?{index:true,follow:true}:{index:false,follow:false}};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="es-CL"><body><a className="skip-link" href="#main">Ir al contenido</a><FavoritesProvider knownIds={products.map(p=>p.id)}><Header/><div className="shell"><StorageNotice/></div><main id="main">{children}</main><Footer/></FavoritesProvider></body></html>}
