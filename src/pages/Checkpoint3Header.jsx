export default function Checkpoint3Header() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cdm-dark via-slate-900 to-cdm-dark px-6 py-12 flex flex-col justify-center items-center relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-cdm-orange opacity-15 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto relative z-10 text-center space-y-8">
        <div className="flex justify-center">
          <div className="inline-flex items-center space-x-3 bg-slate-800/60 backdrop-blur border border-cdm-orange/40 rounded-full px-6 py-3">
            <span className="w-3 h-3 bg-cdm-orange rounded-full animate-pulse"></span>
            <span className="text-cdm-orange font-bold uppercase text-sm tracking-widest">Checkpoint 3</span>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold text-cdm-light">
            Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-cdm-orange to-cdm-purple">Security</span>
          </h2>
          <p className="text-xl text-cdm-light/80">
            Safeguarding Trusted Systems
          </p>
        </div>

        <div className="border-l-4 border-cdm-orange pl-6 text-left max-w-2xl mx-auto">
          <p className="text-lg text-cdm-light/90">
            Learn how to protect digital systems and information from threats while maintaining public confidence and enabling secure, trusted, risk-informed decision-making.
          </p>
        </div>
      </div>
    </div>
  )
}
