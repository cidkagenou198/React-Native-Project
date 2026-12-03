import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.body}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.text}>
          Trending campus picks and new arrivals will appear here. For now, head to Home and pick a category.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F7FB' },
  body: { padding: 20 },
  title: { fontSize: 24, fontWeight: '700', color: '#102A43' },
  text: { marginTop: 8, fontSize: 15, lineHeight: 22, color: '#52667A' },
});
