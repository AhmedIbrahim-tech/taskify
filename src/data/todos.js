import { v4 as uuidv4 } from 'uuid';

export const intitodos = [
  {
    id: uuidv4(),
    title: "قراءة ٣ كتب",
    details: "قراءة كتب في مجال البرمجة وتطوير الويب والتطوير الذاتي",
    date: "١٥ يناير ٢٠٢٤",
    createdAt: new Date("2024-01-01T08:00:00.000Z").toISOString(),
    updatedAt: new Date("2024-01-01T08:00:00.000Z").toISOString(),
    completed: false
  },
  {
    id: uuidv4(),
    title: "فهم تفاصيل الـ async و الـ await",
    details: "دراسة وتطبيق المفاهيم المتقدمة في البرمجة غير المتزامنة في جافا سكريبت",
    date: "٢٠ يناير ٢٠٢٤",
    createdAt: new Date("2024-01-02T10:30:00.000Z").toISOString(),
    updatedAt: new Date("2024-01-02T10:30:00.000Z").toISOString(),
    completed: false
  },
  {
    id: uuidv4(),
    title: "إنجاز مشروع قائمة المهام",
    details: "تطوير وتنفيذ تطبيق قائمة المهام باستخدام React.js مع واجهة مستخدم جذابة",
    date: "٢٥ يناير ٢٠٢٤",
    createdAt: new Date("2024-01-03T09:15:00.000Z").toISOString(),
    updatedAt: new Date("2024-01-05T14:20:00.000Z").toISOString(),
    completed: true
  }
];

export const createTodo = (todoData) => {
  return {
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    completed: false,
    ...todoData
  };
};

export const updateTodo = (todo) => {
  const now = new Date().toISOString();
  return {
    ...todo,
    updatedAt: now
  };
};

