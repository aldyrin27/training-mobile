import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../screens/Home";
import NewsDetail from "../screens/NewsDetail";

export default function MainStack() {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={Home}
        options={{ title: "News Portal", headerShown: true }}
      />
      <Stack.Screen name="NewsDetail" component={NewsDetail} options={{headerShown : false}}/>
    </Stack.Navigator>
  );
}
