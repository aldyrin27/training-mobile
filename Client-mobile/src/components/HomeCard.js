import { Button, Text, View, Dimensions, StyleSheet, Image } from "react-native";
import { useNavigation } from '@react-navigation/native';
import utilities from "../constants/utililties";

export default function HomeCard({posts}) {
    const navigation = useNavigation();
    const {width , height} = Dimensions.get("window")
    

    return (
        <View style={{
            width: "auto",
            height: height * 0.5,
            padding: utilities.padding.md
        }}>
            <View style={{
                borderColor: "grey",
                borderWidth: 0.5,
                borderRadius: 15,
                flex: 1,
                overflow: "hidden"
            }}>
                <View style={{flex:1}}>
                    <Image 
                    source={{uri: posts.imgUrl}}
                    style={{flex: 1}}
                    resizeMode="stretch"
                    />
                </View>
                <View style={{
                    flex:1,
                    padding : utilities.padding.md
                }}>
                    <Text style={{fontSize: utilities.fontSize.lg, fontWeight: "bold",
                    color : "rgb(8, 51, 68)"}}>
                        {posts.title}
                    </Text>
                    <Text style={{fontSize: utilities.fontSize.md,
                    color : "rgb(22, 78, 99)"
                    }}>
                        {posts.content}
                    </Text>
                </View>
                    <Button title="Read News" color="black" style={{ borderRadius: 15 }} 
                    onPress={() => {
                        navigation.navigate("NewsDetail", {
                          newsId: posts.id
                        });
                      }}/>
            </View>
        </View>
    )
}