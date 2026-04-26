// importing the new css for application section
import './App.css';

// importing pages and components 
import {Routes, Route} from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BlogPostsPage from './pages/BlogPostsPage';
import ContactPage from './pages/ContactPage';
import IndividualPostPage from './pages/IndividualPostPage';
import Login from './components/login/Login';
import { AuthProvider } from './components/authWrapper/AuthProvider';
import Homepage from './pages/Homepage';

{/* Here is the start of our application */}
function App(){
  return (
    /* AuthProvider: Wraps the entire application to avoid refreshing */
    <AuthProvider>

    <div className="app-container">

      {/* Navbar: The navigational system at the top of our application */}
      <Navbar/>

      <main className="main-container">

      {/* Routes: Which 'Page' is shown based on the URL bar */}
      <Routes>

          <Route path="/" element={<Homepage />} />
          <Route path="/posts" element={<BlogPostsPage />} />

          {/* :postId is a dynamic variable, as it represents any ID number */}
          <Route path="/post/:postId" element={<IndividualPostPage/>} />
          
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<Login />} />

      </Routes>

      </main>

      {/* Footer: The bar at the bottom of the page */}
      <Footer />

    </div>

    </AuthProvider>
    /* AuthProvider: Wraps the entire application to avoid refreshing */

  );
}

export default App;