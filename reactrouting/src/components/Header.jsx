import { Link, NavLink } from "react-router-dom";
import styles from "./header.module.css";

function Header(){
    return (<>
    <nav className={styles.header}>
        
            <span className=""><NavLink to='/'>Home</NavLink></span>
            <span><NavLink to='/services'>Services</NavLink></span>
            <span><NavLink to='/aboutus'>About us</NavLink></span>
            <span><NavLink to='/contactus'>Contact us</NavLink></span>
            <span><a href='/contactus'>Contact us</a></span>
        
    </nav>
    </>)
}

export default Header;