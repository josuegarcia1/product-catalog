"use client";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {useRef,useState,type FormEvent,type KeyboardEvent} from "react";
import {availabilityLabels,type CatalogQuery,type Category} from "../domain/models";
import {catalogHref,parseQuery,type RawQuery} from "../domain/query";

export function CatalogFilters({query,categories}:{query:CatalogQuery;categories:Category[]}){
 const [open,setOpen]=useState(false);
 const router=useRouter();
 const toggleRef=useRef<HTMLButtonElement>(null);
 function closeFilters(){setOpen(false);const button=toggleRef.current;if(button&&button.getClientRects().length>0)button.focus();}
 function onPanelKeyDown(event:KeyboardEvent<HTMLDivElement>){if(event.key==="Escape"&&open&&toggleRef.current?.getClientRects().length){event.preventDefault();closeFilters();}}
 function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  const raw:RawQuery={};
  for(const [key,value] of new FormData(event.currentTarget))if(typeof value==="string")raw[key]=value;
  closeFilters();
  router.push(catalogHref(parseQuery(raw)));
 }
 const active=[query.q,query.category,query.minPrice!==undefined,query.maxPrice!==undefined,query.availability,query.sort!=="relevance"].filter(Boolean).length;
 return <aside className="filters">
  <div className="filters-heading"><h2>Filtros</h2><button type="button" ref={toggleRef} className="filter-toggle secondary-button" aria-expanded={open} aria-controls="catalog-filter-panel" onClick={()=>setOpen(value=>!value)}>{open?"Ocultar filtros":"Mostrar filtros"}{active>0?" ("+active+")":""}</button></div>
  <div id="catalog-filter-panel" className="filter-panel" data-open={open} onKeyDown={onPanelKeyDown}>
   <form key={catalogHref(query)} action="/products" className="filter-form" onSubmit={submit}>
    <label>Buscar<input name="q" type="search" maxLength={120} defaultValue={query.q} placeholder="Nombre o característica"/></label>
    <label>Categoría<select name="category" defaultValue={query.category??""}><option value="">Todas las categorías</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
    <fieldset><legend>Rango de precio (CLP)</legend><label>Desde<input name="minPrice" type="number" min="0" step="1" defaultValue={query.minPrice}/></label><label>Hasta<input name="maxPrice" type="number" min="0" step="1" defaultValue={query.maxPrice}/></label></fieldset>
    <label>Disponibilidad<select name="availability" defaultValue={query.availability??""}><option value="">Todas</option>{Object.entries(availabilityLabels).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>
    <label>Ordenar por<select name="sort" defaultValue={query.sort}><option value="relevance">Relevancia</option><option value="price-asc">Precio: menor a mayor</option><option value="price-desc">Precio: mayor a menor</option><option value="name-asc">Nombre A–Z</option></select></label>
    <button className="primary-button" type="submit">Aplicar filtros</button><Link href="/products" className="secondary-button" onClick={closeFilters}>Limpiar filtros</Link>
   </form>
  </div>
 </aside>;
}
