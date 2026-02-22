import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import BusinessCategory from "./pages/BusinessCategory"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/business-category" element={<BusinessCategory />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
