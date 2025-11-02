import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import React, { useState } from 'react';
import { Alert, Button, FlatList, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View, } from 'react-native';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string; // format: "2025-09-15"
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [dueDate, setDueDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

// crud functions
  const openAddModal = () => {
    setIsEdit(false);
    setCurrentTask(null);
    setTitle('');
    setDescription('');
    setPriority('Medium');
    setDueDate(new Date());
    setModalVisible(true);
  };

  const openEditModal = (task: Task) => {
    setIsEdit(true);
    setCurrentTask(task);
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setDueDate(new Date(task.dueDate));
    setModalVisible(true);
  };

  const saveTask = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Task name is required');
      return;
    }

    const formattedDate = dueDate.toISOString().split('T')[0];

    if (isEdit && currentTask) {
      // UPDATE
      setTasks(prev =>
        prev.map(t =>
          t.id === currentTask.id
            ? { ...t, title, description, priority, dueDate: formattedDate }
            : t
        )
      );
    } else {
      // CREATE
      const newTask: Task = {
        id: Date.now().toString(),
        title,
        description,
        priority,
        dueDate: formattedDate,
      };
      setTasks(prev => [...prev, newTask]);
    }

    setModalVisible(false);
  };

  const deleteTask = () => {
    if (currentTask) {
      setTasks(prev => prev.filter(t => t.id !== currentTask.id));
      setModalVisible(false);
    }
  };

  const getPriorityColor = (p: string) => {
    switch (p) {
      case 'High': return '#ff3b30';
      case 'Medium': return '#ff9500';
      case 'Low': return '#34c759';
      default: return '#8e8e93';
    }
  };

  // untuk render tasks
  const renderTask = ({ item }: { item: Task }) => (
    <TouchableOpacity
      style={styles.taskCard}
      onPress={() => openEditModal(item)}
    >
      <View style={styles.taskHeader}>
        <Text style={styles.taskTitle}>{item.title}</Text>
        <Text style={styles.dueText}>Due {item.dueDate}</Text>
      </View>
      <Text style={styles.taskDesc}>{item.description}</Text>
      <View style={styles.priorityRow}>
        <View
          style={[styles.priorityDot, { backgroundColor: getPriorityColor(item.priority) }]}
        />
        <Text style={styles.priorityLabel}>{item.priority} Priority</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={{ marginTop: 20, fontSize: 25}}>Hi User!</Text>
      <Text style={styles.subHeader}>You have something to-do today.</Text>
      <Text style={styles.month}>September 2025</Text>

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={renderTask}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No tasks yet. Add one!</Text>
        }
      />

      <TouchableOpacity style={styles.addButton} onPress={openAddModal}>
        <Text style={styles.addButtonText}>+ Add Task</Text>
      </TouchableOpacity>

      {/* === MODAL CRUD === */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TextInput
              placeholder="Task Name"
              value={title}
              onChangeText={setTitle}
              style={styles.input}
            />
            <TextInput
              placeholder="Task Description"
              value={description}
              onChangeText={setDescription}
              style={styles.input}
              multiline
            />
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={priority}
                onValueChange={(v) => setPriority(v as 'Low' | 'Medium' | 'High')}
                style={styles.picker}
              >
                <Picker.Item label="Low" value="Low" />
                <Picker.Item label="Medium" value="Medium" />
                <Picker.Item label="High" value="High" />
              </Picker>
            </View>

            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={styles.dateButtonText}>
                Due Date: {dueDate.toISOString().split('T')[0]}
              </Text>
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={dueDate}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowDatePicker(false);
                  if (selectedDate) setDueDate(selectedDate);
                }}
              />
            )}

            {isEdit && (
              <TouchableOpacity style={styles.deleteButton} onPress={deleteTask}>
                <Text style={styles.deleteButtonText}>Delete Task</Text>
              </TouchableOpacity>
            )}

            <View style={styles.modalActions}>
              <Button title="Cancel" onPress={() => setModalVisible(false)} />
              <Button title="Done" onPress={saveTask} color="#4a6fe3" />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: 'white' },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  subHeader: { fontSize: 16, color: '#666', marginBottom: 24 },
  month: { fontSize: 16, fontWeight: 'bold', marginBottom: 16 },
  listContent: { paddingBottom: 100 },
  emptyText: { textAlign: 'center', color: '#999', fontStyle: 'italic', marginTop: 50 },

  taskCard: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  taskHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  taskTitle: { fontSize: 18, fontWeight: 'bold', flex: 1 },
  dueText: { fontSize: 12, color: '#888' },
  taskDesc: { color: '#444', marginBottom: 8 },
  priorityRow: { flexDirection: 'row', alignItems: 'center' },
  priorityDot: { width: 10, height: 10, borderRadius: 5, marginRight: 6 },
  priorityLabel: { fontSize: 12, color: '#666' },

  addButton: {
    position: 'absolute',
    bottom: 30,
    left: 24,
    right: 24,
    backgroundColor: '#4a6fe3',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
  },
  addButtonText: { color: 'white', fontSize: 16, fontWeight: '600' },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    width: '90%',
    borderRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  pickerContainer: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, marginBottom: 12 },
  picker: { height: 50 },
  dateButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    alignItems: 'center',
  },
  dateButtonText: { color: '#333', fontSize: 16 },
  deleteButton: {
    backgroundColor: '#ff3b30',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 12,
  },
  deleteButtonText: { color: 'white', fontWeight: '600' },
  modalActions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
});