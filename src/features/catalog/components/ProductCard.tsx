import Image from "next/image";
import Link from "next/link";
import {availabilityLabels,type ProductCardData} from "../domain/models";
import {FavoriteButton} from "../../favorites/FavoriteButton";
import {formatCLP} from "../../../shared/lib/format";
export function ProductCard({product,categoryName}:{product:ProductCardData;categoryName:string}){return <article className="product-card" data-testid="product-card"><div className="product-image"><Link href={"/products/"+product.slug} aria-label={"Ver "+product.name}><Image src={product.image.src} alt={product.image.alt} width={product.image.width} height={product.image.height} sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 260px"/></Link><FavoriteButton id={product.id} name={product.name}/></div><div className="product-copy"><span className="eyebrow">{categoryName}</span><h3><Link href={"/products/"+product.slug}>{product.name}</Link></h3><strong className="price">{formatCLP(product.priceCLP)} CLP</strong><span className={"availability "+product.availability}>{availabilityLabels[product.availability]}</span></div></article>}
