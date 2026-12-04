export default function Questions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cdm-dark via-slate-900 to-cdm-dark px-6 py-12 flex flex-col justify-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-cdm-teal rounded-full mix-blend-screen filter blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-cdm-purple rounded-full mix-blend-screen filter blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center space-y-12">
        <div className="space-y-4">
          <h1 className="text-6xl md:text-7xl font-bold text-cdm-light">
            Questions &<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-cdm-orange to-cdm-teal">Discussion</span>
          </h1>
          <p className="text-xl text-cdm-light/80">
            Connect with speakers and fellow participants
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-cdm-purple to-cdm-teal opacity-0 group-hover:opacity-100 blur-lg transition duration-300 rounded-xl"></div>
            <div className="relative bg-slate-800/50 backdrop-blur border border-cdm-purple/30 p-8 rounded-xl hover:border-cdm-purple/60 transition">
              <div className="text-4xl mb-4">🎤</div>
              <p className="text-cdm-light font-semibold">Share Insights</p>
              <p className="text-cdm-light/70 text-sm mt-2">Ask questions and engage with the speakers</p>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-cdm-teal to-cdm-green opacity-0 group-hover:opacity-100 blur-lg transition duration-300 rounded-xl"></div>
            <div className="relative bg-slate-800/50 backdrop-blur border border-cdm-teal/30 p-8 rounded-xl hover:border-cdm-teal/60 transition">
              <div className="text-4xl mb-4">💬</div>
              <p className="text-cdm-light font-semibold">Exchange Ideas</p>
              <p className="text-cdm-light/70 text-sm mt-2">Connect with participants from across the region</p>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-cdm-orange to-cdm-purple opacity-0 group-hover:opacity-100 blur-lg transition duration-300 rounded-xl"></div>
            <div className="relative bg-slate-800/50 backdrop-blur border border-cdm-orange/30 p-8 rounded-xl hover:border-cdm-orange/60 transition">
              <div className="text-4xl mb-4">🤝</div>
              <p className="text-cdm-light font-semibold">Build Networks</p>
              <p className="text-cdm-light/70 text-sm mt-2">Establish partnerships and collaborations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
