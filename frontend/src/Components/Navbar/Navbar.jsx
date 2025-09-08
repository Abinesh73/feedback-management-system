import React from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import { Link } from 'react-scroll'
import { Link as RouterLink } from 'react-router-dom';
import { useState, useEffect } from 'react'
import menu from '../../assets/menu.png'
import { useNavigate,useLocation} from 'react-router-dom'; // ✅ import navigate


const Navbar = () => {
  const [navTheme, setNavTheme] = useState("light"); // default: Home = light
     const navigate = useNavigate();

 useEffect(() => {
  
  const handleScrollTheme = () => {
    const sections = document.querySelectorAll("section");
    const scrollMiddle = window.scrollY + window.innerHeight / 2;

    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;

      if (scrollMiddle >= top && scrollMiddle < bottom) {
        switch (section.id) {
          case "form":
            setNavTheme("light");
            break;
          case "feedback":
            setNavTheme("red");
            break;
          case "contact":
            setNavTheme("light"); // Contact → always light
            break;
          default:
            setNavTheme("light");
        }
      }
    });
  };

  window.addEventListener("scroll", handleScrollTheme);
  handleScrollTheme(); // set theme on initial load

  return () => window.removeEventListener("scroll", handleScrollTheme);
}, []);


  const [showmenu, setshowmenu] = useState(false)
   useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 720) {
        setshowmenu(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

    const handleLogout = () => {
    localStorage.removeItem("token"); // optional: clear token
    console.log("Token after logout:", localStorage.getItem("token"));
    navigate("/"); // go to Sign page
  };

  return (
    <nav className={`Navbar ${navTheme}`}>
      <img src={logo} alt="logo" className='logo' />

      <div className='desktopmenu'>
        <Link to="form" smooth={true} duration={500} activeClass="active" spy={true} className='desktopmenulistitem'>Form</Link>
        <Link to="feedback" smooth={true} duration={500} activeClass="active" spy={true} className='desktopmenulistitem'>Feedback</Link>
        <Link to="contact" smooth={true} duration={500} activeClass="active" spy={true} className='desktopmenulistitem'>Contact</Link>
<RouterLink to="/profile" className='desktopmenulistitem'>Profile</RouterLink>
                <span onClick={handleLogout} className='desktopmenulistitem' style={{cursor: "pointer"}}>Logout</span> {/* ✅ Logout */}

      </div>

      <img src={menu} alt="logo" className='mobmenu' onClick={() => setshowmenu(!showmenu)} />
      
      <div className={`Navmenu ${showmenu ? 'show' : ''}`}>
        <Link to="form" smooth={true} duration={500} activeClass="active" spy={true} className='listitem' onClick={() => setshowmenu(false)}>Form</Link>
        <Link to="feedback" smooth={true} duration={500} activeClass="active" spy={true} className='listitem' onClick={() => setshowmenu(false)}>Feedback</Link>
        <Link to="contact" smooth={true} duration={500} activeClass="active" spy={true} className='listitem' onClick={() => setshowmenu(false)}>Contact</Link>
<RouterLink to="/profile" className='listitem' onClick={() => setshowmenu(false)}>Profile</RouterLink>
                <span onClick={() => { setshowmenu(false); handleLogout(); }} className='listitem' style={{cursor: "pointer"}}>Logout</span> {/* mobile menu logout */}

      </div>
    </nav>
  )
}

export default Navbar
