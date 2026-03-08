# classes

Definicje zajec — jednorazowe lub cykliczne.

## Kolumny

| Kolumna | Typ | Nullable | Default | Opis |
|---|---|---|---|---|
| id | uuid PK | NO | gen_random_uuid() | ID zajec |
| name | text | NO | - | Nazwa zajec |
| description | text | YES | - | Opis |
| volunteer_id | uuid FK | YES | - | Wolontariusz prowadzacy (profiles.id) |
| location | text | YES | - | Lokalizacja |
| is_recurring | boolean | NO | false | Czy cykliczne |
| day_of_week | smallint | YES | - | 0-6 (pon-niedz), dla cyklicznych |
| time | time | YES | - | Godzina zajec |
| date | date | YES | - | Dla jednorazowych |
| created_at | timestamptz | NO | now() | Data utworzenia |

## Klucze obce

| FK | Cel | On Delete |
|---|---|---|
| volunteer_id | profiles.id | SET NULL |

## CHECK

- `day_of_week >= 0 AND day_of_week <= 6`

## RLS

- Kazdy zalogowany moze przegladac zajecia
- Superadmin: pelny dostep
