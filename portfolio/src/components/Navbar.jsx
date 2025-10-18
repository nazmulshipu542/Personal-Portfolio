import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur shadow">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="font-bold text-xl text-indigo-600">Nazmul Islam Shipu</h1>
        <div className="flex items-center gap-4">
          <a href="#about" className="hover:text-indigo-600">About</a>
          <a href="#skills" className="hover:text-indigo-600">Skills</a>
          <a href="#projects" className="hover:text-indigo-600">Projects</a>
          <a href="#contact" className="hover:text-indigo-600">Contact</a>
          <a href="/NazmulIslamShipuCoverLetter.pdf" target="_blank" rel="noreferrer"
             className="px-3 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700">
            Cover Letter
          </a>
          <a href="/NazmulIslamShipuResume.pdf" target="_blank" rel="noreferrer"
             className="px-3 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700">
            Resume
          </a>
          <a href="https://github.com/nazmulshipu542" target="_blank" rel="noreferrer">
            <FaGithub className="text-xl hover:text-indigo-600" />
          </a>
          <a href="https://linkedin.com/in/nazmul-shipu-87373820b" target="_blank" rel="noreferrer">
            <FaLinkedin className="text-xl hover:text-indigo-600" />
          </a>
        </div>
      </div>
    </nav>
  )
}