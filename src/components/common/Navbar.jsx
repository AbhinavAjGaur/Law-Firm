import { Link } from "react-router-dom"
import { useState } from "react"
import Button from "./Button"

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-gray-900">
          LawFirm
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-gray-700 hover:text-black">Home</Link>
          <Link to="/about" className="text-gray-700 hover:text-black">About</Link>
          <Link to="/practice-areas" className="text-gray-700 hover:text-black">Practice Areas</Link>
          <Link to="/lawyers" className="text-gray-700 hover:text-black">Lawyers</Link>
          <Link to="/contact" className="text-gray-700 hover:text-black">Contact</Link>
          <Button to="/contact">Consult Now</Button>
        </div>

        {/* Mobile Menu Button */}
          <button
          aria-label="Toggle menu"
          className="md:hidden text-gray-700"
          onClick={()=> setOpen(!open)}>
            ☰
          </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="flex flex-col px-4 py-4 space-y-4">
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setOpen(false)}>About</Link>
            <Link to="/practice-areas" onClick={() => setOpen(false)}>Practice Areas</Link>
            <Link to="/lawyers" onClick={() => setOpen(false)}>Lawyers</Link>
            <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
            <Button to="/contact" onClick={() => setOpen(false)}>Consult Now</Button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
