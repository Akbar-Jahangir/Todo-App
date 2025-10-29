
import {
  StyleSheet

} from 'react-native';
import { NavigationContainer,DefaultTheme } from '@amazon-devices/react-navigation__native';
import { createStackNavigator } from '@amazon-devices/react-navigation__stack';
import { HomeScreen,QuotesScreen } from './screens';

export const App = () => {

const Stack = createStackNavigator();
  const AppTheme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        background: "#232F3E",
        text: "black",
    },
  };

  return (
    <NavigationContainer theme={AppTheme}>
      <Stack.Navigator>
        <Stack.Screen name='HomeScreen' component={HomeScreen}/>
        <Stack.Screen name='QuotesScreen' component={QuotesScreen}/>
      </Stack.Navigator>
    </NavigationContainer>

  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
});
