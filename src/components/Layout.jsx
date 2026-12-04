import NavigationButtons from './NavigationButtons'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-cdm-light">
      <header className="bg-cdm-purple text-white py-4 px-6">
        <h1 className="text-2xl font-bold">CDM14 Digital Permitting</h1>
      </header>
      <main className="max-w-6xl mx-auto px-8 py-12">
        {children}
      </main>
      <NavigationButtons />
    </div>
  )
}
