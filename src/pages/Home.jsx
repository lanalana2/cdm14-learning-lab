export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cdm-dark via-slate-900 to-cdm-dark flex flex-col justify-center items-center px-6 py-12 overflow-hidden relative">
      {/* Background accent layers */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cdm-purple opacity-10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cdm-orange opacity-10 rounded-full blur-3xl -z-10"></div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
        {/* Header accent line */}
        <div className="flex justify-center items-center space-x-4">
          <div className="w-16 h-1 bg-gradient-to-r from-cdm-purple to-transparent rounded-full"></div>
          <span className="text-sm font-semibold text-cdm-orange tracking-widest uppercase">CDM14 Learning Lab</span>
          <div className="w-16 h-1 bg-gradient-to-l from-cdm-orange to-transparent rounded-full"></div>
        </div>

        {/* Main title with layered effect */}
        <div className="space-y-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cdm-purple to-cdm-teal opacity-20 blur-xl rounded-2xl"></div>
            <h1 className="relative text-6xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cdm-purple via-cdm-teal to-cdm-orange animate-pulse">
              Digital Permitting
            </h1>
          </div>

          <h2 className="text-3xl md:text-4xl font-light text-cdm-light">
            for Risk Reduction
          </h2>

          <p className="text-lg md:text-xl text-cdm-light/80 leading-relaxed">
            Planning at Speed: Integrating digital systems for faster approval processes while reducing risk
          </p>
        </div>

        {/* Session info cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {/* Time card */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-cdm-purple to-cdm-teal opacity-0 group-hover:opacity-100 blur-lg transition duration-300 rounded-xl"></div>
            <div className="relative bg-slate-800/50 backdrop-blur border border-cdm-purple/30 p-6 rounded-xl hover:border-cdm-purple/60 transition">
              <div className="text-cdm-orange font-bold text-sm mb-2">TIME</div>
              <p className="text-cdm-light text-lg">December 8</p>
              <p className="text-cdm-light/70">2:00 PM - 3:00 PM</p>
            </div>
          </div>

          {/* Format card */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-cdm-teal to-cdm-green opacity-0 group-hover:opacity-100 blur-lg transition duration-300 rounded-xl"></div>
            <div className="relative bg-slate-800/50 backdrop-blur border border-cdm-teal/30 p-6 rounded-xl hover:border-cdm-teal/60 transition">
              <div className="text-cdm-orange font-bold text-sm mb-2">FORMAT</div>
              <p className="text-cdm-light text-lg">Interactive</p>
              <p className="text-cdm-light/70">Learning Lab</p>
            </div>
          </div>

          {/* Sector card */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-cdm-orange to-cdm-purple opacity-0 group-hover:opacity-100 blur-lg transition duration-300 rounded-xl"></div>
            <div className="relative bg-slate-800/50 backdrop-blur border border-cdm-orange/30 p-6 rounded-xl hover:border-cdm-orange/60 transition">
              <div className="text-cdm-orange font-bold text-sm mb-2">SECTOR</div>
              <p className="text-cdm-light text-lg">Planning</p>
              <p className="text-cdm-light/70">Risk Management</p>
            </div>
          </div>
        </div>

        {/* Footer accent */}
        <div className="mt-16 pt-8 border-t border-cdm-purple/20">
          <p className="text-cdm-light/60 text-sm">
            Three perspectives on digital systems for faster, safer planning approvals
          </p>
        </div>
      </div>
    </div>
  )
}
