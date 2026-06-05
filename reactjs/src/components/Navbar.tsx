
import image from "../assets/image.png";
function Navbar(){
    return (
        <nav className="navbar">
            {/*
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact us</Link>
            */}
            <img src={image}/>
            <ul>
                <li><a href ="/">Home</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/contact">Contact us</a></li>
            </ul>
            
        </nav>
    )
}
export default Navbar;