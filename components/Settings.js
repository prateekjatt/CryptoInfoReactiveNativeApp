import React, { useContext } from "react";
import { SafeAreaView, StyleSheet, ScrollView, Text, View } from "react-native";
import SelectDropdown from "react-native-select-dropdown";
import {AppContext} from "./Context";

function Settings() {
    const {currency,handleCurrencyChange} = useContext(AppContext);
    return (
      <SafeAreaView>
        <ScrollView style={styles.scrollViewStyle} contentContainerStyle={styles.scrollViewContainerStyle}>
            <Text style={styles.textStyle}>Change Currency:</Text>
            <SelectDropdown
              data={["INR","USD","EUR","CAD","JPY"]}
              onSelect={(selectedItem, index) => {
                handleCurrencyChange(selectedItem);
              }}
              renderButton={(selectedItem, isOpened) => {
                return (
                  <View style={styles.dropdownButtonStyle}>
                    <Text style={styles.dropdownButtonTxtStyle}>
                      {currency}
                    </Text>
                    {/* <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={styles.dropdownButtonArrowStyle} /> */}
                  </View>
                );
              }}
              renderItem={(item, index, isSelected) => {
                return (
                  <View style={{...styles.dropdownItemStyle, ...(isSelected && {backgroundColor: '#D2D9DF'})}}>
                    {/* <Icon name={item.icon} style={styles.dropdownItemIconStyle} /> */}
                    <Text style={styles.dropdownItemTxtStyle}>{item}</Text>
                  </View>
                );
              }}
              showsVerticalScrollIndicator={false}
              dropdownStyle={styles.dropdownMenuStyle}
            />
        </ScrollView>
      </SafeAreaView>
    );
}

const styles = StyleSheet.create({
  textStyle: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
    color:'black',
    fontWeight:"bold",
  },
  scrollViewStyle:{
    padding:10,
    display:'flex',
  },
  scrollViewContainerStyle:{
    display:'flex',
    justifyContent:'space-between',
    alignItems:'flex-start',
    flexDirection:'row',
  },
  dropdownButtonStyle: {
    width: 100,
    height: 50,
    backgroundColor: '#E9ECEF',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 0,
  },
  dropdownButtonTxtStyle: {
    flex: 1,
    fontSize: 15,
    alignItems:'center',
    justifyContent:'center',
    textAlign:'center',
    fontWeight: '500',
    color: '#151E26',
  },
  dropdownButtonArrowStyle: {
    fontSize: 28,
  },
  dropdownButtonIconStyle: {
    fontSize: 28,
    marginRight: 8,
  },
  dropdownMenuStyle: {
    backgroundColor: '#E9ECEF',
    borderRadius: 8,
  },
  dropdownItemStyle: {
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  dropdownItemTxtStyle: {
    flex: 1,
    fontSize: 18,
    textAlign:'center',
    fontWeight: '500',
    color: '#151E26',
  },
  dropdownItemIconStyle: {
    fontSize: 28,
    marginRight: 8,
  },
});

export default Settings;