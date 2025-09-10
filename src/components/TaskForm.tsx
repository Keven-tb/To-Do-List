import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';

interface TaskFormProps {
    onAddTarefa: (text: string) => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onAddTarefa }) => {
    const [text, setText] = useState('');

    const enviar = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()){
            onAddTarefa(text);
            setText('');
        }
    }

    return (
        <Box component="form" onSubmit={enviar} sx={{ display: 'flex', gap: 1, mb: 3 }}>
            <TextField
                label="Nova Tarefa"
                variant="outlined"
                fullWidth
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <Button type="submit" variant="contained" color="primary">
                Adcionar
            </Button>
        </Box>
    );
};

export default TaskForm;
