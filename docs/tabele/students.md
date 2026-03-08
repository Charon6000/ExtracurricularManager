# students

Uczniowie (dzieci) w systemie.

## Kolumny

| Kolumna | Typ | Nullable | Default | Opis |
|---|---|---|---|---|
| id | uuid PK | NO | gen_random_uuid() | ID ucznia |
| first_name | text | NO | - | Imie |
| last_name | text | NO | - | Nazwisko |
| parent_id | uuid FK | YES | - | Rodzic (profiles.id) |
| volunteer_id | uuid FK | YES | - | Przypisany wolontariusz (profiles.id) |
| created_at | timestamptz | NO | now() | Data utworzenia |

## Klucze obce

| FK | Cel | On Delete |
|---|---|---|
| parent_id | profiles.id | SET NULL |
| volunteer_id | profiles.id | SET NULL |

## Indeksy

- `idx_students_parent_id` — students(parent_id)
- `idx_students_volunteer_id` — students(volunteer_id)

## RLS

- Superadmin: pelny dostep
- Rodzic: widzi swoje dzieci
- Wolontariusz: widzi przypisanych uczniow
