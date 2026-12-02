"use client";
import {useState} from "react";
import Image from "next/image";
import type {ProductImage} from "../../catalog/domain/models";
export function Gallery({images}:{images:ProductImage[]}){const [index,setIndex]=useState(0);const selected=images[index]??images[0];return <section aria-label="Galería de imágenes" className="gallery"><Image className="gallery-main" src={selected.src} alt={selected.alt} width={selected.width} height={selected.height} sizes="(max-width: 760px) 100vw, 50vw"/><div className="gallery-thumbs">{images.map((image,i)=><button type="button" key={image.src} aria-pressed={i===index} aria-label={"Mostrar imagen "+(i+1)} onClick={()=>setIndex(i)}><Image src={image.src} alt="" width={100} height={75}/></button>)}</div></section>}
