import type { Task } from '../types/task';
import TaskPriorityBadge from './TaskPriorityBadge';
import TaskStatusBadge from './TaskStatusBadge';

type TaskCardProps = {
    task: Task;
};

function TaskCard({ task }: TaskCardProps) {
    return (
        <article className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h3 className="text-base font-semibold text-slate-900">
                        {task.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        {task.description}
                    </p>
                </div>

                <TaskStatusBadge status={task.status} />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
                <TaskPriorityBadge priority={task.priority} />
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {task.projectName}
                </span>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm text-slate-500">
                <span>Assigned to: {task.assignedTo}</span>
                <span>Due: {task.dueDate}</span>
            </div>
        </article>
    );
}

export default TaskCard;