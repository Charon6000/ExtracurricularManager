# attendance

Obecnosc uczniow na sesjach zajec.

## Kolumny

| Kolumna | Typ | Nullable | Default | Opis |
|---|---|---|---|---|
| id | uuid PK | NO | gen_random_uuid() | ID wpisu |
| session_id | uuid FK | NO | - | Sesja (class_sessions.id) |
| student_id | uuid FK | NO | - | Uczen (students.id) |
| status | text | NO | - | 'present' / 'absent' |
| confirmed_by | uuid FK | YES | - | Kto potwierdzil (profiles.id) |
| created_at | timestamptz | NO | now() | Data wpisu |

## Klucze obce

| FK | Cel | On Delete |
|---|---|---|
| session_id | class_sessions.id | CASCADE |
| student_id | students.id | CASCADE |
| confirmed_by | profiles.id | SET NULL |

## Unikalne ograniczenia

- `UNIQUE(session_id, student_id)` — jeden wpis na ucznia na sesje

## Indeksy

- `idx_attendance_session_id` — attendance(session_id)

## RLS

- Superadmin: pelny dostep
- Wolontariusz: zarzadza obecnoscia swoich sesji
- Rodzic: widzi obecnosc swoich dzieci
