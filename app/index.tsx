import { StyleSheet, Text, View } from "react-native";
import { Provider, useSelector } from "react-redux";
import AuthScreen from "../components/auth/AuthScreen";
import { store } from "../lib/redux/store";

function HomeScreen() {
  const user = useSelector((state: any) => state.user);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, {user?.firstName}!</Text>
    </View>
  );
}

function RootNavigator() {
  const user = useSelector((state: any) => state.user);
  return user ? <HomeScreen /> : <AuthScreen />;
}

export default function Page() {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 32, fontWeight: "bold" },
});
