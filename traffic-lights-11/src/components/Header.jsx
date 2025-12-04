import { Link } from 'react-router-dom';

export default function ErrorPage() {
    return (
        <div className="navbar bg-neutral text-neutral-content shadow-lg rounded-box mb-8">
            <div className="flex-1">
                <Link to="/" className="btn btn-ghost normal-case text-xl">
                    Traffic Lights App
                </Link>
            </div>
            <div className="flex-none">
                <ul className="menu menu-horizontal px-1 gap-2">
                    <li>
                        <Link to="/" className="btn btn-sm btn-ghost">Home</Link>
                    </li>
                    <li>
                        <Link to="/horizontal" className="btn btn-sm btn-primary">Horizontal</Link>
                    </li>
                    <li>
                        <Link to="/vertical" className="btn btn-sm btn-secondary">Vertical</Link>
                    </li>
                </ul>
            </div>
        </div>
    );
}