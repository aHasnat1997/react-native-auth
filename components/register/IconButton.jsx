import { TouchableOpacity } from "react-native"
import { Feather } from "@expo/vector-icons"

const IconButton = ({ name, size = 22, color = "black", onPress, padding = 5 }) => {
  return (
    <TouchableOpacity style={{ padding: padding }} onPress={onPress}>
      <Feather name={name} size={size} color={color} />
    </TouchableOpacity>
  )
}

export default IconButton
