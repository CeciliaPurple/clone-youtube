import { View, Text, StyleSheet } from "react-native"
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

export default function Nav() {
    return (
        <View>
            <FontAwesome5 name="compass" size={24} color="black" />
            <View>
                <View style={styles.button}>

                </View>
            </View>
        </View>

    )
}

const styles = StyleSheet.create({
});
