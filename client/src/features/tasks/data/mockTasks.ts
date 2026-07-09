import type { Task } from '../types/task';

export const mockTasks: Task[] = [
    {
        id: 1,
        title: 'Design dashboard layout',
        description: 'Create the main dashboard structure with statistics cards.',
        projectName: 'Task Management System',
        assignedTo: 'Anwar',
        status: 'done',
        priority: 'high',
        dueDate: '2026-07-15',
    },
    {
        id: 2,
        title: 'Build tasks page',
        description: 'Create task list components and display task data.',
        projectName: 'Task Management System',
        assignedTo: 'Anwar',
        status: 'inProgress',
        priority: 'high',
        dueDate: '2026-07-20',
    },
    {
        id: 3,
        title: 'Prepare projects module',
        description: 'Plan the project list page and project cards.',
        projectName: 'Task Management System',
        assignedTo: 'Anwar',
        status: 'todo',
        priority: 'medium',
        dueDate: '2026-07-25',
    },
    {
        id: 4,
        title: 'Review UI spacing',
        description: 'Improve visual spacing and card consistency.',
        projectName: 'Task Management System',
        assignedTo: 'Anwar',
        status: 'review',
        priority: 'low',
        dueDate: '2026-07-22',
    },
];