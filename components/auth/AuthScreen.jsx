import * as AppleAuthentication from "expo-apple-authentication";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, View } from "react-native";
import { useDispatch } from "react-redux";
import { useGoogleAuth } from "../../hooks/useGoogleAuth";
import { authWithProvider } from "../../lib/authApi";
import { COUNTRIES, PR_COLOR } from "../../lib/constants";
import {
  setSelectedCountry,
  setSelectedCurrency,
} from "../../lib/redux/regionSlice";
import { loginUser } from "../../lib/redux/userSlice";
import RegisterBody from "./RegisterBody";
import SocialAuthButton from "./SocialAuthButton";

async function fetchGoogleProfile(accessToken) {
  const res = await fetch("https://www.googleapis.com/userinfo/v2/me", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return res.json();
}

export default function AuthScreen() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [appleAvailable, setAppleAvailable] = useState(false);

  const {
    request: googleRequest,
    response: googleResponse,
    signIn: googleSignIn,
  } = useGoogleAuth();

  // Check Apple availability on mount (true on real iOS device/simulator)
  useEffect(() => {
    AppleAuthentication.isAvailableAsync()
      .then(setAppleAvailable)
      .catch(() => setAppleAvailable(false));
  }, []);

  const handleBackendAuth = useCallback(
    async (payload) => {
      try {
        const user = await authWithProvider(payload);
        const countryData = COUNTRIES.find((c) => c.id === user.country);
        dispatch(loginUser(user));
        dispatch(setSelectedCountry(countryData?.id));
        dispatch(setSelectedCurrency(countryData?.currency));
      } catch (e) {
        const status = e?.response?.status;
        if (status === 404) {
          setShowRegister(true);
        } else if (status === 409) {
          Alert.alert(
            "Account Conflict",
            "This account is linked to a different provider.",
          );
        } else {
          Alert.alert("Error", "Something went wrong. Please try again.");
        }
      }
    },
    [dispatch],
  );

  // Google: handle OAuth response
  useEffect(() => {
    if (googleResponse?.type !== "success") return;
    const { access_token } = googleResponse.authentication;
    setLoading("google");
    fetchGoogleProfile(access_token)
      .then((profile) =>
        handleBackendAuth({
          providerId: profile.id,
          provider: "google",
          email: profile.email,
          mobile: "",
          firstName: profile.given_name ?? "",
          lastName: profile.family_name ?? "",
        }),
      )
      .catch(() => Alert.alert("Error", "Failed to fetch Google profile."))
      .finally(() => setLoading(null));
  }, [googleResponse, handleBackendAuth]);

  // Apple sign in
  const handleApple = async () => {
    setLoading("apple");
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      await handleBackendAuth({
        providerId: credential.user,
        provider: "apple",
        email: credential.email ?? "",
        mobile: "",
        firstName: credential.fullName?.givenName ?? "",
        lastName: credential.fullName?.familyName ?? "",
      });
    } catch (e) {
      if (e.code !== "ERR_REQUEST_CANCELED") {
        Alert.alert("Error", "Apple Sign In failed.");
      }
    } finally {
      setLoading(null);
    }
  };

  if (showRegister) return <RegisterBody />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>

      <SocialAuthButton
        icon="google"
        label="Continue with Google"
        loading={loading === "google"}
        disabled={!googleRequest || loading !== null}
        onPress={googleSignIn}
      />

      {/* On real iOS device: use the native Apple button (required by App Store) */}
      {appleAvailable ? (
        <AppleAuthentication.AppleAuthenticationButton
          buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
          buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
          cornerRadius={8}
          style={styles.appleBtn}
          onPress={loading === null ? handleApple : undefined}
        />
      ) : (
        /* On Android / Expo Go / simulator: show a fallback styled button */
        <SocialAuthButton
          icon="apple"
          label="Continue with Apple"
          loading={loading === "apple"}
          disabled={loading !== null}
          onPress={handleApple}
        />
      )}

      {loading !== null && (
        <ActivityIndicator
          style={styles.spinner}
          color={PR_COLOR}
          size="large"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#1a1a1a",
  },
  subtitle: {
    fontSize: 16,
    color: "#717171",
    marginBottom: 32,
  },
  appleBtn: {
    width: "100%",
    height: 50,
    marginBottom: 12,
  },
  spinner: {
    marginTop: 16,
  },
});
