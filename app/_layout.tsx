import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarStyle: { display: 'none' } }}>
      <Tabs.Screen name="index" options={{ title: 'Dashboard' }} />
      <Tabs.Screen name="chatbot" options={{ title: 'AI Assistant' }} />
      <Tabs.Screen name="cropadvisory" options={{ title: 'Crop Advisory' }} />
      <Tabs.Screen name="weather" options={{ title: 'Weather' }} />
      <Tabs.Screen name="market" options={{ title: 'Market' }} />
      <Tabs.Screen name="pest" options={{ title: 'Pest Detection' }} />
      <Tabs.Screen name="aboutus" options={{ title: 'About Us' }} />
      <Tabs.Screen name="community" options={{ title: 'Community' }} />
    </Tabs>
  );
}
