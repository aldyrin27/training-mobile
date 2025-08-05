import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/Home';
import About from '../screens/About';
import { Ionicons } from '@expo/vector-icons';
import MainStack from './MainStack'

const Tab = createBottomTabNavigator();

export default function MainTab() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Landing" component={MainStack}  
      options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color="black" />
          ),
          headerShown : false
        }}
        />
      <Tab.Screen name="About" component={About} 
      options={{
        tabBarLabel: 'About',
        tabBarIcon: ({ color, size }) => (
            <Ionicons name="information-circle" size={size} color="black" />
        ),
      }}
      />
    </Tab.Navigator>
  );
}