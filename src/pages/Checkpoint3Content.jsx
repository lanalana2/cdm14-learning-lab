export default function Checkpoint3Content() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cdm-dark to-slate-900 px-6 py-12 flex flex-col justify-center relative overflow-hidden">
      <div className="absolute top-20 right-10 w-80 h-80 bg-cdm-orange opacity-10 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto relative z-10 space-y-10">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-cdm-light">
            Protection <span className="text-transparent bg-clip-text bg-gradient-to-r from-cdm-orange to-cdm-purple">Strategies</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 backdrop-blur border border-cdm-orange/30 rounded-xl p-8 hover:border-cdm-orange/60 transition">
            <div className="text-3xl mb-4">🛡️</div>
            <h3 className="text-xl font-bold text-cdm-light mb-3">Cybersecurity Essentials</h3>
            <p className="text-cdm-light/70">Core safeguards needed to protect digital planning systems</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur border border-cdm-purple/30 rounded-xl p-8 hover:border-cdm-purple/60 transition">
            <div className="text-3xl mb-4">🔑</div>
            <h3 className="text-xl font-bold text-cdm-light mb-3">Trust & Verification</h3>
            <p className="text-cdm-light/70">Building confidence in digital systems and information</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur border border-cdm-orange/30 rounded-xl p-8 hover:border-cdm-orange/60 transition">
            <div className="text-3xl mb-4">📋</div>
            <h3 className="text-xl font-bold text-cdm-light mb-3">Regional Framework</h3>
            <p className="text-cdm-light/70">CARICOM approaches to digital resilience and security</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur border border-cdm-purple/30 rounded-xl p-8 hover:border-cdm-purple/60 transition">
            <div className="text-3xl mb-4">🤝</div>
            <h3 className="text-xl font-bold text-cdm-light mb-3">Support & Resources</h3>
            <p className="text-cdm-light/70">Available regional support for strengthening digital systems</p>
          </div>
        </div>
      </div>
    </div>
  )
}
