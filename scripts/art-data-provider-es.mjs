// in an ES module, we have to use ES module syntax also
import {readFile} from 'fs/promises';
// these variables are local to the module
const paintingsFilename =
 process.env.PAINTINGS_DATAFILE || 'paintings-nested.json';
const paintingsJsonPath =
 new URL('../data/' + paintingsFilename, import.meta.url);
const artistsFilename =
 process.env.ARTISTS_DATAFILE || 'artists.json';
const artistsJsonPath =
 new URL('../data/' + artistsFilename, import.meta.url);
const galleriesFilename =
 process.env.GALLERIES_DATAFILE || 'galleries.json';
const galleriesJsonPath =
 new URL('../data/' + galleriesFilename, import.meta.url);
const encoding = 'utf8';
// this will be available to users of this module
let paintings;
let artists;
let galleries;

try {
 const jsonData = await readFile(paintingsJsonPath, encoding);
 paintings = JSON.parse(jsonData);
} catch {
 console.log('error reading json file');
}

try {
 const jsonData = await readFile(artistsJsonPath, encoding);
 artists = JSON.parse(jsonData);
} catch {
 console.log('error reading json file');
}

try {
 const jsonData = await readFile(galleriesJsonPath, encoding);
 galleries = JSON.parse(jsonData);
} catch {
 console.log('error reading json file');
}

// here we indicate which identifier will be public
export {
 paintings,
 artists,
 galleries
};