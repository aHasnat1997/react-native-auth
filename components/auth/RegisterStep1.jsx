import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  API_CONNECTION,
  COUNTRIES,
  ERRORS_TEXTS,
  INPUTS_TEXTS,
  PR_COLOR,
} from "../../lib/constants";
import { useDispatch, useSelector } from "react-redux";
import { getThemeProps } from "../../lib/helpers";
import { useMemo, useState } from "react";
import encreq from "../../utils/encreq";
import { setAlertProps } from "../../lib/redux/alertSlice";
import MobileVerificationDialog from "./MobileVerificationDialog";
import PhoneInput from "../register/PhoneInput";

const mobilePattern = /^\+?\d{8,14}$/;

const NOTES = {
  global: {
    ar: "سيتم إرسال رمز تحقق عن طريق الواتساب",
    en: "A verification code will be sent via WhatsApp",
  },
  saudi: {
    ar: "سيتم إرسال رمز تحقق عن طريق SMS",
    en: "A verification code will be sent via SMS",
  },
};

const RegisterStep1 = ({ moveToStep }) => {
  const dispatch = useDispatch();
  const { langMode } = useSelector((state) => state.language);
  const { themeMode } = useSelector((state) => state.theme);
  const Theme = useMemo(() => getThemeProps(themeMode), [themeMode]);
  const styles = useMemo(() => stylesSheet(Theme), [Theme]);
  const [mobile, setMobile] = useState("");
  const [country, setCountry] = useState(COUNTRIES[0].id);
  const [loading, setLoading] = useState(false);
  const [verificationData, setVerificationData] = useState(null);

  const handleSubmit = () => {
    if (!mobilePattern.test(mobile)) {
      dispatch(
        setAlertProps({
          message: ERRORS_TEXTS.phone,
          variant: "error",
        }),
      );
      return;
    }

    setLoading(true);
    encreq
      .post(`${API_CONNECTION}/tempUsers/step1`, {
        country: country,
        mobile: mobile,
      })
      .then((res) => {
        if (res.data.verifiedEmail) moveToStep("email", res.data.verifiedEmail);
        else if (res.data.verifiedMobile)
          moveToStep("mobile", res.data.verifiedMobile);
        else setVerificationData(res.data.mobile);
      })
      .catch((e) => {
        if (e.response.status === 401) {
          dispatch(
            setAlertProps({
              message: ERRORS_TEXTS.usedPhone,
              variant: "error",
            }),
          );
        } else if (e.response.status === 429) {
          dispatch(
            setAlertProps({
              message: ERRORS_TEXTS.limit,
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
        <MobileVerificationDialog
          hideDialog={hideDialog}
          userMobile={verificationData}
          moveToStep={moveToStep}
        />
      )}
      <View style={styles.inputWrapper}>
        <Text style={styles.label}>{INPUTS_TEXTS.phone.label[langMode]}</Text>
        <PhoneInput
          onChange={({ country, phone }) => {
            setMobile(phone);
            setCountry(country.id);
          }}
        />
      </View>
      <Text style={styles.note}>
        {country === "sa" ? NOTES.saudi[langMode] : NOTES.global[langMode]}
      </Text>
      {loading ? (
        <ActivityIndicator
          style={{ marginTop: 25 }}
          size="large"
          color={PR_COLOR}
        />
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

export default RegisterStep1;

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
    picker: {
      backgroundColor: `${props?.prymaryBackgroundColor}`,
    },
    pickerItems: {
      backgroundColor: `${props?.prymaryBackgroundColor}`,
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
    note: {
      color: `${props?.fontColor}`,
      textAlign: "center",
    },
  });
