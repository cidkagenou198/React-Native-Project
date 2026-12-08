import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import ProductCard from '@/components/ProductCard';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { configError, supabase } from '../../../utils/supabase';

// Layout-only filler so an odd last row keeps equal-width cards. It is never a database row.
type Spacer = { id: string; spacer: true };
type ListItem = Product | Spacer;

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Re-runs whenever the route id changes. `cancelled` ignores responses from an older id.
  useEffect(() => {
    let cancelled = false;
    setCategory(null);
    setProducts([]);
    setError(null);

    if (configError) {
      setError(configError);
      setLoading(false);
      return;
    }
    // A non-numeric id can never match a bigint id: treat it as not found without querying.
    if (!id || !/^\d+$/.test(id)) {
      setLoading(false);
      return;
    }
    setLoading(true);

    async function load() {
      const [categoryResult, productsResult] = await Promise.all([
        supabase.from('category').select('id, name, image').eq('id', id).maybeSingle(),
        supabase
          .from('products')
          .select('id, name, image, category_id, quantity, price')
          .eq('category_id', id)
          .order('name'),
      ]);
      if (cancelled) return;

      if (categoryResult.error || productsResult.error) {
        setError((categoryResult.error ?? productsResult.error)?.message ?? 'Unknown error');
      } else {
        const row = categoryResult.data;
        setCategory(row ? { id: String(row.id), name: row.name, image: row.image } : null);
        setProducts(
          (productsResult.data ?? []).map((p) => ({
            id: String(p.id),
            name: p.name,
            image: p.image,
            category_id: String(p.category_id),
            quantity: p.quantity,
            price: Number(p.price),
          })),
        );
      }
      setLoading(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} will be addable to a cart in a future update.`);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <Stack.Screen options={{ title: 'Loading…' }} />
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#1B4965" />
        </View>
      </SafeAreaView>
    );
  }

  if (error !== null) {
    return (
      <SafeAreaView style={styles.safe}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centered}>
          <Text style={styles.icon}>⚠️</Text>
          <Text style={styles.errorTitle}>Could not load products</Text>
          <Text style={styles.message}>{error}</Text>
        </View>
      </SafeAreaView>
    );
  }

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

  const data: ListItem[] =
    products.length % 2 === 1 ? [...products, { id: 'layout-spacer', spacer: true }] : products;

  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ title: category.name ?? 'Category' }} />
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={({ item }) =>
          'spacer' in item ? (
            <View style={styles.spacer} />
          ) : (
            <ProductCard product={item} onAdd={handleAdd} />
          )
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>
              {products.length} {products.length === 1 ? 'product' : 'products'}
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
  spacer: { flex: 1 },
  header: { marginBottom: 12, paddingHorizontal: 2 },
  title: { fontSize: 22, fontWeight: '700', color: '#102A43' },
  count: { marginTop: 2, fontSize: 13, color: '#52667A' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  icon: { fontSize: 44 },
  errorTitle: { marginTop: 8, fontSize: 20, fontWeight: '700', color: '#B00020' },
  empty: { alignItems: 'center', padding: 24, backgroundColor: '#FFFFFF', borderRadius: 14, borderWidth: 1, borderColor: '#E3E8F0' },
  emptyTitle: { marginTop: 8, fontSize: 18, fontWeight: '700', color: '#1B4965' },
  message: { marginTop: 6, fontSize: 14, lineHeight: 20, color: '#52667A', textAlign: 'center' },
});
