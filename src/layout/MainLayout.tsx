import { Outlet } from 'react-router-dom'

function MainLayout() {
  return (
    <div className='min-h-screen bg-[#2B2A2A] text-white'>
        <Outlet/>
    </div>
  )
}

export default MainLayout