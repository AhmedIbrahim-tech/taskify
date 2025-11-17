import { v4 as uuidv4 } from 'uuid';

export const initdos = [
  {
    id: uuidv4(),
    title: "قراءة ٣ كتب",
    details: "قراءة كتب في مجال البرمجة وتطوير الويب والتطوير الذاتي",
    createdAt: new Date(),
    completed: false,
  },
  {
    id: uuidv4(),
    title: "إنشاء مشروع صغير",
    details: "بناء تطبيق ويب بسيط لتطبيق ما تعلمته في البرمجة",
    createdAt: new Date(),
    completed: false,
  },
  {
    id: uuidv4(),
    title: "ممارسة الرياضة",
    details: "الالتزام بتمارين يومية لمدة ٣٠ دقيقة لتحسين الصحة",
    createdAt: new Date(),
    completed: false,
  },
];

