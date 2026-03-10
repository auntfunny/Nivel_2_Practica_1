import Header from "./components/header"
import MainBody from "./components/MainBody"
import Footer from "./components/Footer"

function App() {

  return (
    <div className="relative flex flex-col items-center text-[#111827]  dark:bg-[#111827] dark:text-white transition-colors duration-300 ease-in-out">
      
      <Header />
      <MainBody />
      <Footer />
    </div>
  )
}

export default App
