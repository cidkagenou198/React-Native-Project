import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import CategoryCard from '@/components/CategoryCard';
import { categories, type Category } from '@/data/categories';

export default function HomeScreen() {
  const router = useRouter();
  // Controlled input state: TextInput reads `value` from `searchQuery` and updates it via `onChangeText`.
  const [searchQuery, setSearchQuery] = useState('');

  // Typed press callback navigates to the single dynamic category route `/category/[id]`.
  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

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
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')} style={styles.clearButton} accessibilityLabel="Clear search">
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>

        {searchQuery.trim() !== '' && (
          <Text style={styles.preview}>Searching for: {searchQuery.trim()}</Text>
        )}

        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Everything a student needs, from lecture hall to hostel room. Pick a category to start browsing.
        </Text>

        <View style={styles.grid}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
          ))}
        </View>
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
  clearButton: { paddingHorizontal: 14, paddingVertical: 12 },
  clearText: { fontSize: 16, color: '#52667A' },
  preview: { marginTop: 10, fontSize: 14, color: '#1B4965', fontWeight: '600' },
  sectionTitle: { marginTop: 20, fontSize: 20, fontWeight: '700', color: '#102A43' },
  sectionIntro: { marginTop: 4, marginBottom: 14, fontSize: 14, lineHeight: 20, color: '#52667A' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
});
