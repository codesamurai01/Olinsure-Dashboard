import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
    const location = useLocation()

    return (
        <nav className="bg-gray-800 text-white p-4 flex gap-6">
            <Link
                to="/upload"
                className={location.pathname === '/upload' ? 'font-bold underline' : ''}
            >
                Upload Leads
            </Link>
            <Link
                to="/calls"
                className={location.pathname === '/calls' ? 'font-bold underline' : ''}
            >
                Call Logs
            </Link>
        </nav>
    )
}

export default Navbar
