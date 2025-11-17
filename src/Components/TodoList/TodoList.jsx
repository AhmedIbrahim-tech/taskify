//#region imports
import './TodoList.css';
import * as React from 'react';
import {
  Container,
  Card,
  CardContent,
  Typography,
  Divider,
  ToggleButtonGroup,
  ToggleButton,
  Box,
  TextField,
  Button,
} from '@mui/material';
import AllInboxIcon from '@mui/icons-material/AllInbox';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import TodoCard from '../TodoCard/TodoCard';
import { useTodos } from '../../context/TodoContext';
import ConfirmDialog from '../ConfirmDialog/ConfirmDialog';
//#endregion

export default function TodoList() {
  const { filteredTodos, filter, setFilter, addTodo, toggleTodo, deleteTodo, editTodo } = useTodos();

  const [openDeleteDialog, setOpenDeleteDialog] = React.useState(false);
  const [openEditDialog, setOpenEditDialog] = React.useState(false);
  const [selectedTodoId, setSelectedTodoId] = React.useState(null);

  const [createForm, setCreateForm] = React.useState({ title: '', details: '' });
  const [editForm, setEditForm] = React.useState({ title: '', details: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (createForm.title.trim() !== '' || createForm.details.trim() !== '') {
      addTodo({
        title: createForm.title,
        details: createForm.details,
      });
      setCreateForm({
        title: '',
        details: '',
      });
    }
  };

  const handleCreateChange = (e) => {
    setCreateForm({ ...createForm, [e.target.name]: e.target.value });
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleDialog = (type, value, todoId = null, todoData = null) => {
    if (type === "edit") {
      setOpenEditDialog(value);
      if (value && todoData) {
        setEditForm({
          title: todoData.title,
          details: todoData.details,
        });
        setSelectedTodoId(todoId);
      }
    }
    if (type === "delete") {
      setOpenDeleteDialog(value);
      if (value) {
        setSelectedTodoId(todoId);
      }
    }
  };

  const confirmAction = (type) => {
    if (type === "delete" && selectedTodoId) {
      deleteTodo(selectedTodoId);
      setOpenDeleteDialog(false);
      setSelectedTodoId(null);
    }
    if (type === "edit" && selectedTodoId) {
      editTodo(selectedTodoId, editForm.title, editForm.details);
      setOpenEditDialog(false);
      setSelectedTodoId(null);
    }
  };

  return (
    <>
      <Container maxWidth="md">
        <Card className="todo-card">
          <CardContent>
            <Typography variant="h2" className="todo-title"> مهامي </Typography>

            <Divider />

            {/* Toggle buttons */}
            <ToggleButtonGroup
              value={filter}
              exclusive
              aria-label="filter todos"
              className="toggle-button-group"
              onChange={(event, newFilter) => {
                if (newFilter !== null) {
                  setFilter(newFilter);
                }
              }}
            >
              <ToggleButton value="all" className="toggle-btn">
                <AllInboxIcon className="toggle-icon" />
                <span>الكل</span>
              </ToggleButton>

              <ToggleButton value="completed" className="toggle-btn">
                <CheckCircleIcon className="toggle-icon" />
                <span>المنجز</span>
              </ToggleButton>

              <ToggleButton value="incomplete" className="toggle-btn">
                <RadioButtonUncheckedIcon className="toggle-icon" />
                <span>غير المنجز</span>
              </ToggleButton>
            </ToggleButtonGroup>

            {/* Tasks display */}
            <Box className="todo-items-container">
              {filteredTodos && filteredTodos.length > 0 ? (
                filteredTodos.map((todo) => (
                  <TodoCard
                    key={todo.id}
                    data={todo}
                    toggleTodo={toggleTodo}
                    onEdit={(todoId, todoData) => handleDialog("edit", true, todoId, todoData)}
                    onDelete={(todoId) => handleDialog("delete", true, todoId)}
                  />
                ))
              ) : (
                <Box
                  sx={{
                    textAlign: 'center',
                    py: 6,
                    px: 2,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      color: '#9ca3af',
                      fontWeight: 600,
                      mb: 1,
                    }}
                  >
                    لا توجد مهام حالياً
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#d1d5db',
                      fontWeight: 400,
                    }}
                  >
                    أضف مهمة جديدة للبدء
                  </Typography>
                </Box>
              )}
            </Box>

            {/* Add new task form */}
            <Box className="todo-items-container">
              <form className="add-todo-form" onSubmit={handleSubmit}>
                <Box className="todo-box" sx={{ display: 'flex', gap: 2 }}>
                  <TextField
                    variant="outlined"
                    label="عنوان المهمة"
                    className="todo-input"
                    sx={{ flex: 1 }}
                    name="title"
                    value={createForm.title}
                    onChange={handleCreateChange}
                  />
                  <TextField
                    variant="outlined"
                    label="التفاصيل"
                    className="todo-input"
                    sx={{ flex: 2 }}
                    name="details"
                    value={createForm.details}
                    onChange={handleCreateChange}
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    className="add-button"
                  >
                    إضافة
                  </Button>
                </Box>
              </form>
            </Box>
          </CardContent>
        </Card>
      </Container>

      {/* Delete Dialog */}
      <ConfirmDialog
        open={openDeleteDialog}
        onClose={() => handleDialog("delete", false)}
        onConfirm={() => confirmAction("delete")}
        title="تأكيد الحذف"
        message="هل أنت متأكد من حذف هذه المهمة؟"
        cancelText="إلغاء"
        confirmText="حذف"
        confirmColor="error"
        confirmVariant="contained"
      />

      {/* Edit Dialog */}
      <ConfirmDialog
        open={openEditDialog}
        onClose={() => handleDialog("edit", false)}
        onConfirm={() => confirmAction("edit")}
        title="تعديل المهمة"
        cancelText="إلغاء"
        confirmText="تأكيد"
        confirmColor="primary"
        confirmVariant="contained"
      >
        <TextField
          autoFocus
          margin="dense"
          label="عنوان المهمة"
          type="text"
          fullWidth
          name="title"
          value={editForm.title}
          onChange={handleEditChange}
        />
        <TextField
          margin="dense"
          label="تفاصيل المهمة"
          type="text"
          fullWidth
          name="details"
          value={editForm.details}
          onChange={handleEditChange}
        />
      </ConfirmDialog>
    </>
  );
}
