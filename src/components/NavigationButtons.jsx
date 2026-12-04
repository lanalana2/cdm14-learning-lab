import { usePageStore } from '../store/pageStore'

const pageOrder = [
  'home', 'introduction', 'challenge',
  'checkpoint1header', 'checkpoint1speaker', 'checkpoint1content',
  'checkpoint2header', 'checkpoint2speaker', 'checkpoint2content',
  'checkpoint3header', 'checkpoint3speaker', 'checkpoint3content',
  'questions', 'resources', 'closing'
]

export default function NavigationButtons() {
  const { currentPage, isModeratorMode } = usePageStore()
  const currentIndex = pageOrder.indexOf(currentPage)

  const goNext = () => {
    if (currentIndex < pageOrder.length - 1) {
      usePageStore.setState({ currentPage: pageOrder[currentIndex + 1] })
    }
  }

  const goPrev = () => {
    if (currentIndex > 0) {
      usePageStore.setState({ currentPage: pageOrder[currentIndex - 1] })
    }
  }

  if (!isModeratorMode) return null

  return (
    <div className="fixed bottom-8 left-0 right-0 flex justify-center gap-4 z-50">
      <button onClick={goPrev} disabled={currentIndex === 0} className="px-6 py-3 bg-cdm-orange text-white font-bold rounded hover:bg-cdm-purple disabled:opacity-50">
        Previous
      </button>
      <button onClick={goNext} disabled={currentIndex === pageOrder.length - 1} className="px-6 py-3 bg-cdm-orange text-white font-bold rounded hover:bg-cdm-purple disabled:opacity-50">
        Next
      </button>
    </div>
  )
}
