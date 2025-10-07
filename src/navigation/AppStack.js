import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import ProductsScreen from '../screens/AppScreens/Products.js';
import CartScreen from '../screens/AppScreens/Cart.js';
import OrdersScreen from '../screens/AppScreens/Orders.js';
import ProductDescriptionScreen from '../screens/AppScreens/ProductDescription.js';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Image} from 'react-native';

const Tab = createBottomTabNavigator();
function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#1ab69d',
        tabBarInactiveTintColor: '#999', 
        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}>
      <Tab.Screen
        name="Products"
        component={ProductsScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({focused}) => (
            <Image
              source={require('../assets/products.png')}
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? '#1ab69d' : '#999',
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({focused}) => (
            <Image
              source={require('../assets/cart.png')}
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? '#1ab69d' : '#999',
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({focused}) => (
            <Image
              source={require('../assets/history.png')}
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? '#1ab69d' : '#999',
              }}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="MainTabs" component={AppTabs} />
      <Stack.Screen
        name="ProductDescription"
        component={ProductDescriptionScreen}
      />
    </Stack.Navigator>
  );
}
