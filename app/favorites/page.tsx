import type {Metadata} from "next";
import {FavoritesView} from "../../src/features/favorites/FavoritesView";
import {products,categories} from "../../src/features/catalog/data/products";
import {toCard} from "../../src/features/catalog/domain/models";
export const metadata:Metadata={title:"Favoritos",robots:{index:false,follow:false}};
export default function Favorites(){return <div className="shell section-space"><h1>Mis favoritos</h1><p>Tu selección se guarda solamente en este navegador.</p><FavoritesView items={products.map(toCard)} categories={categories}/></div>}
