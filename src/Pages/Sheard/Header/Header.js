import React, { useContext } from 'react';
import logo from '../../../assets/logo.svg';
import { Link } from 'react-router-dom';
import { AuthProviderContex } from '../../../AuthProvider/AuthContex/AuthContex';
const Header = () => {
  const {user,logOut,googleSignIn,gitHubSignIn} = useContext(AuthProviderContex);
  const handleLogOut = () => {
    logOut();
  }
  const handleGoogleSignIn = () => {
    googleSignIn()
    .then(resut => {
      const googleUser = resut.user;
      console.log('google', googleUser.photoURL)
    })
    .catch(error => console.error(error))
  }
  const handleGitHub = () => {
    gitHubSignIn()
    .then(result => {
      const githubUser = result.user;
      console.log('Github',githubUser.photoURL)
    })
    .catch(err => console.error(err))
  }
    const menuItems = <>
    <li className='font-semibold'><Link to='/'>Home</Link></li>
    <li className='font-semibold'><Link to='/signup'>Signup</Link></li>
    <li className='font-semibold'><Link to='/product'>Product</Link></li>
    {
      user?.uid  ? <>
      <li className='font-semibold'><Link to='/orders'>Orders</Link></li>
      <button onClick={handleLogOut}>Sign Out</button>
      </>  
      : 
      <Link to="/login">Log In</Link>
    }
    </>
    return (
        <div className="navbar bg-base-100 h-20 pt-12 mb-12">
  <div className="navbar-start">
    <div className="dropdown">
      <label tabIndex={0} className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
      </label>
      <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
        {menuItems}
      </ul>
    </div>
    <Link to="/" className="btn btn-ghost normal-case text-xl"><img src={logo} alt="" /></Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
    {menuItems}
    </ul>
  </div>
  <div className="navbar-end">
  <button className="btn btn-outline btn-warning">Appointment</button>
  <button className="btn btn-outline btn-warning" onClick={handleGoogleSignIn}>Google Signin</button>
  <button className="btn btn-outline btn-warning" onClick={handleGitHub}>Github Signin</button>
  <img src={user?.photoURL} alt="" srcSet="" className=' rounded-full w-12 h-12'/>
  </div>
</div>
    );
};

export default Header;