import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Category } from '@/data/categories';

// Typed callback prop: parent decides what happens when a category card is tapped.
type Props = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name} category`}>
      {failed ? (
        <View style={[styles.image, styles.fallback]}>
          <Text style={styles.fallbackText}>{category.name.charAt(0)}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          onError={() => setFailed(true)}
          accessibilityLabel={category.name}
        />
      )}
      <Text style={styles.name} numberOfLines={1}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 10,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E3E8F0',
  },
  pressed: { opacity: 0.7 },
  image: { width: '100%', height: 110, borderRadius: 10, backgroundColor: '#E3E8F0' },
  fallback: { alignItems: 'center', justifyContent: 'center' },
  fallbackText: { fontSize: 36, fontWeight: '700', color: '#1B4965' },
  name: { marginTop: 8, fontSize: 15, fontWeight: '600', color: '#102A43' },
});
