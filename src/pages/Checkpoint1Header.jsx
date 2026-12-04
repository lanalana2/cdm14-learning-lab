export default function Checkpoint1Header() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cdm-dark via-slate-900 to-cdm-dark px-6 py-12 flex flex-col justify-center items-center relative overflow-hidden">
      {/* Checkpoint accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cdm-purple opacity-15 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto relative z-10 text-center space-y-8">
        {/* Checkpoint indicator */}
        <div className="flex justify-center">
          <div className="inline-flex items-center space-x-3 bg-slate-800/60 backdrop-blur border border-cdm-purple/40 rounded-full px-6 py-3">
            <span className="w-3 h-3 bg-cdm-purple rounded-full animate-pulse"></span>
            <span className="text-cdm-purple font-bold uppercase text-sm tracking-widest">Checkpoint 1</span>
          </div>
        </div>

        {/* Intro */}
        <div className="space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold text-cdm-light">
            Single-Window <span className="text-transparent bg-clip-text bg-gradient-to-r from-cdm-orange to-cdm-teal">Approvals</span>
          </h2>
          <p className="text-xl text-cdm-light/80">
            Building Permitting at Scale
          </p>
        </div>

        {/* Teaser */}
        <div className="border-l-4 border-cdm-purple pl-6 text-left max-w-2xl mx-auto">
          <p className="text-lg text-cdm-light/90">
            See how Guyana's CHPA system consolidates multiple agency approvals into one streamlined digital workflow, cutting approval time from months to weeks.
          </p>
        </div>
      </div>
    </div>
  )
}
