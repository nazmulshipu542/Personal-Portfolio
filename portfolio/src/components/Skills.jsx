const tech = [
  'JavaScript', 'React', 'Next.js', 'Node.js', 'Express', 'MongoDB',
  'HTML5', 'CSS3', 'Tailwind CSS', 'Git', 'GitHub', 'Python'
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-6 text-center">Skills & Tools</h3>
        <div className="flex flex-wrap gap-3 justify-center">
          {tech.map(t => (
            <span key={t} className="px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 font-medium">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}