export type TaskStatus = 'todo' | 'inProgress' | 'review' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high';

export type TaskStatusFilter = 'all' | TaskStatus;

export type TaskPriorityFilter = 'all' | TaskPriority;

export type Task = {
    id: number;
    title: string;
    description: string;
    projectName: string;
    assignedTo: string;
    status: TaskStatus;
    priority: TaskPriority;
    dueDate: string;
};