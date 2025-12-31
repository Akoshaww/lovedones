import NewYearGreeting from './Components/sections/NewYearGreeting';
import Background from './Components/layout/Background'
import './App.css'
import Daniel from './Components/sections/Daniel';
import Nika from './Components/sections/Nika';
function App() {
  

  return (
    <div className='w-full h-screen'>
    <Background>
    <NewYearGreeting/>
    <Daniel/>
    <Nika/>
    </Background>


    </div>
  )
}

export default App
