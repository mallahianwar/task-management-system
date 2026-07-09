import type { Task } from '../types/task';
import TaskCard from './TaskCard';

type TaskListProps = {
    tasks: Task[];
};

function TaskList({ tasks }: TaskListProps) {
    if (tasks.length === 0) {
        return (
            <div className="rounded-xl bg-white p-8 text-center text-sm text-slate-500 shadow-sm">
                No tasks found.
            </div>
        );
    }

    return (
        <div className="grid gap-5">
            {tasks.map((task) => (
                <TaskCard key={task.id} task={task} />
            ))}
        </div>
    );
}

export default TaskList;