import { useState } from 'react'
import LandingPage from './components/LandingPage'
import Dashboard from './components/Dashboard'

function App() {
  const [data, setData] = useState(null)
  const [headers, setHeaders] = useState([])

  const handleFileUpload = (parsedData, fileHeaders) => {
    setData(parsedData)
    setHeaders(fileHeaders)
  }

  const handleReset = () => {
    setData(null)
    setHeaders([])
  }

  return (
    <div className="min-h-screen">
      {!data ? (
        <LandingPage onFileUpload={handleFileUpload} />
      ) : (
        <Dashboard data={data} headers={headers} onReset={handleReset} />
      )}
    </div>
  )
}

export default App
