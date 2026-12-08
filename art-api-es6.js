import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as router from './scripts/art-router-es.mjs';
// create an express app
const app = express();
// ES6 modules don't have acces to __dirname global
const __dirname = path.dirname(fileURLToPath(import.meta.url));
// handle requests for static resources
app.use('/static', express.static(path.join(__dirname,'public')));
// set up route handling
router.handleAllRoutes(app);
// Use express to listen to port
let port = process.env.PORT;
app.listen(port, () => {
 console.log("Server running at port= " + port);
});