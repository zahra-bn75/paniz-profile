import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function MainLayout() {
  return (
    <div className='min-h-dvh flex flex-col bg-[#2B2A2A] text-white'>
        <Navbar/>
        <main className="flex-1">
          <Outlet/>
        </main>
        <Footer/>
    </div>
  )
}

export default MainLayout