import PageHeader from '../components/PageHeader';
import { mockTasks } from '../features/tasks/data/mockTasks';
import TaskList from '../features/tasks/components/TaskList';

function TasksPage() {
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
                            Showing {mockTasks.length} tasks in your workspace.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                    >
                        Add Task
                    </button>
                </div>

                <TaskList tasks={mockTasks} />
            </section>
        </>
    );
}

export default TasksPage;