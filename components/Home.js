import React, { useEffect, useState, useContext } from "react";
import { SafeAreaView, View, Text, StyleSheet, ScrollView, Image } from "react-native";
import {AppContext} from "./Context";
import iconUp from "./icons/arrow-up.png";
import iconDown from "./icons/arrow-down.png";

function Home({navigation}) {
    const [cryptoData,setCryptoData] = useState([]);
    const [message,setMessage] = useState('Loading...');
    const [showMessage,setShowMessage] = useState(false);
    const {currency} = useContext(AppContext);
    const apiURL = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.toLowerCase()}&order=market_cap_desc&per_page=100`;
    const currencySign = {
      "INR":"\u20A8",
      "USD":"	\u0024",
      "EUR":"\u20AC",
      "CAD":"CAD\u0024",
      "JPY":"\u00A5",
    }
    const fetchData = async()=>{
      try{
        setMessage("Loading...");
        setShowMessage(true);
        const data = await fetch(apiURL).then(res=>res.json());
        if(data?.status?.error_code != undefined){
          setMessage("Please Try Later!");
        }
        else{
          setShowMessage(false);
          setCryptoData(data);
        }
      }catch(err){
        console.log(err);
      }
    }

    useEffect(()=>{
      fetchData();
    },[currency]);

    const formatPrice = (price)=>{
      return price;
      const fl = Math.parseFloat(price).toFixed(2);
      let point = parseFloat((parseFloat(price)-Math.floor(parseFloat(price))).toFixed().toPrecision(2));
      return (fl+point);
    }
  
    return (<>
      <SafeAreaView style={{flex:1}}>
        {showMessage?
            <View style={styles.messageStyle}>
              <Text style={styles.messageTextStyle}>
                {`${message}`}
              </Text>
            </View>
            :<>
            <ScrollView style={styles.scrollViewStyle} contentContainerStyle={styles.scrollViewContainerStyle}>
                {cryptoData?.map((crypto,idx)=>{
                  return <View style={styles.cardStyle} key={crypto.id}>
                        <Image style={styles.imageStyle} src={crypto.image}/>
                        <Text style={styles.headingStyle}>{crypto.name}</Text>
                        <View style={styles.detailStyle}>
                          <Text style={{textAlign:'left',width:100,color:'white'}}>{`${currencySign[currency]} `}{`${formatPrice(crypto.current_price)}`}</Text>
                          <View style={{display:'flex',flexDirection:'row',justifyContent:'center', alignItems:'center', gap:4}}>
                            <Image style={{width:10,height:10}} 
                            source={parseFloat(crypto.price_change_percentage_24h)<0?iconDown:iconUp}/>
                            <Text style={{
                              textAlign:'left',
                              width:100,
                              color:parseFloat(crypto.price_change_percentage_24h)<0?"red":"green"
                              }}>

                                {`${Math.abs(parseFloat(crypto.price_change_percentage_24h))}%`}
                              </Text>
                          </View>
                        </View>
                    </View>
                  })
                }
            </ScrollView>
            </>
          }
      </SafeAreaView>
</>);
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
    backgroundColor:'white',
  },
  scrollViewContainerStyle:{
    display:'flex',
    justifyContent:'start',
    alignItems:'flex-start',
    flexDirection:'col',
    gap:5,
    padding:10,
  },
  cardStyle:{
    display:'flex',
    justifyContent:'space-between',
    alignItems:'center',
    flexDirection:'row',
    backgroundColor:'#1C1C1C',
    borderWidth:2,
    borderColor:'#E9C200',
    borderRadius:20,
    paddingVertical:5,
    paddingHorizontal:10,
    gap:30,
    height:80,
  },
  imageStyle:{
    width:40,
    height:40,
  },
  headingStyle:{
    fontSize:20,
    fontWeight:'300',
    color:'white',
    fontFamily:'lucida grande',
    flexGrow:1,
    flexShrink:1,
  },
  detailStyle:{
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    textAlign:'left',
    gap:3,
    color:'white',
  },
  messageStyle:{
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    flex:1,
  },
  messageTextStyle:{
    fontSize:20,
    fontWeight:'bold',
    color:'gray',
    textAlign:'center',
  },
});

export default Home;