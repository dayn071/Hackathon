import { Toaster } from 'react-hot-toast'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useAppContext } from './context/AppContext'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Home from './pages/Home'
import Footer from './components/Footer'
import AdminLayout from './pages/admin/AdminLayout'
import AdminLogin from './components/admin/AdminLogin'
import AddCampaign from './pages/admin/AddCampaign'
import CampaignList from './pages/admin/CampaignList'
import Donations from './pages/admin/Donations'
import AllCampaigns from './pages/AllCampaigns'
import Contact from './pages/Contact'
import AboutUs from './pages/About'
import CampaignDetails from './pages/CampaignDetails'


const App = () => {
   const isAdminPath = useLocation().pathname.includes('admin')
  const {showUserLogin,isAdmin} = useAppContext()
  return (
    <div className='text-default min-h-screen text-gray-700 bg-white'>
      {isAdminPath ? null :<Navbar/>}
      {showUserLogin ? <Login/> : null}
      <Toaster/>
      <div className={`${isAdminPath?'':'px-6 md:px-16 lg:px-24 xl:px-32'}`}>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/campaigns' element={<AllCampaigns/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/about' element={<AboutUs/>}/>
          <Route path='/campaigns/:category/:id' element= {<CampaignDetails/>}/>
          <Route path='/admin' element={isAdmin ? <AdminLayout/> : <AdminLogin/>}>
             <Route index element={isAdmin ? <AddCampaign/> : null } />
             <Route path='campaign-list' element={<CampaignList/>} />
             <Route path='donations' element={<Donations/>} />
          </Route>
        </Routes>
      </div>
       {!isAdminPath && <Footer/>} 
    </div>
  )
}

export default App