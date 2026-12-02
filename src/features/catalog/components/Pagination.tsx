import Link from "next/link";
import {catalogHref} from "../domain/query";
import type {CatalogQuery} from "../domain/models";
export function Pagination({query,page,totalPages}:{query:CatalogQuery;page:number;totalPages:number}){if(totalPages<2)return null;return <nav aria-label="Paginación" className="pagination">{page>1&&<Link href={catalogHref({...query,page:page-1})}>Anterior</Link>}{Array.from({length:totalPages},(_,i)=>i+1).map(n=><Link key={n} href={catalogHref({...query,page:n})} aria-current={page===n?"page":undefined}>{n}</Link>)}{page<totalPages&&<Link href={catalogHref({...query,page:page+1})}>Siguiente</Link>}</nav>}
