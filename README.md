# GymTrack

Veikianti sistema: https://gymtrack-mvrq.onrender.com (nemokamas serveris po neaktyvumo užmiega, todėl pirmas įkėlimas gali užtrukti iki minutės).

## Sistemos paskirtis

Projekto tikslas – padėti sporto salės lankytojams sekti savo treniruotes ir daromą fizinę pažangą.

Veikimo principas – platformą sudaro dvi dalys: internetinė aplikacija, kuria naudosis naudotojai bei administratoriai, ir aplikacijų programavimo sąsaja (API).

Bet kuris naudotojas (net ir neprisijungęs) gali peržiūrėti bendrą pratimų sąrašą. Norėdamas kurti treniruotes naudotojas turi prisiregistruoti/prisijungti. Prisijungęs naudotojas gali kurti savo treniruotes, įtraukti į jas pratimus iš bendro pratimų sąrašo ir kiekvienam pratimui įvesti atliktus setus. Taip pat gali peržiūrėti savo treniruočių istoriją bei pasirinkto pratimo progreso ataskaitą. Administratorius gali prižiūrėti bendrą pratimų sąrašą: kurti, redaguoti ir šalinti pratimus.

Taikomosios srities objektų hierarchija: Treniruotė → Treniruotės pratimas → Setas.

## Funkciniai reikalavimai

**Neprisijungęs sistemos naudotojas galės:**

1. Peržiūrėti platformos reprezentacinį puslapį;
2. Peržiūrėti bendrą pratimų sąrašą su filtravimu pagal raumenų grupę;
3. Prisiregistruoti (vardas, el. paštas, slaptažodis) ir prisijungti prie internetinės aplikacijos.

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

## Sistemos architektūra

Žemiau pateiktoje diegimo diagramoje pavaizduota „GymTrack“ sistemos architektūra: naudotojas per naršyklę HTTPS protokolu jungiasi prie Render debesyje veikiančio Docker konteinerio. Jame veikia „GymTrack“ API (ASP.NET Core Runtime), kuris kartu pateikia ir sukompiliuotą React aplikaciją, todėl abi dalys pasiekiamos tuo pačiu adresu. Duomenims saugoti API naudoja Neon debesyje veikiančią PostgreSQL duomenų bazę.

![Sistemos „GymTrack“ diegimo diagrama](docs/diegimo_diagrama.png)

_1 pav. Sistemos „GymTrack“ diegimo diagrama_

## Pasirinktų technologijų aprašymas

Pasirinktos technologijos:

- **Backend: ASP.NET Core (C#)** – plačiai naudojamas API karkasas, turintis įrankius prisijungimo/autorizacijos funkcijoms realizuoti;
- **Duomenų bazė: PostgreSQL** – patikima, plačiai naudojama duomenų bazių valdymo sistema;
- **Frontend: React + TypeScript (Vite), Mantine** – populiarus karkasas, skirtas kurti vartotojo sąsajas iš pakartotinai naudojamų komponentų, su paruoštų komponentų biblioteka;
- **Autorizacija: JWT** – žetonais paremta autorizacijos sistema, kuri leidžia naudotojui likti prisijungusiam;
- **Talpinimas: Render (Docker) + Neon (PostgreSQL)** – debesų paslaugos su nemokamais planais.

## Paleidimas

Reikia .NET 10 SDK, Node.js ir Docker:

```bash
docker compose up -d          # PostgreSQL
cd backend/GymTrack.Api
dotnet run                    # API: https://localhost:7160
```

Migracijos ir pradiniai duomenys sukuriami automatiškai. API dokumentacija: `https://localhost:7160/scalar/v1`.

Naudotojo sąsaja (kitame terminale, kol veikia API):

```bash
cd frontend
npm install
npm run dev                   # http://localhost:5173
```

Vite užklausas į `/api` persiunčia paleistam API.

Testiniai naudotojai:

| El. paštas          | Slaptažodis | Rolė  |
| ------------------- | ----------- | ----- |
| `admin@gymtrack.lt` | `Admin123!` | Admin |
| `jonas@gymtrack.lt` | `User123!`  | User  |
| `ieva@gymtrack.lt`  | `User123!`  | User  |

## Diegimas

Sistema talpinama Render platformoje kaip vienas Docker konteineris: `Dockerfile` sukompiliuoja React aplikaciją ir įdeda ją į API `wwwroot` katalogą, todėl API ir naudotojo sąsaja pasiekiami tuo pačiu adresu. Duomenų bazė - Neon PostgreSQL. Kiekvienas pakeitimas `main` šakoje įdiegiamas automatiškai.

Render aplinkos kintamieji:

| Kintamasis                    | Paskirtis                        |
| ----------------------------- | -------------------------------- |
| `ConnectionStrings__Default`  | PostgreSQL prisijungimo eilutė   |
| `Jwt__Key`                    | JWT pasirašymo raktas            |
| `Frontend__AllowedOrigins__0` | Sistemos adresas (CSRF apsaugai) |
| `PORT`                        | `8080`                           |

## API

OpenAPI specifikacija su užklausų ir atsakymų pavyzdžiais: [docs/api-spec.yaml](docs/api-spec.yaml).

| Resursas             | Adresas                                                             | Metodai                                  |
| -------------------- | ------------------------------------------------------------------- | ---------------------------------------- |
| Autentifikacija      | `/api/auth/register`, `/login`, `/refresh`, `/logout`               | POST                                     |
|                      | `/api/auth/me`                                                      | GET                                      |
| Pratimai             | `/api/exercises`                                                    | GET (`?muscleGroup=`), POST              |
|                      | `/api/exercises/{id}`                                               | GET, PUT, DELETE                         |
|                      | `/api/exercises/{id}/progress`                                      | GET (`?from=&to=`)                       |
| Treniruotės          | `/api/workouts`                                                     | GET (`?from=&to=&page=&pageSize=`), POST |
|                      | `/api/workouts/{id}`                                                | GET, PUT, DELETE                         |
| Treniruotės pratimai | `/api/workouts/{workoutId}/exercises`                               | GET, POST                                |
|                      | `/api/workouts/{workoutId}/exercises/{id}`                          | GET, PUT, DELETE                         |
| Setai                | `/api/workouts/{workoutId}/exercises/{workoutExerciseId}/sets`      | GET, POST                                |
|                      | `/api/workouts/{workoutId}/exercises/{workoutExerciseId}/sets/{id}` | GET, PUT, DELETE                         |

## Autorizacija

Prisijungus grąžinamas JWT prieigos žetonas (galioja 10 min., siunčiamas `Authorization: Bearer` antraštėje) ir atnaujinimo žetonas (galioja 7 d., saugomas `HttpOnly`, `Secure` cookie). Kiekvieną kartą atnaujinant išduodamas naujas atnaujinimo žetonas, o pakartotinai panaudojus seną - atšaukiama visa sesija. Atsijungus atnaujinimo žetonas atšaukiamas. Nenaudojama sesija baigiasi po 7 d., o bet kuriuo atveju - po 180 d. nuo prisijungimo. Atnaujinimo ir atsijungimo užklausos iš kitų svetainių (pagal `Origin` antraštę) atmetamos su 403 (CSRF apsauga).

| Rolė    | Teisės                                                                                 |
| ------- | -------------------------------------------------------------------------------------- |
| Svečias | Peržiūrėti pratimus, registruotis, prisijungti                                         |
| User    | Valdyti tik savo treniruotes, jų pratimus ir setus, peržiūrėti savo progreso ataskaitą |
| Admin   | Papildomai kurti, redaguoti ir šalinti pratimus                                        |

## Testavimas

Postman kolekcija su testais visiems prieigos taškams: [postman/GymTrack.postman_collection.json](postman/GymTrack.postman_collection.json).

Kolekciją reikia importuoti į Postman ir paleisti per **Run collection**. Ji pati susikuria testinius duomenis, patikrina atsakymus ir pabaigoje duomenis ištrina. Postman nustatymuose reikia išjungti SSL certificate verification (dėl .NET kūrimo sertifikato).
