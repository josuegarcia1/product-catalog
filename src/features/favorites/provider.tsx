"use client";
import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";
import { decodeFavorites,encodeFavorites,FAVORITES_KEY } from "./storage";
type Snapshot={ids:string[];ready:boolean;warning:boolean};
const initial:Snapshot={ids:[],ready:false,warning:false};
function makeStore(knownIds:string[]){
 const known=new Set(knownIds),listeners=new Set<()=>void>();
 let state=initial, writable=true;
 function emit(next:Snapshot){state=next;listeners.forEach(fn=>fn());}
 function load(){try{const ids=decodeFavorites(window.localStorage.getItem(FAVORITES_KEY),known);writable=true;emit({ids,ready:true,warning:false});}catch{writable=false;emit({...state,ready:true,warning:true});}}
 function storage(e:StorageEvent){if(e.key===FAVORITES_KEY||e.key===null)load();}
 return {
  getSnapshot:()=>state,getServerSnapshot:()=>initial,
  subscribe(fn:()=>void){listeners.add(fn);if(listeners.size===1){window.addEventListener("storage",storage);if(!state.ready)load();}return ()=>{listeners.delete(fn);if(!listeners.size)window.removeEventListener("storage",storage);};},
  toggle(id:string){if(!state.ready||!known.has(id))return;const ids=state.ids.includes(id)?state.ids.filter(x=>x!==id):[...state.ids,id];let warning=state.warning;if(writable){try{window.localStorage.setItem(FAVORITES_KEY,encodeFavorites(ids));}catch{writable=false;warning=true;}}emit({ids,ready:true,warning});}
 };
}
type Store=ReturnType<typeof makeStore>;
const Context=createContext<Store|null>(null);
export function FavoritesProvider({knownIds,children}:{knownIds:string[];children:ReactNode}){const [store]=useState(()=>makeStore(knownIds));return <Context.Provider value={store}>{children}</Context.Provider>}
export function useFavorites(){const store=useContext(Context);if(!store)throw new Error("FavoritesProvider requerido");const snapshot=useSyncExternalStore(store.subscribe,store.getSnapshot,store.getServerSnapshot);return {...snapshot,toggle:store.toggle};}
export function StorageNotice(){const {warning}=useFavorites();return warning?<div className="storage-notice" role="status">No se pudo utilizar el almacenamiento local. Los cambios de favoritos pueden perderse al recargar.</div>:null}
