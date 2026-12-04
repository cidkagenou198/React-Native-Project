import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '@/data/products';

// Typed callback prop: passes the tapped product back to the parent screen.
type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <View style={styles.card}>
      {failed ? (
        <View style={[styles.image, styles.fallback]}>
          <Text style={styles.fallbackText}>{product.name.charAt(0)}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          onError={() => setFailed(true)}
          accessibilityLabel={product.name}
        />
      )}
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
          onPress={() => onAdd(product)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E3E8F0',
  },
  image: { width: '100%', height: 110, borderRadius: 10, backgroundColor: '#E3E8F0' },
  fallback: { alignItems: 'center', justifyContent: 'center' },
  fallbackText: { fontSize: 36, fontWeight: '700', color: '#1B4965' },
  name: { marginTop: 8, fontSize: 14, fontWeight: '600', color: '#102A43', minHeight: 36 },
  quantity: { fontSize: 12, color: '#52667A', marginTop: 2 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  price: { fontSize: 15, fontWeight: '700', color: '#102A43' },
  addButton: {
    borderWidth: 1.5,
    borderColor: '#1B4965',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  pressed: { opacity: 0.6 },
  addText: { color: '#1B4965', fontWeight: '700', fontSize: 13 },
});
