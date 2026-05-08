import { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";
import {
  API_CONNECTION,
  ERRORS_TEXTS,
  ILLUSTRATIONS,
  PR_COLOR,
} from "../../lib/constants";
import { getThemeProps } from "../../lib/helpers";
import encreq from "../../utils/encreq";
import IconButton from "../register/IconButton";

const EmailVerificationDialog = ({
  hideDialog,
  userEmail,
  userMobile,
  moveToStep,
}) => {
  const { langMode } = useSelector((state) => state.language);
  const { themeMode } = useSelector((state) => state.theme);
  const Theme = useMemo(() => getThemeProps(themeMode), [themeMode]);
  const styles = useMemo(() => stylesSheet(Theme), [Theme]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [timer, setTimer] = useState(60);
  const [pin, setPin] = useState("");
  const timerRef = useRef();
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    setDisabled(true);
    timerRef.current = setInterval(() => {
      setTimer(timer - 1);
    }, 1000);
    if (timer === 0) {
      clearInterval(timerRef.current);
      setDisabled(false);
      timerRef.current = null;
    }
    return () => {
      clearInterval(timerRef.current);
    };
  }, [timer]);

  const submitPIN = () => {
    setLoading(true);
    encreq
      .post(`${API_CONNECTION}/tempUsers/check2`, {
        email: userEmail,
        pin: pin,
      })
      .then((res) => {
        moveToStep("email", res.data.email);
      })
      .catch((e) => {
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const sendAgain = () => {
    encreq
      .post(`${API_CONNECTION}/tempUsers/again1`, {
        mobile: userMobile,
      })
      .then((res) => {
        console.log(res.data);
      })
      .catch((e) => {
        alert("SMS limit");
      });
    setTimer(60);
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={true}
      onRequestClose={null}
      style={styles.wrapper}
    >
      <View style={styles.container}>
        <View style={styles.wrapper}>
          <Image style={styles.img} source={ILLUSTRATIONS.mobileVerification} />
          <Text style={styles.title}>
            {langMode === "ar"
              ? "رمز التحقق للمتجر"
              : "Email Verification Code"}
          </Text>
          <Text style={styles.sub}>
            {langMode === "ar"
              ? "الرجاء ادخال رمز التفعيل المرسل الى"
              : "Please Enter the PIN that was sent to"}
          </Text>
          <View style={styles.mobileWrapper}>
            <IconButton
              name="edit"
              size={14}
              color={PR_COLOR}
              onPress={() => {
                hideDialog();
              }}
            />
            <Text style={{ color: Theme?.fontColor }}>{userEmail}</Text>
          </View>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>
              {langMode === "ar" ? "الرمز" : "PIN"}
            </Text>
            <TextInput
              style={styles.input}
              onChangeText={(text) => {
                setPin(text);
              }}
              value={pin}
              placeholder="# # # #"
              maxLength={4}
              keyboardType="phone-pad"
              placeholderTextColor={`${Theme?.fontColor}`}
              keyboardAppearance={
                getThemeProps(themeMode)?.dark ? "dark" : "light"
              }
            />
          </View>
          {error && (
            <Text style={styles.errorText}>{ERRORS_TEXTS.pin[langMode]}</Text>
          )}
          <View style={styles.section}>
            <Text style={{ color: Theme?.fontColor }}>
              {langMode === "ar"
                ? "لم تتلقى رمز التفعيل؟"
                : "You didn't recieve a code?"}
            </Text>
            {disabled ? (
              <Text style={{ color: "gray" }}>
                {langMode === "ar" ? "ارسل خلال " : "Send In "}
                {timer}
              </Text>
            ) : (
              <TouchableOpacity onPress={sendAgain}>
                <Text style={styles.sendAgain}>
                  {langMode === "ar" ? "إعادة الإرسال" : "Send Again"}
                </Text>
              </TouchableOpacity>
            )}
          </View>
          {loading ? (
            <ActivityIndicator
              color={themeMode === "dark" ? "#fff" : "black"}
              size="large"
            />
          ) : (
            <TouchableOpacity style={styles.button} onPress={submitPIN}>
              <Text style={styles.buttonText}>
                {langMode === "ar" ? "إرسال" : "Submit"}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default EmailVerificationDialog;

const stylesSheet = (props) =>
  StyleSheet.create({
    container: {
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0, 0, 0, .5)",
      alignItems: "center",
      justifyContent: "center",
      padding: 20,
    },
    wrapper: {
      width: "100%",
      padding: 15,
      backgroundColor: `${props?.BG_COLOR}`,
      borderRadius: 8,
      alignItems: "center",
    },
    img: {
      width: "40%",
      height: undefined,
      aspectRatio: 1 / 1,
      marginBottom: 10,
    },
    title: {
      fontWeight: "600",
      fontSize: 16,
      marginBottom: 10,
      color: `${props.fontColor}`,
    },
    sub: {
      color: "#717171",
      fontSize: 14,
      marginBottom: 10,
    },
    mobileWrapper: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    },
    inputWrapper: {
      width: "75%",
      margin: 10,
    },
    label: {
      width: "100%",
      padding: 5,
      marginBottom: 5,
      color: `${props.fontColor}`,
      textAlign: "left",
    },
    input: {
      width: "100%",
      padding: 10,
      backgroundColor: props?.dark
        ? `${props.prymaryBackgroundColor}`
        : "#F5F5F5",
      color: props.fontColor,
      borderRadius: 8,
      textAlign: "center",
    },
    section: {
      width: "75%",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      margin: 10,
      padding: 5,
    },
    button: {
      width: "50%",
      padding: 10,
      backgroundColor: PR_COLOR,
      borderRadius: 8,
      margin: 5,
      alignItems: "center",
      justifyContent: "center",
    },
    buttonText: {
      color: "white",
      fontWeight: "600",
    },
    sendAgain: {
      color: PR_COLOR,
      textDecorationLine: "underline",
    },
    errorText: {
      color: "red",
    },
  });
