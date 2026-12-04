export default function Checkpoint1Content() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cdm-dark to-slate-900 px-6 py-12 flex flex-col justify-center relative overflow-hidden">
      <div className="absolute top-20 right-10 w-80 h-80 bg-cdm-purple opacity-10 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto relative z-10 space-y-10">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-cdm-light">
            What You'll <span className="text-transparent bg-clip-text bg-gradient-to-r from-cdm-orange to-cdm-teal">See</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Key point 1 */}
          <div className="bg-slate-800/50 backdrop-blur border border-cdm-orange/30 rounded-xl p-8 hover:border-cdm-orange/60 transition">
            <div className="text-3xl mb-4">📋</div>
            <h3 className="text-xl font-bold text-cdm-light mb-3">Workflow Overview</h3>
            <p className="text-cdm-light/70">How multiple agencies coordinate approvals through one digital interface</p>
          </div>

          {/* Key point 2 */}
          <div className="bg-slate-800/50 backdrop-blur border border-cdm-teal/30 rounded-xl p-8 hover:border-cdm-teal/60 transition">
            <div className="text-3xl mb-4">⏱️</div>
            <h3 className="text-xl font-bold text-cdm-light mb-3">Time Reduction</h3>
            <p className="text-cdm-light/70">From months of back-and-forth to weeks of coordinated review</p>
          </div>

          {/* Key point 3 */}
          <div className="bg-slate-800/50 backdrop-blur border border-cdm-green/30 rounded-xl p-8 hover:border-cdm-green/60 transition">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-cdm-light mb-3">Data Integration</h3>
            <p className="text-cdm-light/70">How building data feeds into one comprehensive risk assessment</p>
          </div>

          {/* Key point 4 */}
          <div className="bg-slate-800/50 backdrop-blur border border-cdm-purple/30 rounded-xl p-8 hover:border-cdm-purple/60 transition">
            <div className="text-3xl mb-4">✅</div>
            <h3 className="text-xl font-bold text-cdm-light mb-3">Standards Compliance</h3>
            <p className="text-cdm-light/70">Maintaining rigour while speeding up the approval process</p>
          </div>
        </div>
      </div>
    </div>
  )
}
