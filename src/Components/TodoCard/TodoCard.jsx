import './TodoCard.css';
import * as React from 'react';
import {
  Card,
  CardContent,
  Grid,
  Box,
  Typography,
  IconButton,
} from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import { formatDate } from '../../helpers/dateHelper';

export default function TodoCard(props) {

  return (
    <Card className={`todo-item ${props.data.completed ? 'completed' : ''}`}>
      <CardContent>
        <Grid container spacing={2} className="todo-grid">

          {/* Task content */}
          <Grid size={8} className="todo-content">
            <Box className={`status-indicator ${props.data.completed ? 'completed' : 'incomplete'}`} />

            <Box className="todo-text">
              <Typography className="todo-title-item" variant="h5">
                {props.data.title}
              </Typography>
              <Typography className="todo-body" variant="h6">
                {props.data.details}
              </Typography>
              <Typography className="todo-date" variant="body2">
                {formatDate(props.data.createdAt)}
              </Typography>
            </Box>
          </Grid>

          {/* Action buttons */}
          <Grid size={4}>
            <Box className="action-buttons-container">
              <IconButton aria-label="check" className="action-button check-button" onClick={() => props.toggleTodo(props.data.id)}>
                <CheckCircleOutlineOutlinedIcon />
              </IconButton>
              <IconButton aria-label="edit" className="action-button edit-button" onClick={() => props.onEdit(props.data.id, props.data)}>
                <EditOutlinedIcon />
              </IconButton>
              <IconButton aria-label="delete" className="action-button delete-button" onClick={() => props.onDelete(props.data.id)}>
                <DeleteOutlinedIcon />
              </IconButton>
            </Box>
          </Grid>

        </Grid>
      </CardContent>
    </Card>
  );
}
