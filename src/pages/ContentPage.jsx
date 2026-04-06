import { useContext, useState } from 'react'
import { ThemeContext } from '../App'
import { VscSearchSparkle } from 'react-icons/vsc'
import { RxMoon } from 'react-icons/rx'
import { GiSun } from 'react-icons/gi'
import SamplePhoto from '../assets/pfp.jpg'
import Sidebar from '../components/Sidebar'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


const ContentPage = () => {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Data sets
  
  const data = [
    { name: "Jan", income: 4000, expense: 2400 },
    { name: "Feb", income: 3000, expense: 1398 },
    { name: "Mar", income: 5000, expense: 2800 },
    { name: "Apr", income: 4780, expense: 3908 },
    { name: "May", income: 5890, expense: 4800 },
  ];
   
  // Theme secton

  const textPrimary = darkMode ? "text-white" : "text-gray-900";
  const textSecondary = darkMode ? "text-gray-300" : "text-gray-600";
  const cardBg = darkMode
    ? "bg-white/10 border border-white/20"
    : "bg-white/70 border border-gray-200 backdrop-blur-xl";

  return (
    <div className="relative min-h-screen flex">
      {/* Sidebar */}
      <Sidebar  />

      {/* Main Content */}
      <div className="flex-1 ml-0  p-6 overflow-auto transition duration-500">
            
            {/* Top Section */}
            <div className="flex justify-end gap-3 mb-3 relative z-10">

              {/* Theme toggle */}
              <button onClick={() => setDarkMode(!darkMode)}className="rounded-lg cursor-pointer text-xl md:text-2xl">
                {darkMode ? <GiSun /> : <RxMoon />}
              </button>

              {/* Search Section */}
              <div className="flex items-center">
                  <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="p-1 md:p-2 text-xl md:text-2xl rounded-lg transition cursor-pointer">
                    <VscSearchSparkle />
                  </button>

                    <input
                      type="text"
                      placeholder="Search..."
                      className={`ml-2 transition-all duration-300 ease-in-out
                      ${isSearchOpen ? "w-32 sm:w-40 md:w-64 px-2 py-1 md:px-3 md:py-2" : "w-0 p-0"}
                      border rounded-lg focus:outline-none text-sm md:text-base`}/>
              </div>

              {/* Profile */}
                <button className="text-2xl rounded-full p-2 duration-200">
                  <img src={SamplePhoto} alt="Profile"
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover border-2 "/>
                </button>
              </div>

            {/* Financial Overview */}
            <div
              className={`relative z-10 backdrop-blur-2xl ${cardBg} p-5 rounded-2xl shadow-xl transition hover:scale-[1.02] cursor-pointer hover:border-blue-600`}>
              <p className={`${textSecondary} text-sm`}>Financial Overview</p>
              <h2 className={`${textPrimary} text-3xl font-bold mt-2`}>₹25,000</h2>
              <div className="mt-4 flex justify-between text-sm">
                <span className="text-green-500">Income: ₹45K</span>
                <span className="text-red-500">Expense: ₹20K</span>
              </div>
            </div>

            {/* Cards Section */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10 cursor-pointer">
              <div className={`backdrop-blur-2xl ${cardBg} p-5 rounded-2xl shadow-xl hover:scale-105 transition hover:border-green-400`}>
                <p className={`${textSecondary} text-sm`}>Total Income</p>
                <h2 className="text-2xl font-bold mt-2 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">₹45,000</h2>
              </div>
              <div className={`backdrop-blur-2xl ${cardBg} p-5 rounded-2xl shadow-xl hover:scale-105 transition hover:border-rose-500`}>
                <p className={`${textSecondary} text-sm`}>Expense</p>
                <h2 className="text-2xl font-bold mt-2 bg-gradient-to-r from-red-400 to-rose-500 bg-clip-text text-transparent">₹20,000</h2>
              </div>
              <div className={`backdrop-blur-2xl ${cardBg} p-5 rounded-2xl shadow-xl hover:scale-105 transition hover:border-cyan-500`}>
                <p className={`${textSecondary} text-sm`}>Balance</p>
                <h2 className="text-2xl font-bold mt-2 bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">₹25,000</h2>
              </div>
            </div>

            {/* Chart Section */}
            <div className={`mt-3 w-full backdrop-blur-2xl ${cardBg} p-5 rounded-2xl shadow-xl relative z-10 transform hover:scale-[1.02] transition duration-300 ease-in-out hover:shadow-2xl`}>
              <h2 className={`${textPrimary} text-lg font-semibold mb-4`}>Monthly Overview</h2>
              <div className="h-40 md:h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <XAxis dataKey="name" stroke={darkMode ? "#ccc" : "#333"} />
                    <YAxis stroke={darkMode ? "#ccc" : "#333"} />
                    <Tooltip />
                    <Line type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} />
                    <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Transactions Section */}
            <div className={`mt-6 w-full backdrop-blur-2xl ${cardBg} p-5 rounded-2xl shadow-xl hover:scale-105 transition relative z-10`}>
              <h2 className={`${textPrimary} text-lg font-semibold mb-4`}>Recent Transactions</h2>
              <div className={`space-y-3 ${textPrimary}`}>
                <div className="flex justify-between">
                  <span>Grocery</span>
                  <span className="text-red-500">- ₹1200</span>
                </div>
                <div className="flex justify-between">
                  <span>Salary</span>
                  <span className="text-green-500">+ ₹25000</span>
                </div>
                <div className="flex justify-between">
                  <span>Petrol</span>
                  <span className="text-red-500">- ₹500</span>
                </div>
              </div>
            </div>
          </div>
    </div>
  );
};

export default ContentPage;