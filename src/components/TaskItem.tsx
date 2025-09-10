import { type Task } from '../types';
import { ListItem, ListItemText, Checkbox} from '@mui/material';

interface TaskItemProps {
  task: Task;
  estadoTarefa: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, estadoTarefa}) => {
    return(
        <ListItem
            sx={{
            textDecoration: task.completed ? 'line-through' : 'none',
            color: task.completed ? 'text.secondary' : 'text.primary',
            bgcolor: 'Background.paper',
            borderRadius: 1,
            mb: 1
          }}>

          <Checkbox
            edge="start"
            checked={task.completed}
            tabIndex={-1}
            disableRipple
            onChange={() => estadoTarefa(task.id)}
          />
          <ListItemText primary={task.text} />
        </ListItem>
    );
}

export default TaskItem;
