import {readFileSync} from "node:fs";
import {spawnSync} from "node:child_process";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("../",import.meta.url));
const pkg=JSON.parse(readFileSync(new URL("../package.json",import.meta.url),"utf8"));
if(process.versions.node.split(".")[0]!=="24"){console.error("Se requiere Node.js 24 LTS. Actual: "+process.version);process.exit(1);}
const npm=process.platform==="win32"?"npm.cmd":"npm";
function inspect(args){
 const r=spawnSync(npm,args,{cwd:root,stdio:"inherit",shell:process.platform==="win32",timeout:45000});
 if(r.error||r.status!==0){console.error("Falló: npm "+args.join(" "));process.exit(1);}
}
inspect(["--version"]);
for(const [name,version] of Object.entries({...pkg.dependencies,...pkg.devDependencies})){
 if(!/^\d+\.\d+\.\d+$/.test(version))throw new Error("Versión no exacta: "+name);
 inspect(["view",name+"@"+version,"version","engines","peerDependencies","--json","--fetch-retries=0","--fetch-timeout=15000"]);
}
console.log("Metadatos consultados. Resolver el árbol con npm install --package-lock-only; todavía no acredita compatibilidad ni instalación.");
