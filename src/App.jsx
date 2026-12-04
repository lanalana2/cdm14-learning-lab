import { useEffect } from 'react'
import { usePageStore } from './store/pageStore'
import Layout from './components/Layout'
import Home from './pages/Home'
import Introduction from './pages/Introduction'
import Challenge from './pages/Challenge'
import Checkpoint1Header from './pages/Checkpoint1Header'
import Checkpoint1Speaker from './pages/Checkpoint1Speaker'
import Checkpoint1Content from './pages/Checkpoint1Content'
import Checkpoint2Header from './pages/Checkpoint2Header'
import Checkpoint2Speaker from './pages/Checkpoint2Speaker'
import Checkpoint2Content from './pages/Checkpoint2Content'
import Checkpoint3Header from './pages/Checkpoint3Header'
import Checkpoint3Speaker from './pages/Checkpoint3Speaker'
import Checkpoint3Content from './pages/Checkpoint3Content'
import Questions from './pages/Questions'
import Resources from './pages/Resources'
import Closing from './pages/Closing'

export default function App() {
  const { currentPage } = usePageStore()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const isModerator = params.get('mode') === 'moderator'
    usePageStore.setState({ isModeratorMode: isModerator })
  }, [])

  const pageMap = {
    home: <Home />,
    introduction: <Introduction />,
    challenge: <Challenge />,
    checkpoint1header: <Checkpoint1Header />,
    checkpoint1speaker: <Checkpoint1Speaker />,
    checkpoint1content: <Checkpoint1Content />,
    checkpoint2header: <Checkpoint2Header />,
    checkpoint2speaker: <Checkpoint2Speaker />,
    checkpoint2content: <Checkpoint2Content />,
    checkpoint3header: <Checkpoint3Header />,
    checkpoint3speaker: <Checkpoint3Speaker />,
    checkpoint3content: <Checkpoint3Content />,
    questions: <Questions />,
    resources: <Resources />,
    closing: <Closing />
  }

  return (
    <Layout>
      {pageMap[currentPage] || pageMap['home']}
    </Layout>
  )
}
