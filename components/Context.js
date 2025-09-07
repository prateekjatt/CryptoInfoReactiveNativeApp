import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AppContext = createContext();

function Context(props) {
    const [currency,setCurrency] = useState('INR');
    useEffect(()=>{
      (async()=>{
        if(!(await AsyncStorage.getItem('currency'))){
          await AsyncStorage.setItem('currency','INR');
        }
        else{
          setCurrency(await AsyncStorage.getItem('currency'));
        }
      })();
    },[]);
    const handleCurrencyChange = async(cur)=>{
        setCurrency(cur);
        AsyncStorage.setItem('currency',cur);
    }
    return (
        <AppContext.Provider value={{
            currency,
            handleCurrencyChange
        }}>
            {props.children}
        </AppContext.Provider>
    );
}

export default Context;
