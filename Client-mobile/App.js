import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "./src/screens/Home";
import MainTab from "./src/navigators/MainTab";
import client from "./src/config/client";
import { ApolloProvider } from "@apollo/client";


export default function App() {
  return (
    <>
    <ApolloProvider client={client}>
      <NavigationContainer>
        {/* <MainStack /> */}
        <MainTab />
      </NavigationContainer>
    </ApolloProvider>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
