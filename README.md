# GymTrack

## Sistemos paskirtis
 
Projekto tikslas – padėti sporto salės lankytojams sekti savo treniruotes ir daromą fizinę pažangą.
 
Veikimo principas – platformą sudaro dvi dalys: internetinė aplikacija, kuria naudosis naudotojai, treneriai, administratoriai, bei aplikacijų programavimo sąsaja (API).
 
Bet kuris naudotojas (net ir neprisijungęs) gali peržiūrėti bendrą pratimų sąrašą. Norėdamas kurti treniruotes naudotojas turi prisiregistruoti/prisijungti. Prisijungęs naudotojas gali kurti savo treniruotes su konkrečiais pratimais (bendrais arba asmeniniais) ir pratimų setais. Taip pat gali peržiūrėti savo treniruočių istoriją bei progreso ataskaitą kiekvienam pratimui. Treneris gali valdyti bendrą pratimų sąrašą ir peržiūrėti jam priskirtus naudotojus bei jų atliktas treniruotes. Administratorius gali matyti visus sistemos naudotojus, keisti jų roles, priskirti naudotojus treneriams bei pašalinti naudotojų paskyras.
 
## Funkciniai reikalavimai
 
**Neprisijungęs sistemos naudotojas galės:**
1. Peržiūrėti platformos reprezentacinį puslapį;
2. Peržiūrėti bendrą pratimų sąrašą su filtravimu pagal raumenų grupę;
3. Prisijungti arba prisiregistruoti prie internetinės aplikacijos.

**Prisijungęs sistemos naudotojas galės:**
1. Atsijungti nuo internetinės aplikacijos;
2. Sukurti treniruotę (data, trukmė, tipas, pastabos);
3. Pridėti į treniruotę pratimų iš bendro pratimų sąrašo arba asmeninių pratimų (galima pridėti pastabas);
4. Kiekvienam pratimui pridėti setus (svoris, pakartojimų skaičius, poilsio laikas);
5. Peržiūrėti, redaguoti, pašalinti savo treniruotę, jos pratimus bei setus;
6. Peržiūrėti savo treniruočių sąrašą su filtravimu (pagal datą, pratimą, raumenų grupę) bei puslapiavimu;
7. Sukurti, peržiūrėti, redaguoti, pašalinti asmeninį pratimą;
8. Peržiūrėti savo progreso ataskaitą konkrečiam pratimui (svorio/pakartojimų kitimą laike).

**Treneris galės (papildomai prie registruoto naudotojo funkcijų):**
1. Pridėti, redaguoti, pašalinti pratimą bendrame pratimų sąraše;
2. Peržiūrėti jam priskirtų naudotojų sąrašą ir jų treniruotes.

**Administratorius galės (papildomai prie trenerio funkcijų):**
1. Peržiūrėti visų sistemos naudotojų sąrašą;
2. Priskirti naudotoją treneriui, keisti naudotojo rolę;
3. Pašalinti naudotojo paskyrą.

## Diegimo diagrama
 
Žemiau pateiktoje diegimo diagramoje pavaizduota „GymTrack“ sistemos architektūra: naudotojas per naršyklę jungiasi prie Azure serveryje veikiančių komponentų – Web serverio, pateikiančio React aplikaciją, ir „GymTrack“ API, kuris duomenims saugoti naudoja PostgreSQL duomenų bazę.
 
![Sistemos „GymTrack“ diegimo diagrama](diagrama.png)
 
*1 aav. Sistemos „GymTrack“ diegimo diagrama*
 
## Pasirinktų technologijų aprašymas
 
Pasirinktos technologijos:
- **Backend: ASP.NET Core (C#)** – plačiai naudojamas API karkasas, turintis įrankius prisijungimo/autorizacijos funkcijoms realizuoti;
- **Duomenų bazė: PostgreSQL** – patikima, plačiai naudojama duomenų bazių valdymo sistema;
- **Frontend: React** – populiarus karkasas, skirtas kurti vartotojo sąsajas iš pakartotinai naudojamų komponentų;
- **Autorizacija: JWT** – žetonais paremta autorizacijos sistema, kuri leidžia naudotojui likti prisijungusiam.