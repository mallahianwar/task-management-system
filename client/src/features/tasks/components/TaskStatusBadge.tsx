import type { TaskStatus } from '../types/task';

type TaskStatusBadgeProps = {
    status: TaskStatus;
};

const statusLabels: Record<TaskStatus, string> = {
    todo: 'To Do',
    inProgress: 'In Progress',
    review: 'In Review',
    done: 'Done',
};

const statusStyles: Record<TaskStatus, string> = {
    todo: 'bg-slate-100 text-slate-700',
    inProgress: 'bg-blue-100 text-blue-700',
    review: 'bg-amber-100 text-amber-700',
    done: 'bg-emerald-100 text-emerald-700',
};

function TaskStatusBadge({ status }: TaskStatusBadgeProps) {
    return (
        <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
        >
            {statusLabels[status]}
        </span>
    );
}

export default TaskStatusBadge;