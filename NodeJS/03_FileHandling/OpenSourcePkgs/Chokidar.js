
import chokidar from 'chokidar';
let location = process.cwd()
const watcher = chokidar.watch(location, { ignoreInitial: true });

watcher.on('all', (event, path) => console.log(event, path));

/* 
Event	-   Fires when
add	    -   A file is created
change	-   A file is modified
unlink	-   A file is deleted
addDir	-   A folder is created
unlinkDir-	A folder is deleted
ready	-   The first scan is done
error	-   Watching fails
*/

setTimeout(() => {
    watcher.close()
},5000)