import { StyleSheet, Text, View } from 'react-native';
import Header from './src/components/Header';
import Nav from './src/components/Nav';

export default function App() {
  return (
    <View style={styles.container}>
      <Header />
      <Nav/>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  }
});
