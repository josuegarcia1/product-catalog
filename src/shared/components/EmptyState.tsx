import Link from "next/link";
export function EmptyState({title,description}:{title:string;description:string}){return <div className="empty-state"><h2>{title}</h2><p>{description}</p><Link className="primary-button" href="/products">Explorar catálogo</Link></div>}
