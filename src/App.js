import './App.css';
import Nav from './components/navbar/Nav';
import {Route,Routes, useLocation} from 'react-router-dom';
import Home from './components/home/Home';
import Login from './components/Login/Login';
import Signup from './components/signup/Signup';
import Cart from './components/cart/Cart';
import Myorder from './components/myorder/Myorder';
import Admin from './components/admin/Admin';
import Book from './components/books/Book';
import Footer from './components/footer/Footer';

function App() {

const adminpath = useLocation().pathname.includes("admin");

  return (
    <div className="App">
    
    
     {adminpath ? null : <Nav />}
       <Routes>
         <Route path="/" element={<Home/>} />
         <Route path="/login" element={<Login/>} />
         <Route path="/books" element={<Book/>} />
         <Route path="/signup" element={<Signup />} />
         <Route path="/cart" element={<Cart />} />
         <Route path="/myorder" element={<Myorder />} />
         <Route path="/admin" element={<Admin />} />
         
       </Routes>
    <Footer/>
    </div>
  );
}

export default App;
