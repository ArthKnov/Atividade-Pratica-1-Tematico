import { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts, DMSans_400Regular, DMSans_500Medium, DMSans_700Bold } from '@expo-google-fonts/dm-sans';
import { Syne_800ExtraBold } from '@expo-google-fonts/syne';
import { LinearGradient } from 'expo-linear-gradient';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import Tela1 from './telas/Tela1';
import Tela2 from './telas/Tela2';
import Tela3 from './telas/Tela3';
import Tela4 from './telas/Tela4';
import { filmes } from './src/data/filmes';
import { estilos, tema } from './estilos';

SplashScreen.preventAutoHideAsync();

const Stack = createNativeStackNavigator();

const headerBg = () => (
  <LinearGradient colors={tema.gradHeader} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
);

export default function App() {
  const [loaded, error] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
    Syne_800ExtraBold,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return <View style={estilos.appLoading} />;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          initialRouteName="Tela1"
          screenOptions={{
            headerBackground: headerBg,
            headerStyle: { backgroundColor: 'transparent' },
            headerShadowVisible: false,
            headerTintColor: tema.accent,
            headerTitleStyle: {
              fontFamily: tema.fontDisplay,
              fontSize: 17,
              color: tema.headerTint,
            },
            headerBackTitleVisible: false,
            contentStyle: { backgroundColor: tema.bg },
          }}
        >
          <Stack.Screen name="Tela1" component={Tela1} options={{ title: filmes[0].headerTitle }} />
          <Stack.Screen name="Tela2" component={Tela2} options={{ title: filmes[1].headerTitle }} />
          <Stack.Screen name="Tela3" component={Tela3} options={{ title: filmes[2].headerTitle }} />
          <Stack.Screen name="Tela4" component={Tela4} options={{ title: filmes[3].headerTitle }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
