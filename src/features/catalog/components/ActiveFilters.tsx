import Link from "next/link";
import {availabilityLabels,type CatalogQuery,type Category} from "../domain/models";
import {catalogHref} from "../domain/query";
import {formatCLP} from "../../../shared/lib/format";
export function ActiveFilters({query,categories}:{query:CatalogQuery;categories:Category[]}){
 const chips:{label:string;next:CatalogQuery}[]=[];
 const add=(label:string,changes:Partial<CatalogQuery>)=>chips.push({label,next:{...query,...changes,page:1}});
 if(query.q)add("Búsqueda: "+query.q,{q:""});
 if(query.category)add(categories.find(c=>c.id===query.category)?.name??query.category,{category:undefined});
 if(query.minPrice!==undefined)add("Desde "+formatCLP(query.minPrice),{minPrice:undefined});
 if(query.maxPrice!==undefined)add("Hasta "+formatCLP(query.maxPrice),{maxPrice:undefined});
 if(query.availability)add(availabilityLabels[query.availability],{availability:undefined});
 if(!chips.length)return null;
 return <nav aria-label="Filtros activos" className="active-filters"><span className="active-filter-title">Filtros activos:</span>{chips.map(chip=><Link key={chip.label} className="filter-chip" href={catalogHref(chip.next)} aria-label={"Quitar "+chip.label}>{chip.label}<span aria-hidden="true">×</span></Link>)}<Link className="clear-active-filters" href="/products">Limpiar todo</Link></nav>;
}
