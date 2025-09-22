import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


// Dashboard only shown after login
// All navigation options are hidden before login
export default function Dashboard() {
  const router = useRouter();

  return (
  <LinearGradient colors={["#388E3C", "#4CAF50", "#8BC34A"]} start={{x:0,y:0}} end={{x:1,y:1}} style={styles.gradient}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.appName}>Kisaan Sethu</Text>
          <Text style={styles.slogan}>Aapka Apna Maargdarshak</Text>
          <Text style={styles.title}>Welcome to your Dashboard</Text>
        </View>
  <View style={styles.grid}>
          <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/weather')}>
            <Text style={styles.icon}>🌤️</Text>
            <Text style={styles.cardText}>Weather</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/market')}>
            <Text style={styles.icon}>💰</Text>
            <Text style={styles.cardText}>Market</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/pest')}>
            <Text style={styles.icon}>🐛</Text>
            <Text style={styles.cardText}>Pest Detection</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/community')}>
            <Text style={styles.icon}>🤝</Text>
            <Text style={styles.cardText}>Community</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      {/* Footer Navigation */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerBtn} onPress={() => router.push('/(tabs)/weather')}>
          <Text style={styles.footerIcon}>🌤️</Text>
          <Text style={styles.footerText}>Weather</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerBtn} onPress={() => router.push('/(tabs)/market')}>
          <Text style={styles.footerIcon}>💰</Text>
          <Text style={styles.footerText}>Market</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerBtn} onPress={() => router.push('/(tabs)/pest')}>
          <Text style={styles.footerIcon}>🐛</Text>
          <Text style={styles.footerText}>Pest</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerBtn} onPress={() => router.push('/(tabs)/community')}>
          <Text style={styles.footerIcon}>🤝</Text>
          <Text style={styles.footerText}>Community</Text>
        </TouchableOpacity>
      </View>
      {/* Chatbot Button */}
      <TouchableOpacity style={styles.chatbotBtn} onPress={() => router.push('/chatbot')}>
        <Text style={styles.chatbotIcon}>🤖</Text>
        <Text style={styles.chatbotText}>Chatbot & Voice Assistant</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { flexGrow: 1, paddingBottom: 100 },
  header: { alignItems: 'center', padding: 30 },
  appName: { fontSize: 40, fontWeight: 'bold', color: '#fff', textShadowColor: '#2E7D32', textShadowOffset: {width: 2, height: 2}, textShadowRadius: 6 },
  slogan: { fontSize: 18, color: '#fffde7', fontStyle: 'italic', marginBottom: 10, textShadowColor: '#2E7D32', textShadowOffset: {width: 1, height: 1}, textShadowRadius: 4 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 30, textShadowColor: '#4CAF50', textShadowOffset: {width: 1, height: 1}, textShadowRadius: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around', marginBottom: 40 },
  card: {
    backgroundColor: 'rgba(255,255,255,0.98)',
    width: '45%',
    height: 140,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
  },
  icon: { fontSize: 52, marginBottom: 12 },
  cardText: { fontSize: 20, fontWeight: 'bold', color: '#388E3C' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.98)',
    paddingVertical: 16,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.13,
    shadowRadius: 8,
  },
  footerBtn: { alignItems: 'center', flex: 1 },
  footerIcon: { fontSize: 32 },
  footerText: { fontSize: 15, color: '#388E3C', fontWeight: 'bold' },
  chatbotBtn: {
    position: 'absolute',
    right: 24,
    bottom: 110,
    backgroundColor: '#388E3C',
    borderRadius: 36,
    paddingVertical: 16,
    paddingHorizontal: 28,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
  },
  chatbotIcon: { fontSize: 28, color: 'white', marginRight: 12 },
  chatbotText: { color: 'white', fontWeight: 'bold', fontSize: 17 },
});
