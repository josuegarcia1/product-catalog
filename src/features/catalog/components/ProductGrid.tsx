import {ProductCard} from "./ProductCard";
import type {ProductCardData,Category} from "../domain/models";
export function ProductGrid({items,categories}:{items:ProductCardData[];categories:Category[]}){return <div className="product-grid">{items.map(p=><ProductCard key={p.id} product={p} categoryName={categories.find(c=>c.id===p.categoryId)?.name??p.categoryId}/>)}</div>}
