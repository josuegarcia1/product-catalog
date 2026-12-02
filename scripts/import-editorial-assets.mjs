import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from "node:fs";
import {resolve,join} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
const root=fileURLToPath(new URL("../",import.meta.url));
const source=process.argv[2];
if(!source)throw new Error("Uso: node scripts/import-editorial-assets.mjs <carpeta ZIP extraída>");
const input=resolve(source);
const manifest=JSON.parse(readFileSync(join(input,"manifest.json"),"utf8"));
const slugs=["notebook-14","monitor-27","mini-pc","ssd-1tb","audifonos-anc","earbuds","parlante","microfono","smartphone-5g","smartphone-lite","smartphone-pro","smartphone-plus","teclado-mecanico","mouse-ergonomico","webcam-hd","mousepad","esp32","arduino","sensor","multimetro","hub-usbc","cargador-usbc","cable-usbc","soporte"];
if(manifest.version!==1||Object.keys(manifest.products??{}).length!==24||!manifest.hero)throw new Error("Manifest incompleto");
const records=[];
for(const slug of slugs){const images=manifest.products[slug];if(!Array.isArray(images)||images.length!==2)throw new Error("Faltan imágenes: "+slug);records.push([slug,images[0]],[slug+"-detail",images[1]]);}
records.push(["hero",manifest.hero]);
for(const [name,item] of records){
 if(item.src!=="/images/editorial/"+name+".webp"||!Number.isInteger(item.width)||item.width<1||!Number.isInteger(item.height)||item.height<1)throw new Error("Ruta o dimensiones inválidas: "+name);
 const bytes=readFileSync(join(input,"public",item.src.slice(1)));
 if(bytes.length!==item.bytes||createHash("sha256").update(bytes).digest("hex")!==item.sha256)throw new Error("Integridad inválida: "+name);
 if(bytes.toString("ascii",0,4)!=="RIFF"||bytes.toString("ascii",8,12)!=="WEBP")throw new Error("Formato inválido: "+name);
}
const dest=join(root,"public","images","editorial");
mkdirSync(dest,{recursive:true});
for(const [name,item] of records)copyFileSync(join(input,"public",item.src.slice(1)),join(dest,name+".webp"));
writeFileSync(join(dest,"manifest.json"),JSON.stringify(manifest,null,2)+"\n","utf8");
console.log("49 WebP importados y verificados; revisa git diff antes de commit.");
