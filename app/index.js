import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Dashboard() {
  const router = useRouter();

  const dashboardOptions = [
    {
      id: 1,
      title: '🤖 AI Assistant',
      subtitle: 'Ask anything with Voice',
      route: '/(tabs)/chatbot',
      color: '#E91E63'
    },
    {
      id: 2,
      title: '🌱 Crop Advisory',
      subtitle: 'Expert Farming Guidance',
      route: '/(tabs)/cropadvisory',
      color: '#4CAF50'
    },
    {
      id: 3,
      title: '🌤️ Weather',
      subtitle: 'Check Weather Updates',
      route: '/(tabs)/weather',
      color: '#2196F3'
    },
    {
      id: 4,
      title: '💰 Market',
      subtitle: 'Market Prices & Trends',
      route: '/(tabs)/market',
      color: '#FF9800'
    },
    {
      id: 5,
      title: '🔍 Pest Detection',
      subtitle: 'Identify Crop Issues',
      route: '/(tabs)/pest',
      color: '#F44336'
    },
    {
      id: 6,
      title: '🏢 About Us',
      subtitle: 'Know About Kisaan Sethu',
      route: '/(tabs)/aboutus',
      color: '#2196F3'
    },
    {
      id: 7,
      title: '👥 Community',
      subtitle: 'Connect with Farmers',
      route: '/(tabs)/community',
      color: '#9C27B0'
    }
  ];

  const handleOptionPress = (route) => {
    router.push(route);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>🌾 Kisaan Sethu</Text>
        <Text style={styles.subText}>आपका अपना मार्गदर्शक</Text>
      </View>

      <View style={styles.optionsContainer}>
        {dashboardOptions.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={[styles.optionCard, { borderLeftColor: option.color }]}
            onPress={() => handleOptionPress(option.route)}
            activeOpacity={0.8}
          >
            <Text style={styles.optionTitle}>{option.title}</Text>
            <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
            <View style={[styles.colorStrip, { backgroundColor: option.color }]} />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  subText: {
    fontSize: 18,
    color: '#c8e6c9',
    textAlign: 'center',
    marginTop: 5,
    fontStyle: 'italic',
  },
  optionsContainer: {
    padding: 20,
  },
  optionCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    borderLeftWidth: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    position: 'relative',
  },
  optionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  optionSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  colorStrip: {
    position: 'absolute',
    right: 15,
    top: 15,
    width: 4,
    height: 40,
    borderRadius: 2,
  },
});
