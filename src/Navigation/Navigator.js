import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Dashboard from '../Screens/Dashboard';
import LoginSignUp from '../Screens/LoginSignUp';

const Stack = createNativeStackNavigator();

export default function Navigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={
                {
                    headerShown:false
                }
            }>
                <Stack.Screen name='LoginSignUp' component={LoginSignUp} />
                <Stack.Screen name='Dashboard' component={Dashboard} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}