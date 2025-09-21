import { SafeAreaView, StatusBar } from 'react-native';
import FormScreen from './src/screens/FormScreen';
export default function App() {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#0b1220' }}>
            <StatusBar barStyle="light-content" />
            <FormScreen />
        </SafeAreaView>
    );
}