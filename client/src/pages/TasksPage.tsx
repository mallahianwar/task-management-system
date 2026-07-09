import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import TaskFilters from '../features/tasks/components/TaskFilters';
import TaskList from '../features/tasks/components/TaskList';
import { mockTasks } from '../features/tasks/data/mockTasks';
import type {
    TaskPriorityFilter,
    TaskStatusFilter,
} from '../features/tasks/types/task';

function TasksPage() {
    const [statusFilter, setStatusFilter] =
        useState<TaskStatusFilter>('all');

    const [priorityFilter, setPriorityFilter] =
        useState<TaskPriorityFilter>('all');

    const filteredTasks = mockTasks.filter((task) => {
        const matchesStatus =
            statusFilter === 'all' || task.status === statusFilter;

        const matchesPriority =
            priorityFilter === 'all' || task.priority === priorityFilter;

        return matchesStatus && matchesPriority;
    });

    return (
        <>
            <PageHeader
                title="Tasks"
                description="Track and manage your task workflow."
            />

            <section className="p-8">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-900">
                            All Tasks
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Showing {filteredTasks.length} of {mockTasks.length} tasks.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                    >
                        Add Task
                    </button>
                </div>

                <TaskFilters
                    statusFilter={statusFilter}
                    priorityFilter={priorityFilter}
                    onStatusChange={setStatusFilter}
                    onPriorityChange={setPriorityFilter}
                />

                <TaskList tasks={filteredTasks} />
            </section>
        </>
    );
}

export default TasksPage;