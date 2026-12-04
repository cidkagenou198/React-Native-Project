import { Stack, useLocalSearchParams } from 'expo-router';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  // Dynamic `[id]` route parameter read from Expo Router URL params.
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  if (!category) {
    return (
      <SafeAreaView style={styles.safe}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centered}>
          <Text style={styles.icon}>🔍</Text>
          <Text style={styles.errorTitle}>Category not found</Text>
          <Text style={styles.message}>
            We couldn&apos;t find a category with ID &quot;{id}&quot;. Go back and choose one from Home.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ title: category.name ?? 'Category' }} />
      <View style={styles.centered}>
        <Text style={styles.title}>{category.name}</Text>
        <Text style={styles.message}>Products coming next.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F7FB' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  icon: { fontSize: 44 },
  title: { fontSize: 24, fontWeight: '700', color: '#102A43' },
  errorTitle: { marginTop: 8, fontSize: 20, fontWeight: '700', color: '#B00020' },
  message: { marginTop: 6, fontSize: 14, lineHeight: 20, color: '#52667A', textAlign: 'center' },
});
