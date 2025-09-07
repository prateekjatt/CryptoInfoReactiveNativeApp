import React from "react";
import { SafeAreaView, StyleSheet, Text, ScrollView } from "react-native";

function Info() {
  
    return (
      <SafeAreaView>
        <ScrollView style={styles.scrollViewStyle}>
          <Text  style={styles.textStyle}>
            <Text style={styles.bold}>Crypto Info</Text> is a cryptocurrency information provider. 
          </Text>
          <Text  style={styles.textStyle}>
            Users can track top 100 crypto currency of market ranked by total market capitalization and providing information about current market price and price change percentage.
          </Text>
          <Text  style={styles.textStyle}>
            This app uses <Text style={styles.bold}>CoinGecko API</Text> to get current crypto market data.
          </Text>
          <Text  style={styles.textStyle}>
            App Designed and Developed By <Text style={styles.bold}>Prateek Kumar</Text>.
          </Text>
        </ScrollView>
      </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    textStyle: {
      marginTop: 8,
      fontSize: 18,
      fontWeight: '400',
      color:'black'
    },
    scrollViewStyle:{
      padding:10,
    },
    bold:{
      fontWeight:"bold",
    }
  });

export default Info;