import type {Metadata} from "next";
import Link from "next/link";
import {FeaturedCategories} from "../src/features/home/components/FeaturedCategories";
import {Hero} from "../src/features/home/components/Hero";
import {Categories} from "../src/features/home/components/Categories";
import {ProductGrid} from "../src/features/catalog/components/ProductGrid";
import {categories,products} from "../src/features/catalog/data/products";
import {toCard} from "../src/features/catalog/domain/models";
export const metadata:Metadata={alternates:{canonical:"/"}};
export default function Home(){return <><div className="shell"><Categories categories={categories}/></div><Hero/><FeaturedCategories categories={categories} products={products}/><section className="shell section-space"><div className="section-heading"><h2>Productos destacados</h2><Link href="/products">Ver catálogo completo →</Link></div><ProductGrid items={products.filter(p=>p.featured).map(toCard)} categories={categories}/></section></>}
