# absences

Zgloszenia nieobecnosci wolontariuszy i uczniow.

## Kolumny

| Kolumna | Typ | Nullable | Default | Opis |
|---|---|---|---|---|
| id | uuid PK | NO | gen_random_uuid() | ID zgloszenia |
| type | text | NO | - | 'volunteer' / 'student' |
| reporter_id | uuid FK | NO | - | Kto zglasza (profiles.id) |
| student_id | uuid FK | YES | - | Uczen — tylko dla type='student' |
| date_from | date | NO | - | Od kiedy |
| date_to | date | NO | - | Do kiedy (= date_from dla jednego dnia) |
| reason | text | YES | - | Powod |
| created_at | timestamptz | NO | now() | Data zgloszenia |

## Klucze obce

| FK | Cel | On Delete |
|---|---|---|
| reporter_id | profiles.id | CASCADE |
| student_id | students.id | CASCADE |

## Indeksy

- `idx_absences_reporter` — absences(reporter_id)

## RLS

- Superadmin: pelny dostep
- Uzytkownicy: zarzadzaja wlasnymi zgloszeniami
