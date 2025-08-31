import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-3 shadow">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <div className="w-6 h-6 rounded-full bg-blue-500"></div>
        <span className="font-semibold text-lg">namless</span>
      </div>

      {/* Center Links */}
      <div className="hidden md:flex space-x-6 text-sm font-medium">
        <Link to="/" className="hover:text-blue-600">Start a search</Link>
        <Link to="/jobs" className="hover:text-blue-600">Jobs list</Link>
        <Link to="/salary" className="hover:text-blue-600">Salary estimate</Link>
        <Link to="/pricing" className="hover:text-blue-600">Pricing</Link>
      </div>

      {/* Buttons */}
      <div className="flex space-x-3">
        <button className="px-4 py-1 border rounded-md text-sm">Log in</button>
        <button className="px-4 py-1 bg-blue-600 text-white rounded-md text-sm">Sign up</button>
      </div>
    </nav>
  );
}
