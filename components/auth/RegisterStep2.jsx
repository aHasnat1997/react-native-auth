import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  API_CONNECTION,
  ERRORS_TEXTS,
  INPUTS_TEXTS,
  PR_COLOR,
} from "../../lib/constants";
import { useDispatch, useSelector } from "react-redux";
import { getThemeProps } from "../../lib/helpers";
import { useMemo, useState } from "react";
import encreq from "../../utils/encreq";
import { setAlertProps } from "../../lib/redux/alertSlice";
import EmailVerificationDialog from "./EmailVerificationDialog";

const emailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

const RegisterStep2 = ({ verifiedMobile, moveToStep }) => {
  const dispatch = useDispatch();
  const { langMode } = useSelector((state) => state.language);
  const { themeMode } = useSelector((state) => state.theme);
  const Theme = useMemo(() => getThemeProps(themeMode), [themeMode]);
  const styles = useMemo(() => stylesSheet(Theme), [Theme]);
  const [values, setValues] = useState({ email: "" });
  const [loading, setLoading] = useState(false);
  const [verificationData, setVerificationData] = useState(null);

  const handleChange = (name, value) => {
    setValues({ ...values, [name]: value });
  };

  const handleSubmit = () => {
    if (!emailPattern.test(values.email)) {
      dispatch(
        setAlertProps({
          message: ERRORS_TEXTS.email,
          variant: "error",
        }),
      );
      return;
    }

    setLoading(true);
    encreq
      .post(`${API_CONNECTION}/tempUsers/step2`, {
        mobile: verifiedMobile,
        email: values.email,
      })
      .then((res) => {
        setVerificationData(res.data.email);
      })
      .catch((e) => {
        if (e.response.status === 401) {
          dispatch(
            setAlertProps({
              message: ERRORS_TEXTS.usedEmail,
              variant: "error",
            }),
          );
        } else Alert.alert("error");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const hideDialog = () => {
    setVerificationData(null);
  };

  return (
    <View style={styles.container}>
      {verificationData && (
        <EmailVerificationDialog
          hideDialog={hideDialog}
          userEmail={verificationData}
          moveToStep={moveToStep}
        />
      )}
      <View style={styles.inputWrapper}>
        <Text style={styles.label}>{INPUTS_TEXTS.email.label[langMode]}</Text>
        <TextInput
          style={[
            styles.input,
            { textAlign: langMode === "ar" ? "right" : "left" },
          ]}
          onChangeText={(text) => {
            handleChange("email", text);
          }}
          value={values.email}
          placeholder={INPUTS_TEXTS.email.placeHolder[langMode]}
          placeholderTextColor={`${Theme?.fontColor}`}
          keyboardAppearance={getThemeProps(themeMode)?.dark ? "dark" : "light"}
        />
      </View>
      {loading ? (
        <ActivityIndicator size="large" color={PR_COLOR} />
      ) : (
        <TouchableOpacity onPress={handleSubmit} style={styles.button}>
          <Text style={styles.mainBtnText}>
            {langMode === "ar" ? "إرسال" : "Submit"}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default RegisterStep2;

const stylesSheet = (props) =>
  StyleSheet.create({
    container: {
      width: "100%",
      padding: 25,
      alignItems: "center",
      justifyContent: "center",
    },
    inputWrapper: {
      width: "100%",
      margin: 10,
    },
    label: {
      width: "100%",
      padding: 5,
      marginBottom: 5,
      textAlign: "left",
      color: `${props?.fontColor}`,
    },
    input: {
      width: "100%",
      padding: 10,
      backgroundColor: props?.dark
        ? `${props.prymaryBackgroundColor}`
        : "#F5F5F5",
      color: `${props?.fontColor}`,
      borderRadius: 8,
    },
    button: {
      width: "100%",
      padding: 15,
      borderRadius: 8,
      backgroundColor: PR_COLOR,
      marginTop: 25,
      marginBottom: 25,
    },
    mainBtnText: {
      color: "white",
      textAlign: "center",
    },
  });
