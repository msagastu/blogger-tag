// this uses link instead of <a> to prevent refresh

import { Link } from 'react-router-dom';
import {useAuth, useUsername} from '../authWrapper/AuthContext';

function Navbar() {

    const username = useUsername();
    const {logout} = useAuth();

    return (
        <nav className="navigation-bar">  

            <Link to="/" className="navigation-logo">
            <h2>Blogger-Tag</h2>
            </Link>
            

            <div className="navigation-links">
                <Link to="/posts" className="navigation-item">Blog Post </Link>
                {/*<Link to="/post" className="navigation-item" >Individual Posts </Link>
                */}
                <Link to="/post/:postId" className="navigation-item">Individual Posts</Link>
                <Link to="/contact" className="navigation-item">Contact Page </Link>
                {/* <Link to="/login" className="navigation-item">Login</Link> */}
                {username ? (
                    <span className="navigation-item" onClick={logout}>Logout, {username} </span> 
                ) : ( 
                <Link to="/login" className="navigation-item">Login</Link> 
                
                )}

            </div>

        </nav>
    );
}

export default Navbar;