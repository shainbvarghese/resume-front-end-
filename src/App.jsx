import { Routes,Route} from "react-router-dom"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Landing from "./pages/Landing"
import ResumeGenerator from "./pages/ResumeGenerator"
import History from "./pages/History"
import PageNotFound from "./pages/PageNotFound"
import Form from "./components/Form"


function App() {

  return (
    <>
      <Header/>
        <Routes>
          <Route path="/" element={<Landing/>}/>
          <Route path="/resumeGenerator" element={<ResumeGenerator/>}/>
          <Route path="/form" element={<Form/>}/>
          <Route path="/history" element={<History/>}/>
          <Route path="/pageNotFound" element={<PageNotFound/>}/>
        </Routes>
      <Footer/>
    </>
  )
}

export default App
