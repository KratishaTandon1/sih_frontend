import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AboutUs() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#4CAF50', '#66BB6A', '#81C784']}
        style={styles.headerGradient}
      >
        <View style={styles.headerContent}>
          <Text style={styles.appIcon}>🌾</Text>
          <Text style={styles.appName}>Kisaan Sethu</Text>
          <Text style={styles.slogan}>आपका अपना मार्गदर्शक</Text>
          <Text style={styles.englishSlogan}>Your Own Guide</Text>
        </View>
      </LinearGradient>

      <View style={styles.contentContainer}>
        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>🎯 Our Mission</Text>
          <Text style={styles.sectionText}>
            किसानों को आधुनिक तकनीक और सटीक जानकारी प्रदान करके उनकी खेती में सुधार लाना।
          </Text>
          <Text style={styles.sectionTextEn}>
            To improve farming by providing modern technology and accurate information to farmers.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>🌱 Features</Text>
          <View style={styles.featuresList}>
            <Text style={styles.featureItem}>• Real-time Weather Updates</Text>
            <Text style={styles.featureItem}>• Market Price Information</Text>
            <Text style={styles.featureItem}>• Pest Detection & Solutions</Text>
            <Text style={styles.featureItem}>• Farmer Community Support</Text>
            <Text style={styles.featureItem}>• Multi-language Support</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>👨‍💼 Contact Us</Text>
          <Text style={styles.contactText}>📧 Email: support@kisaansethu.com</Text>
          <Text style={styles.contactText}>📞 Phone: +91 98765 43210</Text>
          <Text style={styles.contactText}>🌐 Website: www.kisaansethu.com</Text>
        </View>

        <View style={styles.versionCard}>
          <Text style={styles.versionText}>Version 1.0.0</Text>
          <Text style={styles.copyrightText}>© 2025 Kisaan Sethu. All rights reserved.</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backButtonText}>← Back to Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  headerGradient: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  appIcon: {
    fontSize: 80,
    marginBottom: 15,
  },
  appName: {
    fontSize: 42,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    letterSpacing: 2,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  slogan: {
    fontSize: 22,
    color: '#E8F5E8',
    textAlign: 'center',
    marginTop: 10,
    fontWeight: '600',
    fontStyle: 'italic',
  },
  englishSlogan: {
    fontSize: 16,
    color: '#C8E6C9',
    textAlign: 'center',
    marginTop: 5,
    fontStyle: 'italic',
  },
  contentContainer: {
    padding: 20,
  },
  infoCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 15,
  },
  sectionText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    marginBottom: 10,
  },
  sectionTextEn: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    fontStyle: 'italic',
  },
  featuresList: {
    paddingLeft: 10,
  },
  featureItem: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    lineHeight: 22,
  },
  contactText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
    lineHeight: 24,
  },
  versionCard: {
    backgroundColor: '#4CAF50',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  versionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  copyrightText: {
    fontSize: 14,
    color: '#C8E6C9',
    textAlign: 'center',
  },
  backButton: {
    backgroundColor: '#2E7D32',
    marginHorizontal: 20,
    marginBottom: 30,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
