# alert_settings

Ustawienia alertow rodzica.

## Kolumny

| Kolumna | Typ | Nullable | Default | Opis |
|---|---|---|---|---|
| id | uuid PK | NO | gen_random_uuid() | ID ustawien |
| parent_id | uuid FK | NO | - | Rodzic (profiles.id), UNIQUE |
| lesson_reminder | boolean | NO | true | Przypomnienie o zajeciach |
| schedule_change_alert | boolean | NO | true | Alert o zmianie grafiku |

## Klucze obce

| FK | Cel | On Delete |
|---|---|---|
| parent_id | profiles.id | CASCADE |

## Unikalne ograniczenia

- `UNIQUE(parent_id)` — jeden zestaw ustawien na rodzica

## RLS

- Rodzic: zarzadza wlasnymi ustawieniami
- Superadmin: odczyt
