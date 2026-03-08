# Mobile (Expo)

To jest mobilny wrapper Expo dla aplikacji web (Vite) przez `WebView`.

## 1. Instalacja

```bash
cd mobile
npm install
```

## 2. Konfiguracja URL aplikacji web

```bash
cp .env.example .env
```

W `.env` ustaw:

```env
EXPO_PUBLIC_WEB_URL=https://twoja-aplikacja.vercel.app
```

## 3. Uruchomienie lokalne (Expo Go)

```bash
npm run start
```

## 4. Build APK/IPA (EAS)

```bash
npx eas login
npx eas init
npx eas build -p android --profile preview
npx eas build -p ios --profile preview
```

Po `eas init` podmień `projectId` w `app.json`.
