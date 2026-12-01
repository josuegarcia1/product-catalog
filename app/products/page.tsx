import type {Metadata} from "next";
import {redirect} from "next/navigation";
import {categories,products} from "../../src/features/catalog/data/products";
import {parseQuery,selectProducts,catalogHref,type RawQuery} from "../../src/features/catalog/domain/query";
import {toCard} from "../../src/features/catalog/domain/models";
import {indexable} from "../../src/shared/lib/site";
import {ActiveFilters} from "../../src/features/catalog/components/ActiveFilters";
import {CatalogFilters} from "../../src/features/catalog/components/CatalogFilters";
import {ProductGrid} from "../../src/features/catalog/components/ProductGrid";
import {Pagination} from "../../src/features/catalog/components/Pagination";
import {EmptyState} from "../../src/shared/components/EmptyState";
import {Categories} from "../../src/features/home/components/Categories";
type Props={searchParams:Promise<RawQuery>};
export async function generateMetadata({searchParams}:Props):Promise<Metadata>{const raw=await searchParams;return {title:"Catálogo",alternates:{canonical:"/products"},robots:{index:indexable&&Object.keys(raw).length===0,follow:indexable}};}
export default async function Catalog({searchParams}:Props){const raw=await searchParams;const query=parseQuery(raw);const result=selectProducts(products,query);if(result.page!==query.page)redirect(catalogHref({...query,page:result.page}));return <div className="shell section-space"><Categories categories={categories}/><div className="section-heading"><div><p className="eyebrow">Tecnología y accesorios</p><h1>Catálogo de productos</h1><p>{result.total} {result.total===1?"producto encontrado":"productos encontrados"}</p></div></div><div className="catalog-layout"><CatalogFilters query={query} categories={categories}/><section aria-label="Resultados"><ActiveFilters query={query} categories={categories}/>{result.total?<><ProductGrid items={result.items.map(toCard)} categories={categories}/><Pagination query={query} page={result.page} totalPages={result.totalPages}/></>:<EmptyState title="No encontramos productos" description="Prueba con otras palabras o limpia los filtros."/>}</section></div></div>}
