import { NavLink } from 'react-router';

const navItems = [
    { label: 'Dashboard', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: 'Tasks', path: '/tasks' },
    { label: 'Team', path: '/team' },
    { label: 'Settings', path: '/settings' },
];

function Sidebar() {
    return (
        <aside className="w-64 bg-slate-950 text-white">
            <div className="border-b border-slate-800 px-6 py-5">
                <h1 className="text-lg font-semibold">My Trello</h1>
                <p className="mt-1 text-sm text-slate-400">Task Management</p>
            </div>

            <nav className="space-y-1 px-4 py-6">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive }) =>
                            `block rounded-lg px-4 py-2 text-sm font-medium transition ${isActive
                                ? 'bg-slate-800 text-white'
                                : 'text-slate-300 hover:bg-slate-800'
                            }`
                        }
                    >
                        {item.label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}

export default Sidebar;