import Link from "next/link";
import type {Category} from "../../catalog/domain/models";
const symbols=["▱","♫","▯","⌨","▣","⌁"];
export function Categories({categories}:{categories:Category[]}){return <nav className="category-nav" aria-label="Categorías">{categories.map((c,i)=><Link key={c.id} href={"/products?category="+c.id}><span aria-hidden="true">{symbols[i]}</span>{c.name}</Link>)}</nav>}
