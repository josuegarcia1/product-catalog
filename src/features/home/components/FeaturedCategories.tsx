import Image from "next/image";
import Link from "next/link";
import type {Category,Product} from "../../catalog/domain/models";
const highlights = [
 {id:"computacion",description:"Rendimiento para tus proyectos"},
 {id:"audio",description:"Sonido que te conecta"},
 {id:"telefonia",description:"Tecnología siempre contigo"},
] as const;
export function FeaturedCategories({categories,products}:{categories:Category[];products:Product[]}){
 return <section className="shell featured-category-section" aria-labelledby="featured-category-title">
  <div className="section-heading"><h2 id="featured-category-title">Explora por categoría</h2><Link href="/products">Ver todas las categorías →</Link></div>
  <div className="featured-category-grid">{highlights.map(item=>{
   const category=categories.find(c=>c.id===item.id);
   const product=products.find(p=>p.categoryId===item.id&&p.featured);
   if(!category||!product)return null;
   const image=product.images[0];
   return <Link key={item.id} className="featured-category-card" href={"/products?category="+item.id}>
     <Image src={image.src} width={image.width} height={image.height} alt="" sizes="(max-width:760px) 40vw, 160px"/>
     <span className="featured-category-copy"><strong>{category.name}</strong><span>{item.description}</span><span className="category-arrow" aria-hidden="true">→</span></span>
   </Link>;
  })}</div>
 </section>;
}
