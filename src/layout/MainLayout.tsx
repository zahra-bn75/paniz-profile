import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

function MainLayout() {
  return (
    <div className='min-h-screen bg-[#2B2A2A] text-white'>
        <Navbar/>
        <Outlet/>
    </div>
  )
}

export default MainLayout