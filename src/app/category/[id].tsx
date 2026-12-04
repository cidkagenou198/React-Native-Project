import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  // Dynamic `[id]` route parameter read from Expo Router URL params.
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} will be addable to a cart in a future update.`);
  };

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

  const categoryProducts = products.filter((p) => p.categoryId === id);

  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ title: category.name ?? 'Category' }} />
      <ScrollView contentContainerStyle={styles.list}>
        <Text style={styles.title}>{category.name}</Text>
        <View style={styles.grid}>
          {categoryProducts.map((product) => (
            <View key={product.id} style={styles.itemWrapper}>
              <ProductCard product={product} onAdd={handleAdd} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F7FB' },
  list: { padding: 12 },
  title: { fontSize: 22, fontWeight: '700', color: '#102A43', marginBottom: 12, paddingHorizontal: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  itemWrapper: { width: '48.5%', marginBottom: 12 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  icon: { fontSize: 44 },
  errorTitle: { marginTop: 8, fontSize: 20, fontWeight: '700', color: '#B00020' },
  message: { marginTop: 6, fontSize: 14, lineHeight: 20, color: '#52667A', textAlign: 'center' },
});
