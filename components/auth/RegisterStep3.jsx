import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native"
import {
  API_CONNECTION,
  COUNTRIES,
  ERRORS_TEXTS,
  INPUTS_TEXTS,
  PR_COLOR,
} from "../../lib/constants"
import { useDispatch, useSelector } from "react-redux"
import { getThemeProps } from "../../lib/helpers"
import { useMemo, useState } from "react"
import encreq from "../../utils/encreq"
import { setAlertProps } from "../../lib/redux/alertSlice"
import IconButton from "../register/IconButton"
import { loginUser } from "../../lib/redux/userSlice"
import { useRouter } from "expo-router"
import {
  setSelectedCountry,
  setSelectedCurrency,
} from "../../lib/redux/regionSlice"

const RegisterStep3 = ({ verifiedEmail }) => {
  const dispatch = useDispatch()
  const { langMode } = useSelector(state => state.language)
  const { themeMode } = useSelector(state => state.theme)
  const Theme = useMemo(() => getThemeProps(themeMode), [themeMode])
  const styles = useMemo(() => stylesSheet(Theme), [Theme])
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    password: "",
  })
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const router = useRouter()

  const handleChange = (name, value) => {
    setValues({ ...values, [name]: value })
  }

  const handleSubmit = () => {
    if (!values.firstName || !values.lastName) {
      dispatch(
        setAlertProps({
          message: {
            ar: "الرجاء التحقق من المعلومات المدخلة",
            en: "Please check the information entered",
          },
          variant: "error",
        }),
      )
      return
    }
    if (values.password.length < 8) {
      dispatch(
        setAlertProps({
          message: ERRORS_TEXTS.password,
          variant: "error",
        }),
      )
      return
    }

    setLoading(true)
    encreq
      .post(`${API_CONNECTION}/tempUsers/step3`, {
        email: verifiedEmail,
        ...values,
      })
      .then(res => {
        const { firstName, lastName, mobile, email, country } = res.data.user
        dispatch(
          loginUser({
            firstName: firstName,
            lastName: lastName,
            mobile: mobile,
            email: email,
            country: country,
            mobileActive: true,
            emailActive: true,
            token: res.data.token,
          }),
        )
        const countryData = COUNTRIES.find(c => c.id === country)
        dispatch(setSelectedCountry(countryData?.id))
        dispatch(setSelectedCurrency(countryData?.currency))
        router.replace("/")
      })
      .catch(e => {
        console.log(e)
        Alert.alert("error")
      })
      .finally(() => {
        setLoading(false)
      })
  }

  return (
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        <Text style={styles.label}>
          {INPUTS_TEXTS.firstName.label[langMode]}
        </Text>
        <TextInput
          style={[
            styles.input,
            { textAlign: langMode === "ar" ? "right" : "left" },
          ]}
          onChangeText={text => {
            handleChange("firstName", text)
          }}
          value={values.firstName}
          placeholder={INPUTS_TEXTS.firstName.placeHolder[langMode]}
          placeholderTextColor={`${Theme?.fontColor}`}
          keyboardAppearance={getThemeProps(themeMode)?.dark ? "dark" : "light"}
        />
      </View>
      <View style={styles.inputWrapper}>
        <Text style={styles.label}>
          {INPUTS_TEXTS.lastName.label[langMode]}
        </Text>
        <TextInput
          style={[
            styles.input,
            { textAlign: langMode === "ar" ? "right" : "left" },
          ]}
          onChangeText={text => {
            handleChange("lastName", text)
          }}
          value={values.lastName}
          placeholder={INPUTS_TEXTS.lastName.placeHolder[langMode]}
          placeholderTextColor={`${Theme?.fontColor}`}
          keyboardAppearance={getThemeProps(themeMode)?.dark ? "dark" : "light"}
        />
      </View>
      <View style={styles.inputWrapper}>
        <Text style={styles.label}>{INPUTS_TEXTS.regPass.label[langMode]}</Text>
        <View style={styles.passWrapper}>
          <View style={styles.eyeWrapper}>
            <IconButton
              name={showPass ? "eye-off" : "eye"}
              onPress={() => {
                setShowPass(!showPass)
              }}
              color={Theme?.dark ? "white" : "black"}
            />
          </View>
          <TextInput
            style={[
              styles.passInput,
              { textAlign: langMode === "ar" ? "right" : "left" },
            ]}
            onChangeText={text => {
              handleChange("password", text)
            }}
            value={values.password}
            secureTextEntry={!showPass}
            placeholder={INPUTS_TEXTS.regPass.placeHolder}
            placeholderTextColor={`${Theme?.fontColor}`}
            keyboardAppearance={
              getThemeProps(themeMode)?.dark ? "dark" : "light"
            }
          />
        </View>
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
  )
}

export default RegisterStep3

const stylesSheet = props =>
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
    passInput: {
      width: "85%",
      padding: 10,
      backgroundColor: props?.dark
        ? `${props.prymaryBackgroundColor}`
        : "#F5F5F5",
      color: `${props?.fontColor}`,
    },
    passWrapper: {
      width: "100%",
      flexDirection: "row",
    },
    eyeWrapper: {
      width: "15%",
      backgroundColor: props?.dark
        ? `${props.prymaryBackgroundColor}`
        : "#F5F5F5",
      alignItems: "center",
      justifyContent: "center",
    },
  })
