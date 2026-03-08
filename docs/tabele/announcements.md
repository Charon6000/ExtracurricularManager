# announcements

Ogloszenia — grupowe (per rola) i indywidualne.

## Kolumny

| Kolumna | Typ | Nullable | Default | Opis |
|---|---|---|---|---|
| id | uuid PK | NO | gen_random_uuid() | ID ogloszenia |
| title | text | NO | - | Tytul |
| content | text | NO | - | Tresc |
| author_id | uuid FK | NO | - | Autor (profiles.id) |
| target_role | text | YES | - | 'all' / 'volunteer' / 'parent' |
| target_user_id | uuid FK | YES | - | Dla ogloszen indywidualnych |
| created_at | timestamptz | NO | now() | Data publikacji |

## Klucze obce

| FK | Cel | On Delete |
|---|---|---|
| author_id | profiles.id | CASCADE |
| target_user_id | profiles.id | CASCADE |

## Indeksy

- `idx_announcements_target_role` — announcements(target_role)

## RLS

- Superadmin: pelny dostep
- Uzytkownicy: widza ogloszenia skierowane do ich roli lub indywidualnie
