export default function Introduction() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cdm-dark via-slate-900 to-cdm-dark px-6 py-12 flex flex-col justify-center relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cdm-teal opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cdm-purple opacity-5 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto relative z-10 space-y-10">
        {/* Header */}
        <div className="space-y-4">
          <div className="inline-block">
            <span className="text-cdm-orange text-sm font-bold tracking-widest uppercase">Session Overview</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-cdm-light leading-tight">
            Digital Permitting for <span className="text-transparent bg-clip-text bg-gradient-to-r from-cdm-orange to-cdm-teal">Risk Reduction</span>
          </h1>
        </div>

        {/* Intro paragraph */}
        <div className="border-l-4 border-cdm-orange pl-6 space-y-4">
          <p className="text-xl text-cdm-light/90 leading-relaxed">
            Faster approval processes for building permits do not have to compromise safety. When digital systems are designed with risk awareness at their core, they can accelerate decision-making while strengthening resilience.
          </p>
        </div>

        {/* Objectives section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-cdm-purple/20 to-cdm-teal/10 opacity-0 group-hover:opacity-100 transition duration-300 rounded-xl blur-sm"></div>
            <div className="relative bg-slate-800/40 backdrop-blur border border-cdm-purple/30 rounded-xl p-8 hover:border-cdm-purple/60 transition">
              <h3 className="text-cdm-orange font-bold text-lg mb-4">What We'll Cover</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-cdm-teal font-bold mt-1">+</span>
                  <span className="text-cdm-light">Digital building approval systems in action</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-cdm-teal font-bold mt-1">+</span>
                  <span className="text-cdm-light">Risk layering and spatial analysis integration</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-cdm-teal font-bold mt-1">+</span>
                  <span className="text-cdm-light">Cybersecurity considerations for digital systems</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-cdm-orange/20 to-cdm-green/10 opacity-0 group-hover:opacity-100 transition duration-300 rounded-xl blur-sm"></div>
            <div className="relative bg-slate-800/40 backdrop-blur border border-cdm-orange/30 rounded-xl p-8 hover:border-cdm-orange/60 transition">
              <h3 className="text-cdm-orange font-bold text-lg mb-4">By the End</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-cdm-green font-bold mt-1">✓</span>
                  <span className="text-cdm-light">Understand how modern systems speed up approvals</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-cdm-green font-bold mt-1">✓</span>
                  <span className="text-cdm-light">Learn risk integration approaches</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-cdm-green font-bold mt-1">✓</span>
                  <span className="text-cdm-light">Explore security best practices</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
