# GymTrack

## Sistemos paskirtis

Projekto tikslas – padėti sporto salės lankytojams sekti savo treniruotes ir daromą fizinę pažangą.

Veikimo principas – platformą sudaro dvi dalys: internetinė aplikacija, kuria naudosis naudotojai bei administratoriai, ir aplikacijų programavimo sąsaja (API).

Bet kuris naudotojas (net ir neprisijungęs) gali peržiūrėti bendrą pratimų sąrašą. Norėdamas kurti treniruotes naudotojas turi prisiregistruoti/prisijungti. Prisijungęs naudotojas gali kurti savo treniruotes, įtraukti į jas pratimus iš bendro pratimų sąrašo ir kiekvienam pratimui įvesti atliktus setus. Taip pat gali peržiūrėti savo treniruočių istoriją bei pasirinkto pratimo progreso ataskaitą. Administratorius gali prižiūrėti bendrą pratimų sąrašą: kurti, redaguoti ir šalinti pratimus.

Taikomosios srities objektų hierarchija: Treniruotė → Treniruotės pratimas → Setas.

## Funkciniai reikalavimai

**Neprisijungęs sistemos naudotojas galės:**

1. Peržiūrėti platformos reprezentacinį puslapį;
2. Peržiūrėti bendrą pratimų sąrašą su filtravimu pagal raumenų grupę;
3. Prisiregistruoti ir prisijungti prie internetinės aplikacijos.

**Prisijungęs sistemos naudotojas galės:**

1. Atsijungti nuo internetinės aplikacijos;
2. Sukurti, peržiūrėti, redaguoti ir pašalinti savo treniruotę (data, trukmė, pavadinimas, aprašymas);
3. Peržiūrėti savo treniruočių sąrašą su filtravimu pagal datą bei puslapiavimu;
4. Pridėti į treniruotę pratimus iš bendro pratimų sąrašo (eilės numeris, pastabos), juos peržiūrėti, redaguoti ir pašalinti;
5. Kiekvienam treniruotės pratimui pridėti setus (eilės numeris, svoris, pakartojimų skaičius), juos peržiūrėti, redaguoti ir pašalinti;
6. Peržiūrėti savo progreso ataskaitą konkrečiam pratimui (svorio ir pakartojimų kitimą laike).

**Administratorius galės (papildomai prie prisijungusio naudotojo funkcijų):**

1. Sukurti naują pratimą bendrame pratimų sąraše (pavadinimas, aprašymas, raumenų grupė);
2. Redaguoti ir pašalinti pratimus iš bendro pratimų sąrašo.

## Diegimo diagrama

Žemiau pateiktoje diegimo diagramoje pavaizduota „GymTrack“ sistemos architektūra: naudotojas per naršyklę jungiasi prie Azure serveryje veikiančių komponentų – Web serverio, pateikiančio React aplikaciją, ir „GymTrack“ API, kuris duomenims saugoti naudoja PostgreSQL duomenų bazę.

![Sistemos „GymTrack“ diegimo diagrama](diagrama.png)

_1 pav. Sistemos „GymTrack“ diegimo diagrama_

## Pasirinktų technologijų aprašymas

Pasirinktos technologijos:

- **Backend: ASP.NET Core (C#)** – plačiai naudojamas API karkasas, turintis įrankius prisijungimo/autorizacijos funkcijoms realizuoti;
- **Duomenų bazė: PostgreSQL** – patikima, plačiai naudojama duomenų bazių valdymo sistema;
- **Frontend: React** – populiarus karkasas, skirtas kurti vartotojo sąsajas iš pakartotinai naudojamų komponentų;
- **Autorizacija: JWT** – žetonais paremta autorizacijos sistema, kuri leidžia naudotojui likti prisijungusiam.

## Paleidimas

Reikia .NET 10 SDK ir Docker.

```bash
docker compose up -d          # PostgreSQL
cd backend/GymTrack.Api
dotnet run                    # API: http://localhost:5244
```

Migracijos ir pradiniai duomenys sukuriami automatiškai. API dokumentacija: `http://localhost:5244/scalar/v1`.

## API

OpenAPI specifikacija: [docs/openapi.json](docs/openapi.json).

| Resursas             | Adresas                                                             | Metodai                                  |
| -------------------- | ------------------------------------------------------------------- | ---------------------------------------- |
| Pratimai             | `/api/exercises`                                                    | GET (`?muscleGroup=`), POST              |
|                      | `/api/exercises/{id}`                                               | GET, PUT, DELETE                         |
|                      | `/api/exercises/{id}/progress`                                      | GET (`?from=&to=`)                       |
| Treniruotės          | `/api/workouts`                                                     | GET (`?from=&to=&page=&pageSize=`), POST |
|                      | `/api/workouts/{id}`                                                | GET, PUT, DELETE                         |
| Treniruotės pratimai | `/api/workouts/{workoutId}/exercises`                               | GET, POST                                |
|                      | `/api/workouts/{workoutId}/exercises/{id}`                          | GET, PUT, DELETE                         |
| Setai                | `/api/workouts/{workoutId}/exercises/{workoutExerciseId}/sets`      | GET, POST                                |
|                      | `/api/workouts/{workoutId}/exercises/{workoutExerciseId}/sets/{id}` | GET, PUT, DELETE                         |

## Testavimas

Postman kolekcija su testais visiems prieigos taškams: [postman/GymTrack.postman_collection.json](postman/GymTrack.postman_collection.json).

Kolekciją reikia importuoti į Postman ir paleisti per **Run collection**. Ji pati susikuria testinius duomenis, patikrina atsakymus ir pabaigoje duomenis ištrina.
