import { MdMenuBook } from "react-icons/md";
import { MdOutlineShoppingCart } from "react-icons/md";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";

const Nav = () => {

const navigate = useNavigate();

 const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login status when component loads
 useEffect(() => {
  const checkLogin = () => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  };

  checkLogin(); // run when nav loads

  window.addEventListener("storage", checkLogin);

  return () => {
    window.removeEventListener("storage", checkLogin);
  };
}, []);

  const handleLogout = () => {
    localStorage.removeItem("token"); // delete token
    setIsLoggedIn(false);
    navigate("/login"); // redirect to login page
  };

  return (
    <div className="flex item-center justify-between px-20 py-4 shadow-md sticky top-0 z-50 bg-white shadow-md">
      <h1 className=" flex item-center font-semibold text-lg"><MdMenuBook size={30}/> Booklett</h1>

    <div>
        <ul className="flex gap-8">
          <li className=" font-semibold cursor-pointer"><Link to="/">Home</Link></li>
          <li className=" font-semibold cursor-pointer"><Link to="/books">Books</Link></li>
          <li className=" cursor-pointer"><Link to="/cart"><MdOutlineShoppingCart size={30} /></Link></li>



        {
          isLoggedIn ? (
            <button className="px-6 py-2 rounded-lg bg-orange-600 text-white font-semibold cursor-pointer shadow-md hover:bg-orange-400 hover:shadow-lg transition duration-300" onClick={handleLogout}>Logout</button>
          ) : (
            <Link to="/login"><button className="px-6 py-2 rounded-lg bg-orange-600 text-white font-semibold cursor-pointer shadow-md hover:bg-orange-400 hover:shadow-lg transition duration-300">Login</button></Link>
          )
        }
        </ul>
      </div>
    </div>
  )
}

export default Nav