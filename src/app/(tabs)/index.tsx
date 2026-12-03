import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <Text style={styles.location}>📍 North Campus</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#8A9BB0"
          />
        </View>

        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Everything a student needs, from lecture hall to hostel room. Pick a category to start browsing.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F7FB' },
  header: { backgroundColor: '#1B4965', paddingHorizontal: 16, paddingVertical: 16 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  appName: { fontSize: 26, fontWeight: '800', color: '#FFFFFF' },
  tagline: { fontSize: 14, color: '#CAE9FF', marginTop: 2 },
  location: { fontSize: 13, color: '#FFFFFF' },
  content: { padding: 16 },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D3DCE8',
  },
  searchInput: { flex: 1, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: '#102A43' },
  sectionTitle: { marginTop: 20, fontSize: 20, fontWeight: '700', color: '#102A43' },
  sectionIntro: { marginTop: 4, marginBottom: 14, fontSize: 14, lineHeight: 20, color: '#52667A' },
});
