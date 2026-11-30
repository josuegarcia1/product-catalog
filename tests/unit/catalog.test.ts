import { describe,it,expect } from "vitest";
import { categories,products } from "../../src/features/catalog/data/products";
import { parseQuery,selectProducts,relatedProducts,catalogHref } from "../../src/features/catalog/domain/query";
import { decodeFavorites,encodeFavorites } from "../../src/features/favorites/storage";
describe("catálogo",()=>{
it("24 productos, seis categorías, cuatro por categoría e IDs y slugs únicos",()=>{expect(products).toHaveLength(24);expect(categories).toHaveLength(6);expect(new Set(products.map(x=>x.slug)).size).toBe(24);expect(new Set(products.map(x=>x.id)).size).toBe(24);for(const c of categories)expect(products.filter(p=>p.categoryId===c.id)).toHaveLength(4);});
it("paginación sin duplicados",()=>{const a=selectProducts(products,parseQuery({})),b=selectProducts(products,parseQuery({page:"2"}));expect(a.items).toHaveLength(12);expect(b.items).toHaveLength(12);expect(new Set([...a.items,...b.items].map(x=>x.id)).size).toBe(24);});
it("búsqueda sin tildes",()=>expect(selectProducts(products,parseQuery({q:"AUDIFONOS"})).total).toBe(2));
it("búsqueda por varios términos",()=>expect(selectProducts(products,parseQuery({q:"notebook 512"})).items[0]?.slug).toBe("notebook-14"));
it("filtrado inclusivo",()=>expect(selectProducts(products,parseQuery({category:"audio",minPrice:"59990",maxPrice:"59990"})).items[0]?.slug).toBe("earbuds"));
it("rango invertido y parámetros inválidos",()=>expect(parseQuery({minPrice:"100",maxPrice:"2",page:"-1",sort:"foo",category:"foo"})).toMatchObject({minPrice:2,maxPrice:100,page:1,sort:"relevance",category:undefined}));
it("orden descendente",()=>{const {items}=selectProducts(products,parseQuery({sort:"price-desc"}));expect(items.every((p,i)=>i===0||items[i-1].priceCLP>=p.priceCLP)).toBe(true);});
it("página fuera de rango",()=>expect(selectProducts(products,parseQuery({page:"999"})).page).toBe(2));
it("sin resultados",()=>expect(selectProducts(products,parseQuery({q:"zzzzzz"}))).toMatchObject({total:0,totalPages:0,items:[]}));
it("relacionados de la misma categoría",()=>{const p=products[0],r=relatedProducts(products,p);expect(r).toHaveLength(3);expect(r.every(x=>x.id!==p.id&&x.categoryId===p.categoryId)).toBe(true);});
it("URL sin parámetros por defecto",()=>expect(catalogHref(parseQuery({page:"1",sort:"relevance"}))).toBe("/products"));
it("valores repetidos toman el primero",()=>expect(parseQuery({q:["monitor","mouse"]}).q).toBe("monitor"));
});
describe("favoritos",()=>{it("valida y deduplica IDs",()=>expect(decodeFavorites(encodeFavorites(["a","a","b"]),new Set(["a"]))).toEqual(["a"]));it("detecta datos corruptos",()=>expect(()=>decodeFavorites("no-json",new Set())).toThrow());});
