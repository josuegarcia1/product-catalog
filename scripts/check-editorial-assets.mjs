import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {join} from "node:path";
import {createHash} from "node:crypto";
const root=fileURLToPath(new URL("../",import.meta.url));
const m=JSON.parse(readFileSync(join(root,"public/images/editorial/manifest.json"),"utf8"));
if(m.version!==1)throw new Error("Manifest desconocido");
const entries=Object.entries(m.products??{});
if(!entries.length&&!m.hero){if(process.argv.includes("--required"))throw new Error("Paquete D04 no importado");console.warn("D04 pendiente: se mantienen SVG provisionales");process.exit(0);}
const slugs=["notebook-14","monitor-27","mini-pc","ssd-1tb","audifonos-anc","earbuds","parlante","microfono","smartphone-5g","smartphone-lite","smartphone-pro","smartphone-plus","teclado-mecanico","mouse-ergonomico","webcam-hd","mousepad","esp32","arduino","sensor","multimetro","hub-usbc","cargador-usbc","cable-usbc","soporte"];
if(entries.length!==24||!m.hero)throw new Error("Paquete incompleto");
const records=[[m.hero,"hero"]];
for(const slug of slugs){const images=m.products[slug];if(!Array.isArray(images)||images.length!==2)throw new Error("Falta "+slug);records.push([images[0],slug],[images[1],slug+"-detail"]);}
for(const [record,name] of records){if(record.src!=="/images/editorial/"+name+".webp"||!Number.isInteger(record.width)||record.width<1||!Number.isInteger(record.height)||record.height<1)throw new Error("Manifest inválido: "+name);const bytes=readFileSync(join(root,"public",record.src.slice(1)));if(bytes.length!==record.bytes||createHash("sha256").update(bytes).digest("hex")!==record.sha256)throw new Error("Hash inválido: "+name);}
console.log("49/49 recursos WebP verificados");
