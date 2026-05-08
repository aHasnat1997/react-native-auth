import { useMemo, useState } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  StyleSheet,
  SafeAreaView,
  Image,
  Pressable,
} from "react-native"
import { COUNTRIES, INPUTS_TEXTS } from "../../lib/constants"
import { getThemeProps } from "../../lib/helpers"
import { useSelector } from "react-redux"

const PhoneInput = ({ onChange, ...props }) => {
  const { langMode } = useSelector(state => state.language)
  const { themeMode } = useSelector(state => state.theme)
  const Theme = useMemo(() => getThemeProps(themeMode), [themeMode])
  const styles = useMemo(() => stylesSheet(Theme), [Theme])
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0])
  const [phone, setPhone] = useState("")
  const [modalVisible, setModalVisible] = useState(false)
  const [search, setSearch] = useState("")
  const [filteredCountries, setFilteredCountries] = useState(COUNTRIES)

  const handleSearch = key => {
    setSearch(key)
    setFilteredCountries(
      COUNTRIES.filter(
        el =>
          el.en.toLowerCase().includes(key.toLowerCase()) || el.ar.includes(key)
      )
    )
  }

  const handleCountrySelect = country => {
    setSelectedCountry(country)
    onChange({ country, phone })
    setModalVisible(false)
  }

  return (
    <SafeAreaView>
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.countrySelector}
          onPress={() => setModalVisible(true)}
        >
          <Image source={selectedCountry.image} />
          <Text style={styles.countryName}>{selectedCountry.code}</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.phoneInput}
          keyboardType="phone-pad"
          placeholder={INPUTS_TEXTS.phone.placeHolder[langMode]}
          placeholderTextColor={`${Theme?.fontColor}`}
          value={phone}
          keyboardAppearance={getThemeProps(themeMode)?.dark ? "dark" : "light"}
          onChangeText={text => {
            setPhone(text)
            onChange({ country: selectedCountry, phone: text })
          }}
          {...props}
        />
      </View>

      {/* Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View
          style={{
            ...styles.overlay,
            flex: 1,
            justifyContent: "flex-end",
            backgroundColor: "rgba(0,0,0,0.35)",
          }}
        >
          <Pressable
            style={styles.overlay}
            onPress={() => setModalVisible(false)}
          />
          <View style={styles.modalContent}>
            <TextInput
              placeholder={
                langMode === "ar" ? "ابحث عن الدولة" : "Search country"
              }
              placeholderTextColor={Theme.fontColor}
              keyboardAppearance={
                getThemeProps(themeMode)?.dark ? "dark" : "light"
              }
              style={[
                styles.searchInput,
                { textAlign: langMode === "ar" ? "right" : "left" },
              ]}
              value={search}
              onChangeText={handleSearch}
            />
            <FlatList
              data={filteredCountries}
              keyExtractor={item => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.countryItem}
                  onPress={() => handleCountrySelect(item)}
                >
                  <Image source={item.image} />
                  <Text style={styles.countryText}>{item[langMode]}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  )
}

const stylesSheet = props =>
  StyleSheet.create({
    container: {
      width: "100%",
      flexDirection: "row",
      borderRadius: 8,
      overflow: "hidden",
      alignItems: "center",
      backgroundColor: `${props?.prymaryBackgroundColor}`,
    },
    countrySelector: {
      height: "100%",
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
      padding: 10,
      backgroundColor: props.pageBreaker,
      borderEndWidth: 1,
      borderEndColor: props.mobileBorder,
    },
    countryName: {
      color: `${props?.fontColor}`,
    },
    phoneInput: {
      flex: 1,
      padding: 10,
      color: `${props?.fontColor}`,
      backgroundColor: props.pageBreaker,
      paddingStart: 10,
    },
    modalContent: {
      backgroundColor: `${props?.prymaryBackgroundColor}`,
      borderRadius: 20,
      maxHeight: "60%",
      padding: 16,
      paddingBottom: 25,
    },
    searchInput: {
      padding: 8,
      marginBottom: 10,
      borderRadius: 8,
      color: `${props?.fontColor}`,
      backgroundColor: props.pageBreaker,
    },
    countryItem: {
      borderBottomWidth: 1,
      borderColor: props.mobileBorder,
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 10,
    },
    countryText: {
      marginLeft: 10,
      color: `${props?.fontColor}`,
    },
    closeButton: {
      alignSelf: "center",
      marginTop: 10,
      padding: 10,
    },
    closeText: {
      color: `${props?.fontColor}`,
      fontWeight: "bold",
    },
    overlay: {
      flex: 1,
      backgroundColor: "fffff00",
    },
  })

export default PhoneInput
