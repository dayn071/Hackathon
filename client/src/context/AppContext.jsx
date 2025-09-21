import { useContext, useEffect, useState, createContext } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();

  // User & admin state
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);

  // Campaigns & search
  const [campaigns, setCampaigns] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Cart items
  const [cartItems, setCartItems] = useState({});

  // Fetch admin login status
  const fetchAdmin = async () => {
    try {
      const { data } = await axios.get("/api/admin/is-auth");
      setIsAdmin(data.success || false);
    } catch {
      setIsAdmin(false);
    }
  };

  // Fetch user login status & cart items
  const fetchUser = async () => {
    try {
      const { data } = await axios.get("/api/user/is-auth");
      if (data.success) {
        setUser(data.user);
        setCartItems(data.user.cartItems || {});
      } else {
        setUser(null);
      }
    } catch (error) {
      setUser(null);
      toast.error(error.message);
    }
  };

  // Fetch campaigns (previously products)
  const fetchCampaigns = async () => {
    try {
      const { data } = await axios.get("http://localhost:4001/api/campaign/list");
      if (data.success) {
        setCampaigns(data.campaigns);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Cart management
  const addToCart = (campaignId) => {
    let cart = { ...cartItems };
    cart[campaignId] = (cart[campaignId] || 0) + 1;
    setCartItems(cart);
    toast.success("Item added to cart");
  };

  const updateCartItem = (campaignId, quantity) => {
    let cart = { ...cartItems };
    cart[campaignId] = quantity;
    setCartItems(cart);
    toast.success("Cart updated");
  };

  const removeFromCart = (campaignId) => {
    let cart = { ...cartItems };
    if (cart[campaignId]) {
      cart[campaignId] -= 1;
      if (cart[campaignId] <= 0) delete cart[campaignId];
      setCartItems(cart);
      toast.success("Item removed");
    }
  };

  const getCartCount = () =>
    Object.values(cartItems).reduce((acc, qty) => acc + qty, 0);

  const getCartAmount = () => {
    let total = 0;
    for (const id in cartItems) {
      const campaign = campaigns.find((c) => c._id === id);
      if (campaign && cartItems[id] > 0) {
        total += campaign.goalAmount * cartItems[id]; // use goalAmount as price placeholder
      }
    }
    return Math.floor(total * 100) / 100;
  };

  // Profile pic upload
  const handleProfilePicUpload = async (file) => {
    if (!file || !user) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onloadend = async () => {
      try {
        const { data } = await axios.post("/api/user/upload-profile-pic", {
          userId: user._id,
          image: reader.result,
        });
        if (data.success) {
          setUser({ ...user, profilePic: data.profilePic });
          toast.success("Profile picture updated!");
        } else {
          toast.error(data.message);
        }
      } catch (error) {
        toast.error(error.message);
      }
    };
  };

  // Effects
  useEffect(() => {
    fetchUser();
    fetchAdmin();
    fetchCampaigns();
  }, []);

  useEffect(() => {
    const updateCart = async () => {
      if (!user) return;
      try {
        const { data } = await axios.post("/api/cart/update", { cartItems });
        if (!data.success) toast.error(data.message);
      } catch (error) {
        toast.error(error.message);
      }
    };
    updateCart();
  }, [cartItems]);

  const value = { navigate, user,setUser, isAdmin,
    setIsAdmin,showUserLogin, setShowUserLogin,campaigns, searchQuery,setSearchQuery, cartItems,
    addToCart, updateCartItem,removeFromCart, getCartCount, getCartAmount, handleProfilePicUpload,axios,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
