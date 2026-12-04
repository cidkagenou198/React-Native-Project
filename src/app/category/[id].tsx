import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';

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
      {/* FlatList virtualizes the 2-column grid via numColumns, stable keys, and header/empty components. */}
      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>
              {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.icon}>📦</Text>
            <Text style={styles.emptyTitle}>Nothing stocked yet</Text>
            <Text style={styles.message}>
              {category.name} is a valid category, but it has no products right now. Check back soon!
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F7FB' },
  list: { padding: 12 },
  row: { justifyContent: 'space-between', gap: 12, marginBottom: 12 },
  header: { marginBottom: 12, paddingHorizontal: 2 },
  title: { fontSize: 22, fontWeight: '700', color: '#102A43' },
  count: { marginTop: 2, fontSize: 13, color: '#52667A' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  icon: { fontSize: 44 },
  errorTitle: { marginTop: 8, fontSize: 20, fontWeight: '700', color: '#B00020' },
  empty: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E3E8F0',
  },
  emptyTitle: { marginTop: 8, fontSize: 18, fontWeight: '700', color: '#1B4965' },
  message: { marginTop: 6, fontSize: 14, lineHeight: 20, color: '#52667A', textAlign: 'center' },
});
