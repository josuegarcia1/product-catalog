import { categoryIds, availabilityValues, sortValues, PAGE_SIZE, type CatalogQuery, type CatalogResult, type Product } from "./models";
export type RawQuery = Record<string,string|string[]|undefined>;
const first = (s: string|string[]|undefined) => Array.isArray(s) ? s[0] : s;
function integer(s: string|undefined): number|undefined { if (!s || !/^\d+$/.test(s)) return; const n=Number(s); return Number.isSafeInteger(n) ? n : undefined; }
function member<T extends string>(s:string|undefined, values:readonly T[]): T|undefined { return values.find(v=>v===s); }
export function parseQuery(raw:RawQuery): CatalogQuery {
 let minPrice=integer(first(raw.minPrice)), maxPrice=integer(first(raw.maxPrice));
 if(minPrice!==undefined && maxPrice!==undefined && minPrice>maxPrice) [minPrice,maxPrice]=[maxPrice,minPrice];
 return {q:(first(raw.q)??"").trim().slice(0,120),category:member(first(raw.category),categoryIds),minPrice,maxPrice,availability:member(first(raw.availability),availabilityValues),sort:member(first(raw.sort),sortValues)??"relevance",page:Math.max(1,integer(first(raw.page))??1)};
}
export function catalogHref(q:CatalogQuery): string {
 const p=new URLSearchParams();
 if(q.q) p.set("q",q.q);
 if(q.category) p.set("category",q.category);
 if(q.minPrice!==undefined) p.set("minPrice",String(q.minPrice));
 if(q.maxPrice!==undefined) p.set("maxPrice",String(q.maxPrice));
 if(q.availability) p.set("availability",q.availability);
 if(q.sort!=="relevance") p.set("sort",q.sort);
 if(q.page!==1) p.set("page",String(q.page));
 return "/products"+(p.size?"?"+p.toString():"");
}
const normal=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("es-CL");
const byName=(a:Product,b:Product)=>a.name.localeCompare(b.name,"es-CL")||a.slug.localeCompare(b.slug);
function score(p:Product,tokens:string[]): number {
 const n=normal(p.name),s=normal(p.specifications.map(x=>x.label+" "+x.value).join(" ")),d=normal(p.description);
 let total=0;
 for(const token of tokens){const v=n.includes(token)?3:s.includes(token)?2:d.includes(token)?1:0;if(!v)return -1;total+=v;}
 return total;
}
export function selectProducts(products:readonly Product[],q:CatalogQuery):CatalogResult{
 const tokens=normal(q.q).split(/\s+/).filter(Boolean);
 const rows=products.map(p=>({p,score:score(p,tokens)})).filter(({p,score})=>score>=0&&(!q.category||p.categoryId===q.category)&&(!q.availability||p.availability===q.availability)&&(q.minPrice===undefined||p.priceCLP>=q.minPrice)&&(q.maxPrice===undefined||p.priceCLP<=q.maxPrice));
 rows.sort((a,b)=>{let order=0;switch(q.sort){case "price-asc":order=a.p.priceCLP-b.p.priceCLP;break;case "price-desc":order=b.p.priceCLP-a.p.priceCLP;break;case "name-asc":break;default:order=tokens.length?b.score-a.score:Number(b.p.featured)-Number(a.p.featured);}return order||byName(a.p,b.p);});
 const total=rows.length,totalPages=Math.ceil(total/PAGE_SIZE),page=Math.min(q.page,Math.max(1,totalPages));
 return {items:rows.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE).map(r=>r.p),total,page,pageSize:PAGE_SIZE,totalPages};
}
export function relatedProducts(products:readonly Product[],p:Product):Product[]{return products.filter(x=>x.categoryId===p.categoryId&&x.id!==p.id).sort(byName).slice(0,3);}
