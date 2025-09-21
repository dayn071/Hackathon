import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const Navbar = () => {
    const [open, setOpen] = useState(false)

    const {user, setUser,setShowUserLogin,navigate,searchQuery, setSearchQuery,
        axios, handleProfilePicUpload} = useAppContext()

    const logout = async () => {
       try {
        const { data } = await axios.get("http://localhost:4001/api/user/logout")
        if(data.success){
            toast.success(data.message)
            setUser(null)
            navigate('/')
        }else{
            toast.error(data.message)
        }
       } catch (error) {
        toast.error(error.message)
       }
    }
    useEffect(() => {
        if(searchQuery.length > 0){
            navigate('/campaigns')}
    }, [searchQuery])
       
    
  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">

            <Link to="/" onClick={() => setOpen(false)}>
                <h1 className="text-3xl md:text-xl font:extra-bold text-primary tracking-wide text-center md:text-left">
  DonateHub</h1>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden sm:flex items-center gap-8">
                <Link to="/">Home</Link>
                <Link to="/campaigns">Current Needs</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/about">About</Link>

                <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
                    <input onChange={(e) => setSearchQuery(e.target.value)} className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500" type="text" placeholder="Search Needy" />
                    <img src={assets.search_icon} alt="search icon" className='w-4 h-4'/>
                </div>

                

                {!user ?
                (<button onClick={() => setShowUserLogin(true)} className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition text-white rounded-full">
                    Login 
                </button>):
                    <div className="relative group">
  {/* Hidden file input */}
  <input
    type="file"
    id="profilePicInput"
    style={{ display: "none" }}
    accept="image/*"
    onChange={(e) => handleProfilePicUpload(e.target.files[0])}
  />

  {/* Clickable image opens file picker */}
  <label htmlFor="profilePicInput">
    <img
      src={user?.profilePic || assets.profile_icon}
      alt="Profile"
      className="w-10 h-10 cursor-pointer rounded-full object-cover"
    />
  </label>

  <ul className="hidden group-hover:block absolute top-10 right-0 bg-white shadow-border border-gray-200 py-2.5 w-30 rounded-md text-sm z-40">
    <li
      onClick={() => navigate("my-donations")}
      className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer"
    >
      My Donations
    </li>
    <li
      onClick={logout}
      className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer"
    >
      logout
    </li>
  </ul>
</div>
}
            </div>
            <div className='flex items-center gap-6 sm:hidden'>
                
                <button onClick={() => open ? setOpen(false) : setOpen(true)} aria-label="Menu" className="">
                {/* Menu Icon SVG */}
                <img src={assets.menu_icon} alt="menu icon" />
                </button>
            </div>
            

            {/* Mobile Menu */}
            {open && (
                <div className={`${open ? 'flex' : 'hidden'} absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden`}>
                <Link to="/" className="block" onClick={() => setOpen(false)}>Home</Link>
                <Link to="/donations" className="block" onClick={() => setOpen(false)}>Current Needs</Link>
                {user &&
                <Link to="/" className="block" onClick={() => setOpen(false)}>my donations</Link>
                }
                <Link to="/" className="block" onClick={() => setOpen(false)}>Contact Us</Link>
                {!user?<button onClick={() => {setOpen(false);
                    setShowUserLogin(true)}}
                    className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm">
                    Login
                </button>:
                <button onClick={logout} className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm">
                    logout
                </button>}
            </div>
        )}

        </nav>
  )
}

export default Navbar