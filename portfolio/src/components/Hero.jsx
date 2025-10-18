import shipu from '../assets/Untitled-1.jpg'

export default function Hero() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <img
          src={shipu}
          alt="Nazmul Islam Shipu"
          className="w-36 h-36 rounded-full mx-auto mb-6 shadow-lg"
        />
        <h2 className="text-4xl md:text-5xl font-extrabold mb-2">
          Hi, I’m <span className="text-indigo-600">Nazmul</span>
        </h2>
        <p className="text-lg text-slate-600 mb-6">
          Aspiring Full-Stack Developer | React • Node • JavaScript
        </p>
        <div className="flex gap-4 justify-center">
          <a href="#projects" className="px-5 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700">
            See Projects
          </a>
          <a href="#contact" className="px-5 py-2 rounded border border-indigo-600 text-indigo-600 hover:bg-indigo-50">
            Hire Me
          </a>
        </div>
      </div>
    </section>
  )
}