/* Module for handling specific routes for painting, artist and gallery data */
import { paintings, artists, galleries } from './art-data-provider-es.mjs';
// error messages need to be returned in JSON format
const jsonMessage = (msg) => {
 return { message : msg };
};

const handleAllPaintings = (app) => {
 app.get('/api/paintings', (req, resp) => { resp.json(paintings) } );
};

const handleSinglePainting = (app) => {
 app.get('/api/painting/:id', (req, resp) => {
 const id = req.params.id;
 const matches = paintings.filter(p =>
  String(p.paintingID) === id);
 if (matches.length > 0) {
  resp.json(matches[0]);
 } 
 else {
  resp.json(jsonMessage(`No paintings found with the given criteria`));
 }
 });
};

const handleGalleryPaintings = (app) => {
 app.get('/api/painting/gallery/:id', (req, resp) => {
 const id = req.params.id;
 const matches = paintings.filter(p =>
  String(p.gallery.galleryID) === id);
 if (matches.length > 0) {
  resp.json(matches);
 } 
 else {
  resp.json(jsonMessage(`No paintings found with the given criteria`));
 }
 });
};

const handleArtistPaintings = (app) => {
 app.get('/api/painting/artist/:id', (req, resp) => {
 const id = req.params.id;
 const matches = paintings.filter(p =>
  String(p.artist.artistID) === id);
 if (matches.length > 0) {
  resp.json(matches);
 } 
 else {
  resp.json(jsonMessage(`No paintings found with the given criteria`));
 }
 });
};

const handleYearSearch = (app) => {
 app.get('/api/painting/year/:min/:max', (req, resp) => {
 const min = Number(req.params.min);
 const max = Number(req.params.max);
 let matches = [];
 if (Number.isFinite(min) && Number.isFinite(max)) {
  matches = paintings.filter(p => p.yearOfWork >= min && p.yearOfWork <= max);
 }
 if (matches.length > 0) {
  resp.json(matches);
 }
 else {
  resp.json(jsonMessage(
   `No paintings found with the given criteria`));
 }
 });
};

const handleTitleSearch = (app) => {
 app.get('/api/painting/title/:text', (req, resp) => {
 const text = req.params.text.toLowerCase();
 const matches = paintings.filter(p =>
  p.title.toLowerCase().includes(text));
 if (matches.length > 0) {
  resp.json(matches);
 } 
 else {
  resp.json(jsonMessage(`No paintings found with the given criteria`));
 }
 });
};

const handleColorSearch = (app) => {
 app.get('/api/painting/color/:name', (req, resp) => {
 const color = req.params.name.toLowerCase();
 const matches = paintings.filter(p =>
  p.details.annotation.dominantColors.some(c =>
   c.name.toLowerCase() === color));
 if (matches.length > 0) {
  resp.json(matches);
 } 
 else {
  resp.json(jsonMessage(`No paintings found with the given criteria`));
 }
 });
};

const handleAllArtists = (app) => {
 app.get('/api/artists', (req, resp) => { resp.json(artists) } );
};

const handleArtistCountrySearch = (app) => {
 app.get(['/api/artists/:country'], (req, resp) => {
 const country = req.params.country.toLowerCase();
 const matches = artists.filter(a =>
  a.Nationality.toLowerCase() === country);
 if (matches.length > 0) {
  resp.json(matches);
 } 
 else {
  resp.json(jsonMessage(`No artists found with the given criteria`));
 }
 });
};

const handleAllGalleries = (app) => {
 app.get('/api/galleries', (req, resp) => { resp.json(galleries) } );
};

const handleGalleryCountrySearch = (app) => {
 app.get(['/api/galleries/:country'], (req, resp) => {
 const country = req.params.country.toLowerCase();
 const matches = galleries.filter(g =>
  g.GalleryCountry.toLowerCase() === country);
 if (matches.length > 0) {
  resp.json(matches);
 } 
 else {
  resp.json(jsonMessage(`No galleries found with the given criteria`));
 }
 });
};

const handleAllRoutes = (app) => {
 handleAllPaintings(app);
 handleSinglePainting(app);
 handleGalleryPaintings(app);
 handleArtistPaintings(app);
 handleYearSearch(app);
 handleTitleSearch(app);
 handleColorSearch(app);
 handleAllArtists(app);
 handleArtistCountrySearch(app);
 handleAllGalleries(app);
 handleGalleryCountrySearch(app);
};

export {
 handleAllRoutes
};
