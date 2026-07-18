import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react'
import { FlatList, Modal, Text, TouchableOpacity, View, TextInput, StyleSheet,  } from 'react-native'

const PlannerScreen = () => {

  
  const [tasks, setTasks] = useState([]);
 
  //Progress bar
  const completedTasks = tasks.filter((task) =>task.completed).length;

  const progress = tasks.length > 0
                    ? (completedTasks / tasks.length) * 100 
                    : 0;

  
  //Task Modal
  const [modalVisible, setModalVisible] = useState(false);


  //Toggle task (Task List)
  const toggleTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updatedTasks);
  };


  const [taskTitle, setTaskTitle] = useState('');
    const [taskTime, setTaskTime] = useState('');

  //  Add Task
    const addTask = () => {
    if (!taskTitle.trim() || !taskTime.trim()) {
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      title: taskTitle,
      time: taskTime,
      completed: false,
    };

    setTasks([...tasks, newTask]);

    setTaskTitle('');
    setTaskTime('');
    setModalVisible(false);
  };



  //Delete Task
  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(
      (task) => task.id !== id
    );

    setTasks(updatedTasks);
  };

  
  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>
           📅 Study Planner
      </Text>

      <Text style={styles.subtitle}>
           Organize your study schedule
      </Text>


      {/* Progress bar */}
      <View style={styles.progressSection}>
        <Text style={styles.progressTitle}>
          Today's Progress
        </Text>

        <View style={styles.progressBar}>
          <View style={[styles.progressFill, {width: `${progress}%`}]}/>
        </View>

        <Text style={styles.progressText}>
          {completedTasks} / {tasks.length} Tasks Completed
        </Text>
      </View>


      {/* Add Task */}
      <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.addBtn}>
         
         <Ionicons name='add-circle' size={22} color='#fff'/>
         <Text style={styles.addBtnText}> Add Task </Text>

      </TouchableOpacity> 


     {/* Task List */}
     {
      tasks.length === 0 
       ? (
         <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
                No Tasks Added Yet 📚
            </Text>
        
            <Text style={styles.emptySubText}>
                Tap "Add Task" to start planning.
            </Text>
         </View>
       )
       : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle = {{paddingBottom: 100}}

          renderItem={({item}) => (
            <View style={styles.taskCard}>
             
              <TouchableOpacity onPress={() => toggleTask(item.id)} style={styles.taskLeft}>
                 
                 {/* if task completd then checkbox✅ if task not completed then empty square ⬜ */}
                 <Ionicons 
                     name = { item.completed ?'checkbox' :'square-outline'}
                     size={24}
                     color='#4F46E5'
                 />

                  {/* beside checkbox task name and time will show */}
                 <View>
                  <Text style={[
                       styles.taskTitle , 
                       item.completed && { textDecorationLine: 'line-through' , color:'#9CA3AF'}
                        ]}>
                    {item.title}
                  </Text>

                  <Text style={styles.taskTime}>
                    {item.time}
                  </Text>
                 </View>

              </TouchableOpacity>

              {/* checkbox  task name & task time  |  delete btn  */}
              <TouchableOpacity onPress={() => deleteTask(item.id)}>
                   <Ionicons name='trash' size={22} color="red"/>
              </TouchableOpacity>

            </View>
          )}
        />
       )
     }

    

    {/* Modal */}
    <Modal
            visible={modalVisible}
            transparent
            animationType="slide"
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalContainer}>
                <Text style={styles.modalTitle}>
                  Add New Task
                </Text>
    
                <TextInput
                  placeholder="Task Name"
                  value={taskTitle}
                  onChangeText={setTaskTitle}
                  style={styles.input}
                />
    
                <TextInput
                  placeholder="Time (e.g. 09:00 AM)"
                  value={taskTime}
                  onChangeText={setTaskTime}
                  style={styles.input}
                />
    
                <View style={styles.modalButtons}>
                  <TouchableOpacity
                    style={styles.cancelBtn}
                    onPress={() =>
                      setModalVisible(false)
                    }
                  >
                    <Text style={styles.cancelText}>
                      Cancel
                    </Text>
                  </TouchableOpacity>
    
                  <TouchableOpacity
                    style={styles.saveBtn}
                    onPress={addTask}
                  >
                    <Text style={styles.saveText}>
                      Save
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>

    </View>
  );
};

export default PlannerScreen;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },

  subtitle: {
    color: '#6B7280',
    marginTop: 5,
    marginBottom: 20,
  },

  progressSection: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
  },

  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },

  progressBar: {
    height: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
  },

  progressFill: {
    height: 12,
    backgroundColor: '#4F46E5',
    borderRadius: 10,
  },

  progressText: {
    marginTop: 10,
    color: '#4F46E5',
    fontWeight: '600',
  },

  addBtn: {
    backgroundColor: '#4F46E5',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 20,
  },

  addBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
  },

  emptySubText: {
    marginTop: 8,
    color: '#6B7280',
  },

  taskCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  taskLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  taskTitle: {
    marginLeft: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },

  taskTime: {
    marginLeft: 12,
    marginTop: 3,
    color: '#6B7280',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 15,
  },

  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingVertical: 12,
    borderRadius: 12,
    marginRight: 10,
    alignItems: 'center',
  },

  saveBtn: {
    flex: 1,
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },

  cancelText: {
    color: '#374151',
    fontWeight: '600',
  },

  saveText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});