import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
}

interface TaskCardProps {
  item: Task;
  onPress: () => void;
  priorityColor: (p: string) => string;
}

export default function TaskCard({ item, onPress, priorityColor }: TaskCardProps) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.taskCard}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={styles.taskTitle}>{item.title}</Text>
        <Text style={styles.dueText}>Due {item.dueDate}</Text>
      </View>
      <Text>{item.description}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
        <View style={[styles.priorityCircle, { backgroundColor: priorityColor(item.priority) }]} />
        <Text style={styles.priorityText}>{item.priority} Priority</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  taskCard: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  taskTitle: { fontWeight: 'bold', fontSize: 18 },
  dueText: { fontSize: 12, color: 'gray' },
  priorityCircle: { width: 12, height: 12, borderRadius: 6, marginRight: 6 },
  priorityText: { color: 'gray', fontSize: 12 },
});