const fs = require("node:fs")
const path = require("node:path")
const fileName = "Prithvi.txt"
const text = "Hello my name is Prithvi Beldar, I study BCA and I love coding"


// --------- Blocking operation for files ---------

/*
create -> write / Overwrite
read
update -> append
rename 
delete -> unlink
*/

fs.writeFileSync(fileName, text)
console.log(fs.readFileSync(path.resolve(fileName),"utf-8"))

console.log('\n');

fs.writeFileSync(fileName, `${text} \n random bullshit go!`)
console.log(fs.readFileSync(path.resolve(fileName),"utf-8"))

console.log('\n');

fs.appendFileSync(path.resolve(process.cwd(),fileName),'- Thats is the dialoge of moonknight and not me!')
console.log(fs.readFileSync(path.resolve(fileName),"utf-8"))

// fs.renameSync(fileName,"Myfile.txt")

// fs.rmSync("Myfile.txt")
// or non-empty file - > always use Unlink

// --------- Blocking operation for directories ---------

/*
make directory
read directory
open directory
rename directory
remove directory
*/

// fs.mkdirSync(path.join(process.cwd(),"Mydir"))
// fs.mkdirSync(path.join(process.cwd(),"Mydir2/idk"), {recursive: true})
// fs.mkdirSync(path.join(process.cwd(),"Mydir2/isk"), {recursive: true})

console.log(fs.readdirSync(path.resolve("Mydir2")))

const dir = fs.opendirSync(path.resolve("Mydir2","idk"))

console.log(dir.readSync().name);

dir.closeSync()

// fs.renameSync("Mydir", "Mydirectory")
// fs.rmdirSync("Mydirectory")

console.log(fs.statSync("Mydir2"))
console.log(fs.existsSync("Mydir"))

