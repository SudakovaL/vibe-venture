// Запись заявки в базе данных: поля формы + служебные id и createdAt
export type Application = {
  id: number;
  founderName: string;
  contact: string;
  projectName: string;
  stage: string;
  description: string;
  demoUrl: string | null;
  createdAt: string;
};
