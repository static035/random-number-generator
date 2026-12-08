import Topbar from './components/Topbar'
import Main from './components/Main'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-gray-100 font-sans">
      <Topbar />
      <Main />
    </div>
  )
}