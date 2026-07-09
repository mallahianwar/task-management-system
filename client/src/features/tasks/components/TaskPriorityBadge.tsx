import type { TaskPriority } from '../types/task';

type TaskPriorityBadgeProps = {
    priority: TaskPriority;
};

const priorityLabels: Record<TaskPriority, string> = {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
};

const priorityStyles: Record<TaskPriority, string> = {
    low: 'bg-slate-100 text-slate-700',
    medium: 'bg-orange-100 text-orange-700',
    high: 'bg-red-100 text-red-700',
};

function TaskPriorityBadge({ priority }: TaskPriorityBadgeProps) {
    return (
        <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${priorityStyles[priority]}`}
        >
            {priorityLabels[priority]}
        </span>
    );
}

export default TaskPriorityBadge;