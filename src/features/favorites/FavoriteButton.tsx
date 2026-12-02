"use client";
import {useFavorites} from "./provider";
export function FavoriteButton({id,name}:{id:string;name:string}){const {ids,ready,toggle}=useFavorites();const saved=ids.includes(id);return <button type="button" className="favorite-button" aria-label={(saved?"Quitar de favoritos: ":"Guardar en favoritos: ")+name} aria-pressed={saved} disabled={!ready} onClick={()=>toggle(id)}><span aria-hidden="true">{saved?"♥":"♡"}</span></button>}
