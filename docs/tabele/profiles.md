# profiles

Rozszerzenie `auth.users` — dane uzytkownikow systemu.

## Kolumny

| Kolumna | Typ | Nullable | Default | Opis |
|---|---|---|---|---|
| id | uuid PK | NO | - | = auth.users.id |
| first_name | text | NO | - | Imie |
| last_name | text | NO | - | Nazwisko |
| email | text | NO | - | Email |
| role | text | NO | - | 'superadmin' / 'volunteer' / 'parent' |
| status | text | NO | 'active' | 'active' / 'inactive' |
| created_at | timestamptz | NO | now() | Data utworzenia |

## Klucze obce

| FK | Cel |
|---|---|
| profiles.id | auth.users.id (ON DELETE CASCADE) |

## Indeksy

- `idx_profiles_role` — profiles(role)

## RLS

- Uzytkownik widzi swoj profil
- Superadmin widzi i zarzadza wszystkimi profilami
- Uzytkownik moze aktualizowac swoj profil
