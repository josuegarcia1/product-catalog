"use client";
import {useFavorites} from "./provider";
import {ProductGrid} from "../catalog/components/ProductGrid";
import {EmptyState} from "../../shared/components/EmptyState";
import type {ProductCardData,Category} from "../catalog/domain/models";
export function FavoritesView({items,categories}:{items:ProductCardData[];categories:Category[]}){const {ids,ready}=useFavorites();if(!ready)return <p role="status">Cargando favoritos locales…</p>;const selected=items.filter(p=>ids.includes(p.id));return selected.length?<><p>{selected.length} productos guardados</p><ProductGrid items={selected} categories={categories}/></>:<EmptyState title="Todavía no tienes favoritos" description="Selecciona el corazón de un producto para guardarlo en este navegador."/>}
