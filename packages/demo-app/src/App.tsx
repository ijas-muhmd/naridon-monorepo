import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { Monitor } from './pages/Monitor'
import { Toaster } from 'ui-components/src/components/ui/sonner'
// import { Improve } from './pages/Improve'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/monitor" element={<Monitor />} />
          {/* <Route path="/improve" element={<Improve />} /> */}
        </Routes>
      </Layout>
      <Toaster />
    </BrowserRouter>
  )
}

export default App
