import { KeyboardAvoidingView, Platform, View } from "react-native";
import RegisterStep1 from "./RegisterStep1";
import { useState } from "react";
import StepperConst from "../register/StepperConst";
import RegisterStep2 from "./RegisterStep2";
import RegisterStep3 from "./RegisterStep3";

const RegisterBody = () => {
  const [step, setStep] = useState(1);
  const [verifiedMobile, setVerifiedMobile] = useState("");
  const [verifiedEmail, setVerifiedEmail] = useState("");

  const moveToStep = (mode, value) => {
    if (mode === "mobile") {
      setVerifiedMobile(value);
      setStep(2);
    } else {
      setVerifiedEmail(value);
      setStep(3);
    }
  };

  const STEPS = {
    1: <RegisterStep1 moveToStep={moveToStep} />,
    2: (
      <RegisterStep2 verifiedMobile={verifiedMobile} moveToStep={moveToStep} />
    ),
    3: <RegisterStep3 verifiedEmail={verifiedEmail} />,
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "position" : null}
      style={{ flex: 1 }}
    >
      <View>
        <StepperConst step={step} />
        {STEPS[step]}
      </View>
    </KeyboardAvoidingView>
  );
};

export default RegisterBody;

// const styles = StyleSheet.create({

// })
