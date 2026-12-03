
import EventEmitter from "node:events";

const emitter = new EventEmitter();

emitter.on("download", (status) => {
    if (status) {
        console.log('Download Completed')
    }else{
        console.log('Download Failed')
    }
})

console.log('Downloading...')
const downloadStatus = true
emitter.emit("download",downloadStatus)