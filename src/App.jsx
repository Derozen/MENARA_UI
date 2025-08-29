import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Models from './pages/Models';
import Processing from './pages/Processing';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

function App() {
  const [model, setModel] = React.useState([]);
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Models model={model} setModel={setModel} />} />
          <Route path="/processing" element={<Processing model={model} setModel={setModel} />} />
        </Routes>
      </Router>
    </>
  )
}

export default App