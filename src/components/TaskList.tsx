import { type Task } from '../types';
import TaskItem from './TaskItem';
import { List, Typography } from '@mui/material';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: number) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onToggleTask}) => {
    if (tasks.length === 0) {
        return (
            <Typography color="textSecondary">
                Nenhuma tarefa adicionada.
            </Typography>
        );
    }

    return (
        <List>
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    estadoTarefa={onToggleTask}
                />
            ))}
        </List>
    );
}

export default TaskList;
