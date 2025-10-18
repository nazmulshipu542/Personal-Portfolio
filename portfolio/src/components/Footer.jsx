import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="py-6 bg-white border-t">
      <div className="max-w-4xl mx-auto px-6 flex items-center justify-between">
        <p className="text-sm text-slate-500">© 2025 Nazmul Islam Shipu</p>
        <div className="flex gap-4">
          <a href="https://github.com/nazmulshipu542" target="_blank" rel="noreferrer">
            <FaGithub className="text-slate-500 hover:text-indigo-600" />
          </a>
          <a href="https://linkedin.com/in/nazmul-shipu-87373820b" target="_blank" rel="noreferrer">
            <FaLinkedin className="text-slate-500 hover:text-indigo-600" />
          </a>
        </div>
      </div>
    </footer>
  )
}