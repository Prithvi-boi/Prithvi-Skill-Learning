
import { globby, globbySync } from 'globby';
import path from "node:path";

let location = path.dirname(process.cwd())

let files = await globby(`*.md`, {cwd: location, absolute:true});

console.log(files);


