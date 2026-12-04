export default function Closing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cdm-dark via-slate-900 to-cdm-dark px-6 py-12 flex flex-col justify-center items-center relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cdm-purple opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cdm-teal opacity-10 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto relative z-10 text-center space-y-12">
        <div className="space-y-6">
          <h1 className="text-6xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cdm-purple via-cdm-teal to-cdm-orange">
            Thank You
          </h1>

          <p className="text-2xl text-cdm-light leading-relaxed">
            Planning at Speed, with Safety and Resilience
          </p>
        </div>

        <div className="border-t border-cdm-purple/30 pt-12 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <div className="text-5xl">🎯</div>
              <h3 className="text-cdm-orange font-bold">Digital Systems</h3>
              <p className="text-cdm-light/70">Accelerating approvals</p>
            </div>
            <div className="space-y-3">
              <div className="text-5xl">🌍</div>
              <h3 className="text-cdm-teal font-bold">Risk Information</h3>
              <p className="text-cdm-light/70">Informing decisions</p>
            </div>
            <div className="space-y-3">
              <div className="text-5xl">🔒</div>
              <h3 className="text-cdm-orange font-bold">Cyber Security</h3>
              <p className="text-cdm-light/70">Protecting systems</p>
            </div>
          </div>
        </div>

        <div className="space-y-6 mt-12">
          <p className="text-lg text-cdm-light/80">
            Building resilient, risk-informed planning systems across the Caribbean
          </p>
          <div className="flex justify-center space-x-6">
            <div className="text-cdm-light/60 text-sm">CDM14 Learning Lab</div>
            <div className="text-cdm-light/60 text-sm">December 8, 2026</div>
            <div className="text-cdm-light/60 text-sm">Georgetown, Guyana</div>
          </div>
        </div>
      </div>
    </div>
  )
}
