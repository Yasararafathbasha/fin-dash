import { useContext, useState } from 'react'
import { ThemeContext } from '../App'
import { IoHomeOutline } from 'react-icons/io5'
import { FaProductHunt } from 'react-icons/fa'
import { TbReportSearch } from 'react-icons/tb'
import { IoLogoBuffer } from 'react-icons/io'
import { CiSettings } from 'react-icons/ci'
import { MdOutlineDashboard } from 'react-icons/md'
import SamplePhoto from '../assets/pfp.jpg'
import { FiMenu, FiX } from 'react-icons/fi'

function Sidebar() {

  {/* Nav Items) */}
  const menuItems = [
    { icon: <IoHomeOutline />, label: "Home" },
    { icon: <FaProductHunt />, label: "Products" },
    { icon: <MdOutlineDashboard />, label: "Dashboard" },
    { icon: <CiSettings />, label: "Settings" },
    { icon: <IoLogoBuffer />, label: "Logs" },
    { icon: <TbReportSearch />, label: "Reports" },
  ];

  const { darkMode } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile viw section */}
      {!isOpen && (
        <div className="md:hidden fixed top-3 left-3 z-50">
          <button onClick={() => setIsOpen(true)} className="p-2 rounded-md  transition">
            <FiMenu size={24} />
          </button>
        </div>
      )}

      {isOpen && (
        <div className="fixed inset-0  z-40 md:hidden" onClick={() => setIsOpen(false)}></div>
      )}

      {/* Sidebar */}
        <div className={`fixed top-0 left-0 h-screen w-64 p-5 flex flex-col justify-between shadow-lg z-50 transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 backdrop-blur-2xl`}>
        <div className="flex justify-end md:hidden mb-5">
          <button onClick={() => setIsOpen(false)} className=" text-2xl ">
            <FiX />
          </button>
        </div>

        {/* brand Name */}

        <div className="flex items-center gap-2 mb-6">
          <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"></div>
          <h1 className="text-2xl font-extrabold tracking-wide text-gray-800 dark:text-white">
            FinDash
          </h1>
        </div>

        {/*  Profile(1) */}
        <div className="flex items-center gap-3 mt-0 shadow-xl relative z-10 p-2 rounded-2xl transition hover:scale-[1.02] cursor-pointer">
          <img src={SamplePhoto} alt="Profile" className="w-10 h-10 rounded-full object-cover border-2 "/>
        <div>
          <p className="font-bold">Yasar Arafath</p>
        <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500"></span>
            <span className="text-sm font-medium text-green-500">Online</span>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <ul className="space-y-3">
          {menuItems.map((item, i) => (
            <li key={i}
              className="flex items-center gap-3 px-4 py-2 rounded-xl hover:border-green-400 hover:scale-105 hover:underline  cursor-pointer transition">
              {item.icon}
              <span>{item.label}</span>
            </li>))}
        </ul>

        {/* Profile (2) */}
        <div className="flex items-center gap-3 mt-6">
          <div className="flex items-center gap-3 mt-0 relative z-10 p-2 rounded-2xl transition hover:scale-[1.02] cursor-pointer">
            <img src={SamplePhoto} alt="Profile" className="w-10 h-9 rounded-full object-cover"/>
          </div>
          <div>
            <p className="font-semibold">Basha</p>
            <p className="text-xs text-gray-400">yasararafathbasha.netlify.app</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;