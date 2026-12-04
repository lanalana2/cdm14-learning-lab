export default function Checkpoint2Content() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cdm-dark to-slate-900 px-6 py-12 flex flex-col justify-center relative overflow-hidden">
      <div className="absolute top-20 left-10 w-80 h-80 bg-cdm-green opacity-10 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto relative z-10 space-y-10">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-cdm-light">
            What You'll <span className="text-transparent bg-clip-text bg-gradient-to-r from-cdm-teal to-cdm-green">Learn</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 backdrop-blur border border-cdm-teal/30 rounded-xl p-8 hover:border-cdm-teal/60 transition">
            <div className="text-3xl mb-4">🗺️</div>
            <h3 className="text-xl font-bold text-cdm-light mb-3">Risk Assessment</h3>
            <p className="text-cdm-light/70">How geospatial climate risk data identifies vulnerable infrastructure and development sites</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur border border-cdm-green/30 rounded-xl p-8 hover:border-cdm-green/60 transition">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-cdm-light mb-3">Planning Integration</h3>
            <p className="text-cdm-light/70">Connecting climate information to development decision-making and investment priorities</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur border border-cdm-teal/30 rounded-xl p-8 hover:border-cdm-teal/60 transition">
            <div className="text-3xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-cdm-light mb-3">STAR Platform</h3>
            <p className="text-cdm-light/70">The Strategic Tool for Assessing Risks in action across the Caribbean</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur border border-cdm-green/30 rounded-xl p-8 hover:border-cdm-green/60 transition">
            <div className="text-3xl mb-4">💡</div>
            <h3 className="text-xl font-bold text-cdm-light mb-3">Resilience Strategy</h3>
            <p className="text-cdm-light/70">Using risk data to guide resilience investments and reduce vulnerability</p>
          </div>
        </div>
      </div>
    </div>
  )
}
