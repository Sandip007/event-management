import './App.css'
import { EventCreator as EventCreatorStepByStep } from './app/EventCreatorStepByStep'
import { Toaster } from './components/ui/sonner'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import PreviewPage from './app/preview'
import { useAppStore } from './store/useAppStore'

function App() {
  const lightTheme = useAppStore(s => s.lightTheme);
  const theme = lightTheme ? 'light' : 'dark';
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/create" replace />} />
          <Route path="/create" element={<EventCreatorStepByStep />} />
          <Route path="/:ticketNumber" element={<PreviewPage />} />
        </Routes>
        <Toaster closeButton theme={theme} position="top-left" />
      </BrowserRouter>
    </>
  )
}

export default App
