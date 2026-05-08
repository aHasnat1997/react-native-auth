import { useMemo } from "react"
import { View, Text, StyleSheet } from "react-native"
import { useSelector } from "react-redux"
import { getThemeProps } from "../../lib/helpers"

const StepperConst = ({ step }) => {
  const { themeMode } = useSelector(state => state.theme)
  const Theme = useMemo(() => getThemeProps(themeMode), [themeMode])

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: Theme.dark ? "#856745" : "#f6cfa1" },
      ]}
    >
      <View style={styles.wrapper}>
        <View
          style={[
            styles.step,
            {
              backgroundColor:
                step >= 1 ? "#F39425" : Theme.prymaryBackgroundColor,
            },
          ]}
        >
          <Text
            style={[
              styles.stepText,
              { color: step >= 1 ? Theme.prymaryBackgroundColor : "#F39425" },
            ]}
          >
            1
          </Text>
        </View>
        <View
          style={[
            styles.line,
            {
              backgroundColor:
                step >= 2 ? "#F39425" : Theme.prymaryBackgroundColor,
            },
          ]}
        />
        <View
          style={[
            styles.step,
            {
              backgroundColor:
                step >= 2 ? "#F39425" : Theme.prymaryBackgroundColor,
            },
          ]}
        >
          <Text
            style={[
              styles.stepText,
              { color: step >= 2 ? Theme.prymaryBackgroundColor : "#F39425" },
            ]}
          >
            2
          </Text>
        </View>
        <View
          style={[
            styles.line,
            {
              backgroundColor:
                step >= 3 ? "#F39425" : Theme.prymaryBackgroundColor,
            },
          ]}
        />
        <View
          style={[
            styles.step,
            {
              backgroundColor:
                step >= 3 ? "#F39425" : Theme.prymaryBackgroundColor,
            },
          ]}
        >
          <Text
            style={[
              styles.stepText,
              { color: step >= 3 ? Theme.prymaryBackgroundColor : "#F39425" },
            ]}
          >
            3
          </Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 16,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  wrapper: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  step: {
    alignItems: "center",
    justifyContent: "center",
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  stepText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  line: {
    flex: 1,
    height: 8,
  },
})

export default StepperConst
