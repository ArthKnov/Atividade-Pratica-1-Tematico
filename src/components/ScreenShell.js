import { View, Text, ScrollView, Pressable, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { estilos, tema, rotasFilmes } from '../../estilos';
import { filmes } from '../data/filmes';

const roman = ['I', 'II', 'III', 'IV'];

export default function ScreenShell({ navigation, index }) {
  const film = filmes[index];

  return (
    <View style={estilos.shell}>
      <LinearGradient colors={tema.gradScreen} style={estilos.gradFill} />
      <LinearGradient colors={tema.gradOrb} style={estilos.orb} />
      <SafeAreaView style={estilos.safe} edges={['bottom', 'left', 'right']}>
        <ScrollView
          style={estilos.scroll}
          contentContainerStyle={estilos.scrollInner}
          showsVerticalScrollIndicator={false}
        >
          <View style={estilos.hero}>
            <View style={estilos.heroTop}>
              <View style={estilos.chip}>
                <Text style={estilos.chipText}>Saga Matrix</Text>
              </View>
              <View style={estilos.iconRing}>
                <Ionicons name={film.icon} size={28} color={tema.accent} />
              </View>
            </View>
            <View style={estilos.titleBlock}>
              <Text style={estilos.kicker}>{film.kicker}</Text>
              <Text style={estilos.title}>{film.title}</Text>
            </View>
          </View>

          <LinearGradient
            colors={tema.gradCardEdge}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={estilos.cardWrap}
          >
            <View style={estilos.card}>
              <Text style={estilos.body}>{film.body}</Text>
              <View style={estilos.tagBlock}>
                <Text style={estilos.tagLabel}>{film.tagLabel}</Text>
                <Text style={estilos.tagValue}>{film.tagValue}</Text>
              </View>
            </View>
          </LinearGradient>

          <View style={estilos.navSection}>
            <Text style={estilos.navLabel}>Navegar</Text>
            <View style={estilos.navRow}>
              {rotasFilmes.map((route, i) => {
                const active = i === index;
                return (
                  <Pressable
                    key={route}
                    accessibilityRole="button"
                    android_ripple={{ color: tema.accentSoft }}
                    style={estilos.navBtn}
                    onPress={() => navigation.navigate(route)}
                  >
                    {active ? (
                      <LinearGradient
                        colors={tema.gradNavOn}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={{
                          flex: 1,
                          minHeight: 52,
                          borderRadius: 16,
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        <Text style={[estilos.navRoman, estilos.navRomanOn]}>{roman[i]}</Text>
                      </LinearGradient>
                    ) : (
                      <View style={[estilos.navBtnInner, { flex: 1 }]}>
                        <Text style={estilos.navRoman}>{roman[i]}</Text>
                      </View>
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>

          <Text style={estilos.footer}>
            {index + 1} / {filmes.length} · Matrix
            {Platform.OS === 'ios' ? ' · ' : ' — '}
            interface temática
          </Text>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
