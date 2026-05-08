import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import { PR_COLOR } from "../../lib/constants";

const ICON_MAP = {
  google: "mail",
  apple: "smartphone",
};

export default function SocialAuthButton({ icon, label, onPress, loading, disabled }) {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color="white" />
      ) : (
        <>
          <Feather name={ICON_MAP[icon] ?? "log-in"} size={18} color="white" />
          <Text style={styles.text}>{label}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: 14,
    borderRadius: 8,
    backgroundColor: PR_COLOR,
    marginBottom: 12,
  },
  disabled: {
    opacity: 0.6,
  },
  text: {
    color: "white",
    fontWeight: "600",
    fontSize: 15,
  },
});
