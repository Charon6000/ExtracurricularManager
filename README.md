# Dom na Skraju - Portal (Admin / Parent / Volunteer)

Aplikacja web (React + Vite + Supabase) z rolami:
- `superadmin/admin` - panel organizacji
- `volunteer` - panel wolontariusza
- `parent` - panel rodzica

## 1. Uruchomienie lokalne

Wymagane zmienne w `.env.local`:

```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

Start:

```bash
npm install
npm run dev
```

## 2. Test na Android/iPhone (w tej samej sieci Wi-Fi)

```bash
npm run dev:mobile
```

Następnie na telefonie otwórz:

```text
http://<IP-twojego-komputera>:5173
```

Przykład: `http://192.168.1.40:5173`

## 3. Deploy na Vercel

W Vercel ustaw te same env:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Frontend na Vercel i lokalny frontend mogą korzystać z tego samego projektu Supabase.

## 4. Komunikacja parent ↔ wolontariusz / organizacja

Dodany moduł wiadomości oparty o Supabase:
- `conversation_threads`
- `conversation_messages`

Zasady dostępu są przez RLS:
- parent widzi własne konwersacje,
- volunteer widzi swoje konwersacje,
- superadmin ma pełen wgląd.

Widoki:
- Parent: `/parent/contact`
- Volunteer: `/volunteer/messages`
- Admin: `/admin/messages`

## 5. Aplikacja mobilna (Expo)

W repo jest gotowy wrapper mobilny w katalogu `mobile/`.

```bash
cd mobile
npm install
cp .env.example .env
```

W `.env` ustaw:

```env
EXPO_PUBLIC_WEB_URL=https://twoja-aplikacja.vercel.app
```

Start lokalny (Expo Go):

```bash
npm run start
```

Build (Android/iOS przez EAS):

```bash


npx eas login
npx eas init
npx eas build -p android --profile preview
npx eas build -p ios --profile preview
```
