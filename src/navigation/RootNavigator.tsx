import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SplashScreen from '../screen/splash';
import {RootStackParamList} from './types';
import MainTabNavigator from './MainTabNavigator';
import SareeMasterScreen from '../screen/saree';
import DesignMasterScreen from '../screen/design';

const Stack = createNativeStackNavigator<RootStackParamList>();
export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="SareeMasterScreen" component={SareeMasterScreen} />
        <Stack.Screen
          name="DesignMasterScreen"
          component={DesignMasterScreen}
        />
        {/* <Stack.Screen name="Main" component={MainTabNavigator} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
