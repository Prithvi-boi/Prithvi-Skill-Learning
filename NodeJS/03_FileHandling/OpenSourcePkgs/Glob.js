import { glob } from "node:fs";
import path from "node:path";

let location = path.dirname(process.cwd())

glob(`${location}/*.md`,  (err, matches) => {
    if (err) {
        console.error(err);
        return;
    }

    console.log(matches);
});

