# Art API test links

Start the API on port `8080`, then open a link to test each API request:

- All paintings - (http://localhost:8080/api/paintings)
- Painting 433 - (http://localhost:8080/api/painting/433)
- Nonexistent painting - (http://localhost:8080/api/painting/43374534856)
- Paintings in gallery 7 - (http://localhost:8080/api/painting/gallery/7)
- Paintings in a nonexistent gallery - (http://localhost:8080/api/painting/gallery/43374534856)
- Paintings by artist 106 - (http://localhost:8080/api/painting/artist/106)
- Paintings by a nonexistent artist - (http://localhost:8080/api/painting/artist/43374534856)
- Paintings from 1850 to 1900 - (http://localhost:8080/api/painting/year/1850/1900)
- Paintings from 2200 to 2400 - (http://localhost:8080/api/painting/year/2200/2400)
- Paintings with "self" in the title - (http://localhost:8080/api/painting/title/self)
- Title search with no expected matches - (http://localhost:8080/api/painting/title/dfjkghdfkgh)
- Paintings with color NAPA - (http://localhost:8080/api/painting/color/NAPA)
- Paintings with color coffee bean - (http://localhost:8080/api/painting/color/coffee%20bean)
- Color search with no expected matches - (http://localhost:8080/api/painting/color/kcvhvxchbkcj)
- All artists - (http://localhost:8080/api/artists)
- Artists from the Netherlands - (http://localhost:8080/api/artists/Netherlands)
- Artist country search with no expected matches - (http://localhost:8080/api/artists/sdfjjsdf)
- All galleries - (http://localhost:8080/api/galleries)
- Galleries in France - (http://localhost:8080/api/galleries/france)
- Gallery country search with no expected matches - (http://localhost:8080/api/galleries/kcvhvxchbkcj)
