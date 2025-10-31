import { NavigationContainer } from '@react-navigation/native';
import  {useFonts } from 'expo-font'
import Router from './src/router';

export default function App() {

  const [fontLoaded] = useFonts({
   'Lexend-Regular': require('./assets/fonts/Lexend-Regular.ttf'),
   'Lexend-Medium': require('./assets/fonts/Lexend-Medium.ttf'),
   'Lexend-Bold': require('./assets/fonts/Lexend-Bold.ttf'),
  })


  if (!fontLoaded) return null

  return (
    <NavigationContainer>
      <Router/>
    </NavigationContainer>
  );
}
