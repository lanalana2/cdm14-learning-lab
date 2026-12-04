export default function Checkpoint2Speaker() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cdm-dark to-slate-900 px-6 py-12 flex flex-col justify-center relative">
      <div className="max-w-3xl mx-auto relative z-10 text-center space-y-8">
        <div className="inline-block mb-6">
          <span className="text-cdm-teal text-sm font-bold tracking-widest uppercase">Featured Speaker</span>
        </div>

        <div className="space-y-6">
          <div className="relative inline-block">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-cdm-teal to-cdm-green p-1">
              <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-5xl">🌍</div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-4xl font-bold text-cdm-light">Albert Gilharry</h2>
            <p className="text-cdm-teal font-semibold">Caribbean Community Climate Change Centre (CCCCC)</p>
            <p className="text-lg text-cdm-light/80">Strategic Tool for Assessing Risks (STAR)</p>
          </div>

          <p className="text-cdm-light/70 leading-relaxed max-w-2xl mx-auto text-lg">
            Geospatial climate risk information for resilience planning and investment
          </p>
        </div>
      </div>
    </div>
  )
}
