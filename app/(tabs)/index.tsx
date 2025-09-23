import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import FormScreen from '../../src/screens/FormScreen';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <FormScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b1220',
  },
});
