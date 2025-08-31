import React from 'react';
import {
  View,
  Button,
  StyleSheet,
  Text,
  ScrollView,
  TextInput,
} from 'react-native';
import { usePortalStore } from '../portal/store';

// Long scrollable content modal
const LongModalContent = ({ closeModal }: { closeModal?: () => void }) => (
  <View style={{ padding: 20, backgroundColor: '#f5f5f5', borderRadius: 12 }}>
    <Text
      style={{
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
      }}
    >
      Long Scrollable Modal
    </Text>
    <ScrollView
      style={{ maxHeight: 400, width: '100%' }}
      showsVerticalScrollIndicator
    >
      {Array.from({ length: 50 }, (_, i) => (
        <Text
          key={i}
          style={{
            fontSize: 16,
            marginBottom: 10,
            padding: 8,
            backgroundColor: '#e0e0e0',
            borderRadius: 4,
          }}
        >
          Item {i + 1}: This is scrollable content that should not interfere
          with modal gestures
        </Text>
      ))}
    </ScrollView>
    <Button title="Close Long Modal" onPress={closeModal} />
  </View>
);

// Form modal with input
const FormModalContent = ({ closeModal }: { closeModal?: () => void }) => (
  <View style={{ padding: 20, backgroundColor: '#fff', borderRadius: 12 }}>
    <Text
      style={{
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
      }}
    >
      Form Modal
    </Text>
    <TextInput
      placeholder="Enter your name"
      style={{
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        borderRadius: 8,
        marginBottom: 15,
      }}
    />
    <TextInput
      placeholder="Enter your email"
      style={{
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        borderRadius: 8,
        marginBottom: 15,
      }}
    />
    <View style={{ flexDirection: 'row', gap: 10 }}>
      <Button title="Submit" onPress={() => closeModal?.()} />
      <Button title="Cancel" onPress={closeModal} />
    </View>
  </View>
);

// Simple confirmation modal
const ConfirmModalContent = ({ closeModal }: { closeModal?: () => void }) => (
  <View
    style={{
      padding: 20,
      backgroundColor: '#fff3cd',
      borderRadius: 12,
      alignItems: 'center',
    }}
  >
    <Text
      style={{
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#856404',
      }}
    >
      Confirm Action
    </Text>
    <Text
      style={{
        fontSize: 16,
        marginBottom: 20,
        textAlign: 'center',
        color: '#856404',
      }}
    >
      Are you sure you want to proceed with this action?
    </Text>
    <View style={{ flexDirection: 'row', gap: 15 }}>
      <Button title="Yes" onPress={closeModal} />
      <Button title="No" onPress={closeModal} />
    </View>
  </View>
);

// Settings modal
const SettingsModalContent = ({ closeModal }: { closeModal?: () => void }) => (
  <View style={{ padding: 20, backgroundColor: '#f8f9fa', borderRadius: 12 }}>
    <Text
      style={{
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
      }}
    >
      Settings
    </Text>
    <ScrollView style={{ maxHeight: 300 }}>
      <View
        style={{
          marginBottom: 15,
          padding: 15,
          backgroundColor: '#fff',
          borderRadius: 8,
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: '600' }}>Notifications</Text>
        <Text style={{ fontSize: 14, color: '#666', marginTop: 5 }}>
          Manage your notification preferences
        </Text>
      </View>
      <View
        style={{
          marginBottom: 15,
          padding: 15,
          backgroundColor: '#fff',
          borderRadius: 8,
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: '600' }}>Privacy</Text>
        <Text style={{ fontSize: 14, color: '#666', marginTop: 5 }}>
          Control your privacy settings
        </Text>
      </View>
      <View
        style={{
          marginBottom: 15,
          padding: 15,
          backgroundColor: '#fff',
          borderRadius: 8,
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: '600' }}>Account</Text>
        <Text style={{ fontSize: 14, color: '#666', marginTop: 5 }}>
          Manage your account information
        </Text>
      </View>
      <View
        style={{
          marginBottom: 15,
          padding: 15,
          backgroundColor: '#fff',
          borderRadius: 8,
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: '600' }}>Support</Text>
        <Text style={{ fontSize: 14, color: '#666', marginTop: 5 }}>
          Get help and support
        </Text>
      </View>
    </ScrollView>
    <Button title="Done" onPress={closeModal} />
  </View>
);

// Compact modal that can open other modals
const CompactModalContent = ({ closeModal }: { closeModal?: () => void }) => {
  const { showModal } = usePortalStore(); // Add this hook inside 
  return (
    <View
      style={{
        padding: 15,
        backgroundColor: '#e3f2fd',
        borderRadius: 12,
        alignItems: 'center',
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: 'bold',
          marginBottom: 10,
          color: '#0d47a1',
        }}
      >
        Compact Modal
      </Text>
      <Text style={{ fontSize: 16, marginBottom: 15, color: '#1565c0' }}>
        Open another modal from here
      </Text>

      <View style={{ gap: 10, width: '100%' }}>
        <Button
          title="📱 Open Long Modal & Close This"
          onPress={() => {
            closeModal?.(); // Close current modal first
            showModal({
              factory: closeModal => (
                <LongModalContent closeModal={closeModal} />
              ),
              onClose: () => console.log('Long modal closed'),
              options: {
                zIndex: 1001,
                backgroundColor: '#f5f5f5',
                maxHeight: 500,
              },
            });
          }}
        />

        <Button
          title="📝 Open Form Modal & Close This"
          onPress={() => {
            closeModal?.(); // Close current modal first
            showModal({
              factory: closeModal => (
                <FormModalContent closeModal={closeModal} />
              ),
              onClose: () => console.log('Form modal closed'),
              options: {
                zIndex: 1002,
                backgroundColor: '#ffffff',
                maxHeight: 350,
              },
            });
          }}
        />

        <Button
          title="🌈 Open Dark Modal & Close This"
          onPress={() => {
            closeModal?.(); // Close current modal first
            showModal({
              factory: closeModal => (
                <View
                  style={{
                    padding: 20,
                    backgroundColor: '#2d3748',
                    borderRadius: 12,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 18,
                      color: '#fff',
                      marginBottom: 15,
                      textAlign: 'center',
                    }}
                  >
                    Dark Theme Modal
                  </Text>
                  <Text
                    style={{
                      fontSize: 14,
                      color: '#a0aec0',
                      marginBottom: 20,
                      textAlign: 'center',
                    }}
                  >
                    Opened from compact modal
                  </Text>
                  <Button title="Close" onPress={closeModal} />
                </View>
              ),
              onClose: () => console.log('Dark modal closed'),
              options: {
                zIndex: 1006,
                backgroundColor: '#1a202c',
                maxHeight: 300,
                borderRadius: 50,
                handleColor: '#000000',
              },
            });
          }}
        />
      </View>

      <Button title="Just Close This Modal" onPress={closeModal} />
    </View>
  );
};

export default function HomeScreen() {
  const { showModal } = usePortalStore();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Modal Examples</Text>

      <Button
        title="📱 Long Scrollable Modal"
        onPress={() =>
          showModal({
            factory: closeModal => <LongModalContent closeModal={closeModal} />,
            onClose: () => console.log('Long modal closed'),
            options: {
              zIndex: 1001,
              backgroundColor: '#f5f5f5',
              maxHeight: 500,
            },
          })
        }
      />

      <Button
        title="📝 Form Modal"
        onPress={() =>
          showModal({
            factory: closeModal => <FormModalContent closeModal={closeModal} />,
            onClose: () => console.log('Form modal closed'),
            options: {
              zIndex: 1002,
              backgroundColor: '#ffffff',
              maxHeight: 350,
            },
          })
        }
      />

      <Button
        title="⚠️ Confirmation Modal"
        onPress={() =>
          showModal({
            factory: closeModal => (
              <ConfirmModalContent closeModal={closeModal} />
            ),
            onClose: () => console.log('Confirm modal closed'),
            options: {
              zIndex: 1003,
              backgroundColor: '#fff3cd',
              maxHeight: 250,
            },
          })
        }
      />

      <Button
        title="⚙️ Settings Modal"
        onPress={() =>
          showModal({
            factory: closeModal => (
              <SettingsModalContent closeModal={closeModal} />
            ),
            onClose: () => console.log('Settings modal closed'),
            options: {
              zIndex: 1004,
              backgroundColor: '#f8f9fa',
              maxHeight: 450,
            },
          })
        }
      />

      <Button
        title="🎨 Fully Customized Modal"
        onPress={() =>
          showModal({
            factory: closeModal => (
              <CompactModalContent closeModal={closeModal} />
            ),
            onClose: () => console.log('Custom modal closed'),
            options: {
              zIndex: 1007,
              backgroundColor: '#1a1a1a', // Dark background
              borderRadius: 25, // More rounded corners
              paddingHorizontal: 25, // More side padding
              paddingTop: 20, // More top padding
              minHeight: 150, // Smaller min height
              maxHeight: 400, // Custom max height
              shadowColor: '#ff0000', // Red shadow
              shadowOpacity: 0.5, // Stronger shadow
              elevation: 20, // Higher elevation on Android
              handleColor: '#ff6b6b', // Red handle
              overlayColor: 'rgba(255,0,0,0.2)', // Red tinted overlay
            },
          })
        }
      />

      <Button
        title="🌟 Glassmorphism Modal"
        onPress={() =>
          showModal({
            factory: closeModal => (
              <View
                style={{
                  padding: 20,
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  borderRadius: 12,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 18, color: '#fff', marginBottom: 15 }}>
                  Glassmorphism Effect
                </Text>
                <Button title="Close" onPress={closeModal} />
              </View>
            ),
            onClose: () => console.log('Glass modal closed'),
            options: {
              zIndex: 1008,
              backgroundColor: 'rgba(255,255,255,0.15)', // Semi-transparent
              borderRadius: 30,
              paddingHorizontal: 20,
              shadowColor: '#ffffff',
              shadowOpacity: 0.3,
              handleColor: 'rgba(255,255,255,0.6)',
              overlayColor: 'rgba(0,0,0,0.7)',
            },
          })
        }
      />

      <Button
        title="🌈 Dark Theme Modal"
        onPress={() =>
          showModal({
            factory: closeModal => (
              <View
                style={{
                  padding: 20,
                  backgroundColor: '#2d3748',
                  borderRadius: 12,
                }}
              >
                <Text
                  style={{
                    fontSize: 18,
                    color: '#fff',
                    marginBottom: 15,
                    textAlign: 'center',
                  }}
                >
                  Dark Theme Modal
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    color: '#a0aec0',
                    marginBottom: 20,
                    textAlign: 'center',
                  }}
                >
                  This modal has a dark theme with custom styling
                </Text>
                <Button title="Close" onPress={closeModal} />
              </View>
            ),
            onClose: () => console.log('Dark modal closed'),
            options: {
              zIndex: 1006,
              backgroundColor: '#1a202c',
              maxHeight: 300,
            },
          })
        }
      />

      <Text style={styles.info}>
        Try opening multiple modals to test stacking and scrolling behavior
      </Text>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  section: {
    width: '100%',
    marginBottom: 25,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#495057',
    textAlign: 'center',
  },
  info: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
    fontStyle: 'italic',
  },
});
