import React, {useEffect, useState} from 'react';
import {Keyboard, Text, TouchableOpacity, View} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {verticalScale} from '../common/theme/responsive';
import {fonts} from '../common/theme/fonts';
import DashboardScreen from '../screen/dashboard';
import SareeMasterScreen from '../screen/saree';
import DesignMasterScreen from '../screen/design';
import AssignWorkScreen from '../screen/assign';
import WorkListScreen from '../screen/work';
import WorkDetailsScreen from '../screen/workDetails';
import PendingWorkScreen from '../screen/pending';
import CompletedWorkScreen from '../screen/completed';
import WorkerMasterScreen from '../screen/worker';
import ReportsScreen from '../screen/reports';
import {Colors} from '../common/theme/colors';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const DashboardStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="DashboardScreen" component={DashboardScreen} />
    </Stack.Navigator>
  );
};

const SareeStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="SareeMasterScreen" component={SareeMasterScreen} />
      <Stack.Screen name="DesignMasterScreen" component={DesignMasterScreen} />
    </Stack.Navigator>
  );
};

const AssignWorkStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="AssignWorkScreen" component={AssignWorkScreen} />
    </Stack.Navigator>
  );
};

const WorkStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="WorkListScreen" component={WorkListScreen} />
      <Stack.Screen name="WorkDetailsScreen" component={WorkDetailsScreen} />
      <Stack.Screen name="PendingWorkScreen" component={PendingWorkScreen} />
      <Stack.Screen
        name="CompletedWorkScreen"
        component={CompletedWorkScreen}
      />
    </Stack.Navigator>
  );
};

const MoreStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="WorkerMasterScreen" component={WorkerMasterScreen} />
      <Stack.Screen name="ReportsScreen" component={ReportsScreen} />
    </Stack.Navigator>
  );
};

const CustomTabBar = ({state, descriptors, navigation}: any) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        height: verticalScale(85),
        backgroundColor: Colors.black[14],
        alignItems: 'center',
        justifyContent: 'space-around',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingBottom: 10,
      }}>
      {state.routes.map((route: any, index: any) => {
        const {options} = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined ? options.tabBarLabel : route.name;
        const isFocused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };
        return (
          <TouchableOpacity
            key={index}
            onPress={onPress}
            activeOpacity={0.8}
            style={{
              alignItems: 'center',
            }}>
            {options.tabBarIcon({
              color: isFocused ? Colors.yellow[10] : '#ccc',
              focused: isFocused,
              size: 24,
            })}
            <Text
              style={{
                color: isFocused ? Colors.yellow[10] : '#ccc',
                fontSize: 13,
                marginTop: 5,
                fontFamily: isFocused ? fonts.bold : fonts.medium,
              }}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const MainTabNavigator = () => {
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardVisible(true);
    });

    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardVisible(false);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);
  return (
    <Tab.Navigator
      tabBar={props => (!keyboardVisible ? <CustomTabBar {...props} /> : null)}
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
      }}>
      <Tab.Screen
        name="Dashboard"
        component={DashboardStack}
        options={{
          tabBarLabel: 'Dashboard',
          tabBarIcon: ({color, size}) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Sarees"
        component={SareeStack}
        options={{
          tabBarLabel: 'Sarees',
          tabBarIcon: ({color, size}) => (
            <MaterialCommunityIcons name="hanger" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Assign"
        component={AssignWorkStack}
        options={{
          tabBarLabel: 'Assign',
          tabBarIcon: ({color, size}) => (
            <MaterialCommunityIcons
              name="clipboard-text"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Work"
        component={WorkStack}
        options={{
          tabBarLabel: 'Work',

          tabBarIcon: ({color, size}) => (
            <Ionicons name="briefcase" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="More"
        component={MoreStack}
        options={{
          tabBarLabel: 'More',
          tabBarIcon: ({color, size}) => (
            <Ionicons name="menu" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
