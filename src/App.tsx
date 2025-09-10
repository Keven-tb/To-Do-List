import { useState } from 'react';
import { type Task } from './types';
import { Container, Typography, Box } from '@mui/material';
import TaskForm from './components/TaskForm.tsx';
import TaskList from './components/TaskList.tsx';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  //Função pra adcionar tarefa
  const addTarefa = (taskText: string) => {
    const novaTarefa: Task ={
      id: Date.now(),
      text: taskText,
      completed: false,
    }
    setTasks(prevTasks => [...prevTasks, novaTarefa]);
  };
  
  //Funcão para marcar uma tarefa concluida
  const estadoTarefa = (taskId: number) => {
    setTasks(prevTasks => 
      prevTasks.map(task => task.id === taskId ? {... task, completed: !task.completed } : task
      )
    )
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
      }}
    >
      <Container maxWidth="sm" 
        sx={{boxShadow: 3}}
      >
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant='h4' component='h1' gutterBottom color="primary">
            Lista de Tarefas
          </Typography>
          
          <TaskForm onAddTarefa={addTarefa}/>
          
          <TaskList
            tasks={tasks}
            onToggleTask={estadoTarefa}
          />
        </Box>
      </Container>
    </Box>
  );
}

export default App
