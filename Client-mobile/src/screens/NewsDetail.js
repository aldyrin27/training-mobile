import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import {
  Button,
  Card,
  TextInput,
  DataTable,
  ActivityIndicator,
} from "react-native-paper";
import { gql, useQuery } from "@apollo/client";
import { useState } from "react";
import { FontAwesome } from "@expo/vector-icons";

export default function NewsDetail({ route }) {
  const { newsId } = route.params;
  const navigation = useNavigation();
  const [text, setText] = useState("");
  const GET_DETAIL_POST = gql`
    query FindPostDetail($findPostDetailId: ID) {
      findPostDetail(id: $findPostDetailId) {
        title
        imgUrl
        id
        content
        Category {
          name
        }
        User {
          email
        }
        Tags {
          name
        }
      }
    }
  `;

  const { loading, error, data } = useQuery(GET_DETAIL_POST, {
    variables: {
      findPostDetailId: newsId,
    },
  });

  console.log(loading, error, data, "wadidaw");

  if (error) {
    <View>
      <Text>Something Error</Text>
    </View>;
  }

  return (
    <>
      {loading ? (
        <ActivityIndicator size="small" color="#0000ff" />
      ) : (
        <View style={styles.container}>
          <Text style={{ margin: 10 }}>Read News</Text>
          <Card>
            <Card.Cover source={{ uri: data.findPostDetail.imgUrl }} />
            <Card.Title
              title={data.findPostDetail.title}
              subtitle={data.findPostDetail.Category.name}
            />
            <Card.Content>
              <Text variant="bodyMedium">{data.findPostDetail.content}</Text>
              <Text variant="titleSmall">
                Tags : {data.findPostDetail.Tags.map((tag) => tag.name)}
              </Text>
              <Text variant="titleSmall">
                Author News : {data.findPostDetail.User.email}
              </Text>
            </Card.Content>
            <Card.Actions>
              <Button
                onPress={() => {
                  navigation.navigate("Home");
                }}
              >
                Back
              </Button>
            </Card.Actions>
            <DataTable>
              <DataTable.Header>
                <DataTable.Title>From</DataTable.Title>
                <DataTable.Title>Comment</DataTable.Title>
                <DataTable.Title>Date</DataTable.Title>
              </DataTable.Header>
              <DataTable.Row>
                <DataTable.Cell>Cahyadi</DataTable.Cell>
                <DataTable.Cell>Nice News btw</DataTable.Cell>
                <DataTable.Cell>14-Nov-23</DataTable.Cell>
              </DataTable.Row>
            </DataTable>
            <View style={{ flexDirection: "row", justifyContent: "center" }}>
              <Button>Read All Comment</Button>
              <Button>Submit Comment</Button>
            </View>
          </Card>
        </View>
      )}
      <View>
        <Text style={{ textAlign: "center", marginBottom: 5 }}>
          Share News!
        </Text>
      </View>
      <View style={styles.body}>
        <FontAwesome name="instagram" size={42} color="black" />
        <FontAwesome name="facebook-square" size={42} color="black" />
        <FontAwesome name="twitter-square" size={42} color="black" />
        <FontAwesome name="whatsapp" size={42} color="black" />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 5,
    padding: 20,
  },
  body: {
    flex: 1,
    flexDirection: "row",
    gap: 15,
    justifyContent: "center",
  },
});
