# FACEIT Overlay Studio – paleidimas

**Made by Faustinas.** Nemokamas, vietinis CS2 transliacijų valdymo įrankis.

1. Išskleisk ZIP į pasirinktą aplanką, įsidiek Node.js 22+ iš https://nodejs.org/.
2. Windows: paleisk `START_WINDOWS.bat` arba aplanke atidaryk terminalą ir įrašyk `npm start`. macOS/Linux: `npm start` terminale.
3. Naršyklėje atidaryk http://127.0.0.1:3210. Be rakto galima naudoti demonstracinį režimą.
4. https://developers.faceit.com/ susikurk savo programėlę ir **Server-side API key**. Įrašyk savo FACEIT nickname ir savo raktą programos valdymo panelėje. Spausk Connect player.
5. OBS pridėk Browser Source (1920×1080), nukopijuok Stats overlay URL. Pridėk antrą Browser Source su Event overlay URL.
6. Peržiūroje pele perkelk statistikos ir įvykio valdiklius į norimas vietas. Pakeisk spalvą, dydį, rodomus laukus.
7. ACE/CLUTCH paleidžiami rankiniu būdu. MATCH WIN ir LEVEL UP automatiškai aptinkami periodiškai atnaujinant FACEIT duomenis. Galima paleisti ir rankiniu būdu. Funkcija neturi tiesioginės prieigos prie CS2 žaidimo.
8. Reset session pradeda naują statistiką. Programą laikyk įjungtą per visą transliaciją.

API raktas nelaikomas failuose ir nerodomas transliacijos sluoksnyje. Perkrovus Node serverį jį reikės įvesti iš naujo. Kiekvienas naudotojas pats sukonfigūruoja savo profilį. 127.0.0.1 yra kiekvieno naudotojo vietinė kompiuterio adreso sąsaja, ne autoriaus IP. Viešai nepublikuok savo API rakto. Nenaudok šio serverio viešame internete.

## Kaip įkelti į GitHub

1. Prisijunk prie https://github.com/new, pasirink repozitorijos pavadinimą, pvz. `faceit-overlay-studio`, Public. Kurdamas tuščią repozitoriją, nepridėk papildomo README ar licencijos, nes jie jau yra šiame aplanke.
2. Patikrink ZIP failų turinį; išskleisk failus. Įkelk visą išskleisto projekto turinį (įskaitant `.github`, `.gitignore`). Patogiausia per Git CLI arba GitHub Desktop. Neįkelk papildomų vietinių konfigūracijų ar raktų.
3. Patikrink, kad repozitorijos šaknyje matytųsi README.md, LICENSE, package.json, public/, src/ ir test/. README yra anglų kalba, kad projektą galėtų naudoti tarptautinė bendruomenė.
4. Išbandyk savo FACEIT profilį ir OBS; prireikus atidaryk realius Issues. Kviesk prisidėti tikrus žmones. Sukurta repozitorija savaime neužtikrina jokių kitos paslaugos nemokamos prieigos kriterijų.

`npm test` paleidžia automatinius testus su imituotu FACEIT atsaku. Tikras FACEIT prisijungimas ir OBS turi būti patikrinti naudotojo įrenginyje.
