import Image from "next/image";
import Link from "next/link";
import {heroImage} from "../../catalog/data/editorial";
export function Hero(){return <section className="hero"><div className="hero-copy"><p className="eyebrow">Tecnología que te acompaña</p><h1>Tecnología y accesorios para tu día a día</h1><p>Un catálogo de computación, audio y electrónica. Descubre productos y sus características con calma.</p><Link className="primary-button" href="/products">Explorar catálogo →</Link></div><Image src={heroImage.src} alt={heroImage.alt} width={heroImage.width} height={heroImage.height} sizes="(max-width: 760px) 100vw, 58vw" priority/></section>}
