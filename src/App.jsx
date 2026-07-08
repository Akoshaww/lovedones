import NewYearGreeting from './Components/sections/NewYearGreeting';
import Background from './Components/layout/Background'
import './App.css'
import Daniel from './Components/sections/Daniel';
import Nika from './Components/sections/Nika';



function App() {
  return (
    <div className='w-full h-screen'>
      <Background>
        <NewYearGreeting />
        {/* <Daniel/> */}
        <Nika />
        <span className='text-2xl text-center text-gray-600 my-4 block pb-12'>
          прости , что забыл про этот день в прошлом месяце
        </span>
      </Background>
    </div>
  )
}

export default App
