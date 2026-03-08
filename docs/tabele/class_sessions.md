# class_sessions

Instancje zajec — konkretne terminy z datami.

## Kolumny

| Kolumna | Typ | Nullable | Default | Opis |
|---|---|---|---|---|
| id | uuid PK | NO | gen_random_uuid() | ID sesji |
| class_id | uuid FK | NO | - | Zajecia (classes.id) |
| date | date | NO | - | Data sesji |
| time | time | NO | - | Godzina |
| qr_code | text | YES | - | Kod QR (string/URL) |
| created_at | timestamptz | NO | now() | Data utworzenia |

## Klucze obce

| FK | Cel | On Delete |
|---|---|---|
| class_id | classes.id | CASCADE |

## Indeksy

- `idx_class_sessions_class_date` — class_sessions(class_id, date)

## RLS

- Kazdy zalogowany moze przegladac sesje
- Superadmin: pelny dostep
- Wolontariusz: zarzadza sesjami swoich zajec
