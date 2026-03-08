# class_enrollments

Zapisy uczniow na zajecia (many-to-many).

## Kolumny

| Kolumna | Typ | Nullable | Default | Opis |
|---|---|---|---|---|
| id | uuid PK | NO | gen_random_uuid() | ID wpisu |
| student_id | uuid FK | NO | - | Uczen (students.id) |
| class_id | uuid FK | NO | - | Zajecia (classes.id) |
| created_at | timestamptz | NO | now() | Data zapisu |

## Klucze obce

| FK | Cel | On Delete |
|---|---|---|
| student_id | students.id | CASCADE |
| class_id | classes.id | CASCADE |

## Unikalne ograniczenia

- `UNIQUE(student_id, class_id)` — uczen zapisany raz na dane zajecia

## RLS

- Kazdy zalogowany moze przegladac zapisy
- Superadmin: pelny dostep
