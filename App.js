import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Home from "./components/Home";
import Info from "./components/Info";
import Settings from "./components/Settings";
import { Image, StatusBar, StyleSheet, Text } from 'react-native';
import Context from './components/Context';

const Tab = createBottomTabNavigator();

function App() {

  return (<>
    <StatusBar
      barStyle='light-content'
      backgroundColor={"#E9C200"}
      />
    <Context>
    <NavigationContainer>
      <Tab.Navigator initialRouteName='Crypto' screenOptions={{
        headerShown:true,
        tabBarStyle:style.tabBarStyle,
        tabBarLabelStyle:style.tabBarLabelStyle,
        headerStyle:style.headerStyle,
        headerTitleStyle:style.headerTitleStyle,
        }}>
        <Tab.Screen name='Crypto' component={Home} options={{
          tabBarIcon:({focused,color,size})=>{
            return <Image style={style.tabImageStyle} source={require("./components/icons/crypto.png")}/>
          },
          tabBarActiveBackgroundColor:"#1B1B1B",
          tabBarLabel:({focused,color})=>{
            if(focused) return <Text style={style.tabBarFocusedLabelStyle}>Crypto</Text>
            else return <Text style={style.tabBarLabelStyle}>Crypto</Text>
          }
        }}/>
        <Tab.Screen name='About Us' component={Info} options={{
          tabBarIcon:({focused,color,size})=>{
            return <Image style={style.tabImageStyle} source={require("./components/icons/info.png")}/>
          },
          tabBarActiveBackgroundColor:"#1B1B1B",
          tabBarLabel:({focused,color})=>{
            if(focused) return <Text style={style.tabBarFocusedLabelStyle}>About Us</Text>
            else return <Text style={style.tabBarLabelStyle}>About Us</Text>
          }
        }}/>
        <Tab.Screen name='Settings' component={Settings} options={{
          tabBarIcon:({focused,color,size})=>{
            return <Image style={style.tabImageStyle} source={require("./components/icons/settings.png")}/>
          },
          tabBarActiveBackgroundColor:"#1B1B1B",
          tabBarLabel:({focused,color})=>{
            if(focused) return <Text style={style.tabBarFocusedLabelStyle}>Settings</Text>
            else return <Text style={style.tabBarLabelStyle}>Settings</Text>
          }
        }}/>
      </Tab.Navigator>
    </NavigationContainer>
    </Context>
    </>);
}

const style = StyleSheet.create({
  tabImageStyle:{
    width:30,
    height:20,
    objectFit:'contain',
  },
  tabBarStyle:{
    height:60,
    backgroundColor:"#242424",
    display:'flex',
    alignItems:'center',
    flexDirection:'column',
    justifyContent:'space-around',

  },
  tabBarFocusedLabelStyle:{
    marginBottom:10,
    fontWeight:'bold',
    color:"white",
    fontSize:12,
  },
  tabBarLabelStyle:{
    marginBottom:10,
    fontWeight:'400',
    color:"white",
    fontSize:10,
  },
  headerStyle:{
    backgroundColor:"#242424",
  },
  headerTitleStyle:{
    color:"#E9C200",
  }
});



export default App;
