import { View, Text, StyleSheet } from "react-native"
import { Image } from "expo-image"
import AntDesign from '@expo/vector-icons/AntDesign';
import Octicons from '@expo/vector-icons/Octicons';
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

export default function Header() {
    return (
        <View style={styles.header}>
            <Octicons name="three-bars" size={20} color="black" style={styles.bars} />
            <View style={styles.container}>
                <Image
                    style={styles.logo}
                    source={require('../../assets/img/Youtube-Logo.png')}
                />
                <AntDesign name="search1" size={24} color="black" />
            </View>

            <View style={styles.container}>
                <Entypo name="dots-three-vertical" size={18} color="black" />
                <View style={styles.login}>
                    <FontAwesome6 name="user-circle" size={20} color="#006effff" />
                    <Text style={styles.textLogin}>Fazer login</Text>
                </View>
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 10
    },
    bars: {
        margin: 5
    },
    container: {
        flexDirection: "row",
        gap: 10,
        alignItems: "center"
    },
    logo: {
        width: 93,
        height: 20
    },
    login: {
        display: "flex",
        flexDirection: "row",
        alignContent: "center",
        justifyContent: "center",
        paddingHorizontal: 10,
        paddingVertical: 6,
        gap: 10,
        border: "1px solid #c2c2c2ff",
        borderRadius: 50
    },
    textLogin: {
        color: "#006effff",
        fontWeight: "500",
        fontSize: 15
    }
});