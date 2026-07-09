import type {
    TaskPriorityFilter,
    TaskStatusFilter,
} from '../types/task';

type TaskFiltersProps = {
    statusFilter: TaskStatusFilter;
    priorityFilter: TaskPriorityFilter;
    onStatusChange: (value: TaskStatusFilter) => void;
    onPriorityChange: (value: TaskPriorityFilter) => void;
};

function TaskFilters({
    statusFilter,
    priorityFilter,
    onStatusChange,
    onPriorityChange,
}: TaskFiltersProps) {
    return (
        <div className="mb-6 rounded-xl bg-white p-4 shadow-sm">
            <div className="grid gap-4 md:grid-cols-2">
                <div>
                    <label
                        htmlFor="statusFilter"
                        className="mb-2 block text-sm font-medium text-slate-700"
                    >
                        Status
                    </label>

                    <select
                        id="statusFilter"
                        value={statusFilter}
                        onChange={(event) =>
                            onStatusChange(event.target.value as TaskStatusFilter)
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-slate-500"
                    >
                        <option value="all">All statuses</option>
                        <option value="todo">To Do</option>
                        <option value="inProgress">In Progress</option>
                        <option value="review">In Review</option>
                        <option value="done">Done</option>
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="priorityFilter"
                        className="mb-2 block text-sm font-medium text-slate-700"
                    >
                        Priority
                    </label>

                    <select
                        id="priorityFilter"
                        value={priorityFilter}
                        onChange={(event) =>
                            onPriorityChange(event.target.value as TaskPriorityFilter)
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-slate-500"
                    >
                        <option value="all">All priorities</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
            </div>
        </div>
    );
}

export default TaskFilters;