import React, { useState } from 'react';
import { StyleSheet, View, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import {
  Appbar,
  TextInput,
  Button,
  Card,
  IconButton,
  Text,
  Chip,
  Divider,
} from 'react-native-paper';
import { useTaskStore } from '@/hooks/useTaskStore';
import { useWebDebug } from '@/hooks/useWebDebug';

export default function HomeScreen() {
  useWebDebug();
  const [newTask, setNewTask] = useState('');
  const { tasks, addTask, removeTask, clearTasks, backend } = useTaskStore();

  const handleAddTask = () => {
    if (newTask.trim()) {
      addTask(newTask.trim());
      setNewTask('');
    }
  };

  const handleRemoveTask = (task: string) => {
    removeTask(task);
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="My Tasks" />
        <Chip icon="database" compact style={styles.chip}>
          {backend.toUpperCase()}
        </Chip>
      </Appbar.Header>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
        keyboardVerticalOffset={100}>
        <View style={styles.inputContainer}>
          <TextInput
            label="New Task"
            value={newTask}
            onChangeText={setNewTask}
            mode="outlined"
            style={styles.input}
            onSubmitEditing={handleAddTask}
            right={
              <TextInput.Icon
                icon="plus-circle"
                onPress={handleAddTask}
                disabled={!newTask.trim()}
              />
            }
          />
        </View>

        <View style={styles.headerRow}>
          <Text variant="titleMedium" style={styles.tasksHeader}>
            Tasks ({tasks.length})
          </Text>
          {tasks.length > 0 && (
            <Button mode="text" onPress={clearTasks} compact>
              Clear All
            </Button>
          )}
        </View>

        <Divider />

        {tasks.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text variant="bodyLarge" style={styles.emptyText}>
              No tasks yet! Add one above.
            </Text>
          </View>
        ) : (
          <FlatList
            data={tasks}
            keyExtractor={(item, index) => `${item}-${index}`}
            renderItem={({ item }) => (
              <Card style={styles.taskCard} mode="outlined">
                <Card.Content style={styles.cardContent}>
                  <Text variant="bodyLarge" style={styles.taskText}>
                    {item}
                  </Text>
                  <IconButton
                    icon="delete"
                    size={20}
                    onPress={() => handleRemoveTask(item)}
                  />
                </Card.Content>
              </Card>
            )}
            contentContainerStyle={styles.listContent}
          />
        )}
      </KeyboardAvoidingView>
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
  chip: {
    marginRight: 8,
  },
  inputContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  input: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  tasksHeader: {
    fontWeight: 'bold',
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  taskCard: {
    marginBottom: 8,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  taskText: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    textAlign: 'center',
    opacity: 0.5,
  },
});

