export const categoryIds = ["computacion","audio","telefonia","perifericos","electronica","accesorios"] as const;
export type CategoryId = typeof categoryIds[number];
export const availabilityValues = ["available","limited","unavailable"] as const;
export type Availability = typeof availabilityValues[number];
export const sortValues = ["relevance","price-asc","price-desc","name-asc"] as const;
export type Sort = typeof sortValues[number];
export interface Category { id: CategoryId; name: string; }
export interface ProductImage { src: string; alt: string; width: number; height: number; }
export interface Specification { label: string; value: string; }
export interface Product { id: string; slug: string; name: string; categoryId: CategoryId; description: string; priceCLP: number; availability: Availability; images: ProductImage[]; specifications: Specification[]; featured: boolean; }
export type ProductCardData = Pick<Product,"id"|"slug"|"name"|"categoryId"|"priceCLP"|"availability"> & {image: ProductImage};
export interface CatalogQuery { q: string; category?: CategoryId; minPrice?: number; maxPrice?: number; availability?: Availability; sort: Sort; page: number; }
export interface CatalogResult { items: Product[]; total: number; page: number; pageSize: number; totalPages: number; }
export const PAGE_SIZE = 12;
export const availabilityLabels: Record<Availability,string> = {available:"Disponible",limited:"Pocas unidades",unavailable:"No disponible"};
export function toCard(p: Product): ProductCardData { return {id:p.id,slug:p.slug,name:p.name,categoryId:p.categoryId,priceCLP:p.priceCLP,availability:p.availability,image:p.images[0]}; }
