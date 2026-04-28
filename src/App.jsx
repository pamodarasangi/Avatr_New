import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Home from './Page/Home'


function App() {
  return (
    <Router>
      {/*<NavBar />  */}
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>

    </Router>
  )
}
export default App


