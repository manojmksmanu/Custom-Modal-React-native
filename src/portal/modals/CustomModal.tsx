import React, { JSX, useEffect } from 'react';
import {
  StyleSheet,
  Dimensions,
  View,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets'; // Use scheduleOnRN instead of deprecated runOnJS
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { height: screenHeight } = Dimensions.get('window');

type Props = {
  factory: (closeModal?: () => void) => JSX.Element;
  onClose: () => void;
  options?: {
    dismissOnBackdrop?: boolean;
    zIndex?: number;
    backgroundColor?: string;
    maxHeight?: number;
    borderRadius?: number;
    paddingHorizontal?: number;
    paddingTop?: number;
    minHeight?: number;
    shadowColor?: string;
    shadowOpacity?: number;
    elevation?: number;
    handleColor?: string;
    overlayColor?: string;
  };
};

export default function CustomModal({ factory, onClose, options }: Props) {
  const translateY = useSharedValue(screenHeight); // start off-screen
  const insets = useSafeAreaInsets();

  // Open modal animation (simple timing)
  useEffect(() => {
    translateY.value = withTiming(0, { duration: 250 });
  }, []);

  // Close modal function
  const close = (animated = true) => {
    if (animated) {
      translateY.value = withTiming(screenHeight, { duration: 200 }, () => {
        scheduleOnRN(onClose);
      });
    } else {
      onClose();
    }
  };

  // Pan gesture for swipe down
  const pan = Gesture.Pan()
    .onUpdate(e => {
      translateY.value = Math.max(0, e.translationY);
    })
    .onEnd(e => {
      if (e.translationY > 120 || e.velocityY > 900) {
        scheduleOnRN(close);
      } else {
        translateY.value = withTiming(0, { duration: 150 });
      }
    });

  // Animated style
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      {/* Backdrop */}
      <TouchableWithoutFeedback
        onPress={() => options?.dismissOnBackdrop !== false && close()}
      >
        <View
          style={[
            styles.overlay,
            { backgroundColor: options?.overlayColor ?? 'rgba(0,0,0,0.45)' },
          ]}
        />
      </TouchableWithoutFeedback>

      {/* Modal sheet with gesture */}
      <Animated.View
        style={[
          styles.sheet,
          animatedStyle,
          {
            paddingBottom: Math.max(insets.bottom, 16),
            zIndex: options?.zIndex ?? 1000,
            backgroundColor: options?.backgroundColor ?? '#fff',
            maxHeight: options?.maxHeight ?? screenHeight * 0.9, // Default to 90% of screen height
          },
        ]}
      >
        {/* Handle with gesture - only this area can be dragged */}
        <GestureDetector gesture={pan}>
          <View style={styles.handleArea}>
            <View style={styles.handle} />
          </View>
        </GestureDetector>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          {factory(() => close())}
        </KeyboardAvoidingView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0)',
  },
  sheet: {
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 16,
    paddingTop: 10,
    minHeight: 220,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    position: 'absolute',
    bottom: 0,
  },
  handle: {
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#e0e0e0',
    alignSelf: 'center',
  },
  handleArea: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 10,
  },
});
