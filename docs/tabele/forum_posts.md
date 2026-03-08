# forum_posts

Forum — watki i odpowiedzi (self-referencing).

## Kolumny

| Kolumna | Typ | Nullable | Default | Opis |
|---|---|---|---|---|
| id | uuid PK | NO | gen_random_uuid() | ID posta |
| author_id | uuid FK | NO | - | Autor (profiles.id) |
| title | text | YES | - | Tytul (NULL dla odpowiedzi) |
| content | text | NO | - | Tresc |
| parent_post_id | uuid FK | YES | - | NULL = nowy watek, wartosc = odpowiedz |
| created_at | timestamptz | NO | now() | Data publikacji |

## Klucze obce

| FK | Cel | On Delete |
|---|---|---|
| author_id | profiles.id | CASCADE |
| parent_post_id | forum_posts.id | CASCADE |

## Indeksy

- `idx_forum_posts_parent` — forum_posts(parent_post_id)

## RLS

- Kazdy zalogowany: odczyt i tworzenie postow
- Autorzy: edycja wlasnych postow
- Superadmin: pelny dostep
