import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

type ToastItem = {
  id: string;
  message: string;
};

export default function ToastContainer({ toasts }: { toasts: ToastItem[] }) {
  return (
    <View style={styles.container} pointerEvents="none">
      {toasts.map(toast => (
        <View key={toast.id} style={styles.toast}>
          <Text style={styles.text}>{toast.message}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  toast: {
    backgroundColor: 'rgba(0,0,0,0.85)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    marginVertical: 4,
  },
  text: { color: '#fff', textAlign: 'center' },
});
