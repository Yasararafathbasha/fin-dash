import Sidebar from '../components/Sidebar'
import ContentPage from './ContentPage'

const Dashboard = () => {
  return (
    <>
      <div className="flex min-h-screen overflow-hidden">

          {/* Left SideBar */}
            <div className="w-64  p-6 shadow-md hidden lg:block"> 
              <Sidebar/> 
            </div>

          {/* main area */}
            <div className="flex-1 p-2 mt-0 container md:p-6 lg:p-10 max-w-5xl md:mx-auto">
              <ContentPage/>
            </div>
      </div>
    </>
  )
}

export default Dashboard