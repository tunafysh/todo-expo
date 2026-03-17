import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ScrollView, Platform } from 'react-native';
import {
  Appbar,
  List,
  Text,
  Card,
  Chip,
} from 'react-native-paper';
import { getStoreBackend, StoreBackend } from '@/hooks/storeConfig';

export default function SettingsScreen() {
  const [currentBackend, setCurrentBackend] = useState<StoreBackend>('redux');

  useEffect(() => {
    const backend = getStoreBackend();
    setCurrentBackend(backend);
  }, []);

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Settings" />
      </Appbar.Header>

      <ScrollView style={styles.content}>
        <Card style={styles.card}>
          <Card.Title title="State Management Backend" />
          <Card.Content>
            <Text variant="bodyMedium" style={styles.description}>
              The backend is configured via environment variable (EXPO_PUBLIC_STORE_BACKEND).
            </Text>
            <View style={styles.chipContainer}>
              <Text variant="bodyMedium">Current Backend: </Text>
              <Chip 
                mode="flat"
                icon={currentBackend === 'redux' ? 'atom' : 'feather'}
                style={styles.chip}>
                {currentBackend.toUpperCase()}
              </Chip>
            </View>
            <Text variant="bodySmall" style={styles.platformText}>
              Platform: {Platform.OS.toUpperCase()}
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Title title="How to Switch Backends" />
          <Card.Content>
            <List.Item
              title="1. Stop the dev server"
              left={(props) => <List.Icon {...props} icon="stop" />}
            />
            <List.Item
              title="2. Edit .env file"
              description="Set EXPO_PUBLIC_STORE_BACKEND to 'redux' or 'zustand'"
              left={(props) => <List.Icon {...props} icon="file-edit" />}
            />
            <List.Item
              title="3. Clear cache and restart"
              description="pnpm start --clear"
              left={(props) => <List.Icon {...props} icon="restart" />}
            />
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Title title="About" />
          <Card.Content>
            <Text variant="bodyMedium">
              This app demonstrates switching between Redux and Zustand state management libraries.
              Both backends support persistence using AsyncStorage.
            </Text>
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  card: {
    margin: 16,
    marginBottom: 8,
  },
  description: {
    marginBottom: 12,
    opacity: 0.7,
  },
  chipContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  chip: {
    marginLeft: 8,
  },
  platformText: {
    marginTop: 4,
    opacity: 0.6,
  },
});

