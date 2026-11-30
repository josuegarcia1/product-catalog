import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {getProduct,products,categories} from "../../../src/features/catalog/data/products";
import {availabilityLabels,toCard} from "../../../src/features/catalog/domain/models";
import {relatedProducts} from "../../../src/features/catalog/domain/query";
import {Gallery} from "../../../src/features/product/components/Gallery";
import {FavoriteButton} from "../../../src/features/favorites/FavoriteButton";
import {ProductGrid} from "../../../src/features/catalog/components/ProductGrid";
import {formatCLP} from "../../../src/shared/lib/format";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return products.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const p=getProduct((await params).slug);if(!p)return {title:"Producto no encontrado",robots:{index:false}};return {title:p.name,description:p.description,alternates:{canonical:"/products/"+p.slug}};}
export default async function Detail({params}:Props){const p=getProduct((await params).slug);if(!p)notFound();const category=categories.find(c=>c.id===p.categoryId);return <div className="shell section-space"><nav className="breadcrumb" aria-label="Ruta de navegación"><Link href="/">Inicio</Link> / <Link href="/products">Catálogo</Link> / <Link href={"/products?category="+p.categoryId}>{category?.name}</Link></nav><article className="detail-layout"><Gallery key={p.id} images={p.images}/><div className="detail-copy"><p className="eyebrow">{category?.name}</p><div className="detail-title"><h1>{p.name}</h1><FavoriteButton id={p.id} name={p.name}/></div><strong className="detail-price">{formatCLP(p.priceCLP)} CLP</strong><p className={"availability "+p.availability}>{availabilityLabels[p.availability]}</p><p>{p.description}.</p><h2>Especificaciones</h2><dl className="spec-list">{p.specifications.map(s=><div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl><p className="fine-print">Producto ilustrativo. Precio y disponibilidad referenciales; no se realizan ventas.</p></div></article><section className="section-space"><h2>Productos relacionados</h2><ProductGrid items={relatedProducts(products,p).map(toCard)} categories={categories}/></section></div>}
