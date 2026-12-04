export default function Challenge() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cdm-dark to-slate-900 px-6 py-12 flex flex-col justify-center relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cdm-orange rounded-full mix-blend-screen filter blur-3xl animate-blob"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-cdm-teal rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2s"></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <div className="mb-12">
          <div className="flex items-center space-x-4 mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-cdm-orange to-cdm-purple rounded-full"></div>
            <span className="text-cdm-orange text-sm font-bold tracking-widest uppercase">The Challenge</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-cdm-light mb-6 leading-tight">
            Building Faster Without Compromising <span className="text-transparent bg-clip-text bg-gradient-to-r from-cdm-green to-cdm-teal">Safety</span>
          </h1>
        </div>

        {/* Challenge statement */}
        <div className="space-y-8">
          {/* Main challenge box */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cdm-orange/20 to-cdm-purple/20 rounded-2xl blur-xl"></div>
            <div className="relative bg-slate-800/60 backdrop-blur-xl border border-cdm-orange/40 rounded-2xl p-10 space-y-6">
              <p className="text-2xl font-semibold text-cdm-light leading-relaxed">
                Building approval processes across the Caribbean often face a critical trade-off: <span className="text-cdm-orange">speed versus safety</span>.
              </p>
              <p className="text-lg text-cdm-light/80 leading-relaxed">
                Manual reviews are thorough but slow. Digital systems accelerate timelines, but can they maintain the rigour needed to protect communities from risk?
              </p>
            </div>
          </div>

          {/* Three challenges grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {/* Challenge 1 */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cdm-purple/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 rounded-xl blur-lg"></div>
              <div className="relative bg-slate-800/50 backdrop-blur border border-cdm-purple/30 group-hover:border-cdm-purple/60 rounded-xl p-8 transition duration-300">
                <div className="text-4xl mb-4 text-cdm-purple">⚡</div>
                <h3 className="text-xl font-bold text-cdm-light mb-3">Speed vs Rigour</h3>
                <p className="text-cdm-light/70">How can we maintain detailed risk assessment while shortening approval timelines?</p>
              </div>
            </div>

            {/* Challenge 2 */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cdm-teal/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 rounded-xl blur-lg"></div>
              <div className="relative bg-slate-800/50 backdrop-blur border border-cdm-teal/30 group-hover:border-cdm-teal/60 rounded-xl p-8 transition duration-300">
                <div className="text-4xl mb-4 text-cdm-teal">🗺️</div>
                <h3 className="text-xl font-bold text-cdm-light mb-3">Risk Integration</h3>
                <p className="text-cdm-light/70">How do we embed hazard and vulnerability data into the approval workflow?</p>
              </div>
            </div>

            {/* Challenge 3 */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cdm-orange/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 rounded-xl blur-lg"></div>
              <div className="relative bg-slate-800/50 backdrop-blur border border-cdm-orange/30 group-hover:border-cdm-orange/60 rounded-xl p-8 transition duration-300">
                <div className="text-4xl mb-4 text-cdm-orange">🔒</div>
                <h3 className="text-xl font-bold text-cdm-light mb-3">Security & Trust</h3>
                <p className="text-cdm-light/70">How do we protect digital systems from threats while maintaining public confidence?</p>
              </div>
            </div>
          </div>

          {/* Key question */}
          <div className="mt-12 border-t border-cdm-purple/20 pt-8">
            <p className="text-lg text-cdm-light/80 italic text-center">
              In this learning lab, we explore three real approaches to solving this challenge through live demonstrations and expert insights.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
