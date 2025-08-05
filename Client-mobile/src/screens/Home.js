import * as React from "react";
import { View, Text, Button, StyleSheet, ScrollView, ActivityIndicator, Image } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeCard from "../components/HomeCard";
import { useNavigation } from "@react-navigation/native";
import { useQuery, gql } from '@apollo/client';
import utilities from "../constants/utililties";

const GET_POSTS = gql`
query findPosts {
  findPosts {
    id
    content
    categoryId
    imgUrl
    title
    UserMongoId
    Category {
      name
    }
  }
}

`;

export default function Home() {
  const navigation = useNavigation();
  const { loading, error, data } = useQuery(GET_POSTS)

  console.log(loading,error,data)

  if(error) {
    <View >
      <Text>Something Error</Text>
    </View>
  }

  return (
    <>
      <View
        style={[
          styles.container,
          {
            flexDirection: "column",
          },
        ]}
      >
        <View style={[styles.topHeader]}>
          <View style={{flex:4}}>
          <Text style={{fontSize: utilities.fontSize.xl, textAlign:"center"}}>READ NEWS</Text>
          <Image 
                    source={{uri: "https://st2.depositphotos.com/6789684/12262/v/450/depositphotos_122620866-stock-illustration-illustration-of-flat-icon.jpg"}}
                    style={{flex: 1}}
                    resizeMode="stretch"
                    />
          </View>

          <ScrollView style={{flex:2}} horizontal>
            <View style={{flexDirection: "row", gap: 10}}>
            <Button title="Politics" color={"black"}/>
            <Button title="LifeStyle" color={"black"}/>
            <Button title="National" color={"black"}/>
            <Button title="International" color={"black"}/>
            <Button title="#Palestine" color={"black"}/>
            <Button title="#2024" color={"black"}/>
            </View>
          </ScrollView>
        </View>
        <View>
          <Text style={{fontSize:utilities.fontSize.lg, margin:5, textAlign:"center",color:"grey"}}>All News</Text>
        </View>
        <View style={[styles.card]}>
          <ScrollView>
            {
              loading ? <ActivityIndicator size="small" color="#0000ff" /> : data.findPosts.map((posts) => {
                return <HomeCard 
                posts={posts}
                key={posts.id}
                />
              })
            }
          </ScrollView>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  topHeader: {
    flex: 2,
  },
  card: {
    flex: 4,
  },
});
