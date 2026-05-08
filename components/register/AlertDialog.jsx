import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { setAlertProps } from "../../lib/redux/alertSlice";
import IconButton from "../register/IconButton";

const colors = {
  error: "#d32f2f",
  info: "#0288d1",
  success: "#2e7d32",
  warning: "#ed6c02",
};

const AlertDialog = ({ variant, message }) => {
  const dispatch = useDispatch();
  const { langMode } = useSelector((state) => state.language);

  const slideAnim = useRef(new Animated.Value(0)).current;
  const inputRange = [0, 1];
  const slideDown = slideAnim.interpolate({
    inputRange,
    outputRange: [-50, 0],
  });

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 1,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [slideAnim]);

  const close = () => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start();

    setTimeout(() => {
      dispatch(setAlertProps(null));
    }, 250);
  };

  return (
    <Animated.View
      style={[styles.container, { transform: [{ translateY: slideDown }] }]}
    >
      <View style={[styles.wrapper, { backgroundColor: colors[variant] }]}>
        <Text style={styles.text}>{message[langMode]}</Text>
        <IconButton name="x" onPress={close} color="white" />
      </View>
    </Animated.View>
  );
};

export default AlertDialog;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    position: "absolute",
    elevation: 1,
    zIndex: 1,
    top: 0,
  },
  wrapper: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 5,
  },
  text: {
    width: "90%",
    color: "white",
    fontWeight: "600",
    padding: 5,
    textAlign: "left",
  },
});
