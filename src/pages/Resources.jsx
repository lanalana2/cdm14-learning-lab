export default function Resources() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cdm-dark to-slate-900 px-6 py-12 flex flex-col justify-center relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-cdm-purple opacity-10 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto relative z-10 space-y-10">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-cdm-light">
            Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-cdm-orange to-cdm-teal">Resources</span>
          </h1>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800/50 backdrop-blur border border-cdm-purple/30 rounded-xl p-8 hover:border-cdm-purple/60 transition group">
            <div className="flex items-start space-x-4">
              <span className="text-4xl">🏛️</span>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-cdm-light mb-2">Government of Guyana - CH&PA</h3>
                <p className="text-cdm-light/70">Digital Permitting System for Planning and Development Approvals</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur border border-cdm-teal/30 rounded-xl p-8 hover:border-cdm-teal/60 transition group">
            <div className="flex items-start space-x-4">
              <span className="text-4xl">🌍</span>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-cdm-light mb-2">CCCCC - STAR</h3>
                <p className="text-cdm-light/70">Strategic Tool for Assessing Risks - Climate Risk Information Platform</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur border border-cdm-orange/30 rounded-xl p-8 hover:border-cdm-orange/60 transition group">
            <div className="flex items-start space-x-4">
              <span className="text-4xl">🔒</span>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-cdm-light mb-2">CARICOM IMPACS</h3>
                <p className="text-cdm-light/70">Digital Resilience and Cybersecurity Support for the Region</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-cdm-purple/20 pt-8 mt-8">
          <p className="text-cdm-light/60 text-center">
            For more information, connect with the speakers during the Q&A session
          </p>
        </div>
      </div>
    </div>
  )
}
