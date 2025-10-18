const projects = [
  {
    title: 'Dynamic Web App',
    desc: 'Built a responsive MERN application with JWT authentication and CRUD operations.',
    stack: 'React, Node, MongoDB',
    link: '#',
  },
  {
    title: 'Video Editing Portfolio',
    desc: 'Created promotional videos for GAOTek Inc. products using Premiere Pro & After Effects.',
    stack: 'Premiere Pro, After Effects',
    link: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-6 text-center">Projects</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map(p => (
            <div key={p.title} className="border rounded p-5 hover:shadow-lg transition">
              <h4 className="text-xl font-semibold mb-2">{p.title}</h4>
              <p className="text-slate-600 mb-3">{p.desc}</p>
              <p className="text-sm text-indigo-600 font-medium mb-3">{p.stack}</p>
              <a href={p.link} className="text-indigo-600 hover:underline">View →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}