# How to Get All Secrets

Copy `.env.example` to `.env` and fill in each value using the guides below.

---

## 1. Google OAuth Client IDs

You need **3 separate Client IDs** — one for Android, one for iOS, one for Web.

### Steps
1. Go to [https://console.cloud.google.com](https://console.cloud.google.com)
2. Create a project (or select an existing one)
3. Go to **APIs & Services → Credentials**
4. Click **Create Credentials → OAuth 2.0 Client ID**

### Android Client ID
- Application type: **Android**
- Package name: your app's package name (e.g. `com.yourcompany.myauthapp`)
- SHA-1 certificate fingerprint:
  ```bash
  # Debug keystore (for development)
  keytool -keystore ~/.android/debug.keystore -list -v -alias androiddebugkey -storepass android
  ```
- Copy the value → `EXPO_PUBLIC_GOOGLE_CLIENT_ID_ANDROID`

### iOS Client ID
- Application type: **iOS**
- Bundle ID: your app's bundle ID (e.g. `com.yourcompany.myauthapp`)
- Copy the value → `EXPO_PUBLIC_GOOGLE_CLIENT_ID_IOS`

### Web Client ID
- Application type: **Web application**
- Authorized redirect URIs: add `https://auth.expo.io/@your-expo-username/my-auth-app`
- Copy the value → `EXPO_PUBLIC_GOOGLE_CLIENT_ID_WEB`

---

## 2. Apple Sign In

Apple Sign In works **automatically on iOS** with no extra secret needed.

### Requirements
- You must have an **Apple Developer account** ($99/year)
- Your app's Bundle ID must have **Sign In with Apple** capability enabled

### Steps
1. Go to [https://developer.apple.com](https://developer.apple.com) → **Certificates, IDs & Profiles**
2. Under **Identifiers**, select your App ID
3. Enable **Sign In with Apple** capability
4. For web/Android support, create a **Services ID**:
   - Go to **Identifiers → + → Services IDs**
   - Enable **Sign In with Apple**
   - Configure the domain and return URL: `https://auth.expo.io`
   - Copy the Services ID → `EXPO_PUBLIC_APPLE_SERVICE_ID`

> On iOS, `expo-apple-authentication` handles everything natively with no Service ID needed.

---

## 3. App API URL

| Variable | Value |
|---|---|
| `EXPO_PUBLIC_API_URL` | `https://api.icard.com.sa` |

Already set — only change if your backend URL changes.

---

## Final `.env` example

```env
EXPO_PUBLIC_GOOGLE_CLIENT_ID_ANDROID=123456789-abc.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_CLIENT_ID_IOS=123456789-xyz.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_CLIENT_ID_WEB=123456789-web.apps.googleusercontent.com

EXPO_PUBLIC_APPLE_SERVICE_ID=com.yourcompany.myauthapp

EXPO_PUBLIC_API_URL=https://api.icard.com.sa
```

---

## Security Rules

- **Never commit `.env`** — it is already in `.gitignore`
- **Always commit `.env.example`** — with placeholder values only
- On CI/CD (EAS Build, GitHub Actions) inject secrets as environment variables, never hardcode them
