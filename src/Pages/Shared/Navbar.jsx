
import { Link, NavLink } from "react-router";
import Logo from "../../assets/logo.png"
import userL from "../../assets/user.png";
import useAuth from "../../Hooks/useAuth";
function Navbar() {
  const { user, LogOut } = useAuth();


  const handleLogout = () => {
    LogOut()
      .then(result => {
        console.log(result.user);
      })
      .catch(error => {
        console.log(error);
      });
  };


  const links = (
    <>
      {/* <li>
      <NavLink to="/dashboard">Dashboard</NavLink>
    </li> */}
      <li>
        <NavLink to="/about">About us</NavLink>
      </li>
      <li>
        <NavLink to="/faq">FAQ</NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-orange-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
          </div>
          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            {links}

            {/*  */}
          </ul>
        </div>
        <NavLink to="/">
          <img
            src={Logo}
            alt="WeBuy Logo"
            className="h-13 w-50" />
        </NavLink>
      </div>
      <div className="navbar-center">
        <label className="input">
          <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" required placeholder="Search" />
        </label>

      </div>
      <div className="navbar-end hidden lg:flex">
      
        <ul className="menu menu-horizontal px-1">
<div>
              {
                user && <>
                  <li><NavLink to="/dashboard/Add_product" className="btn bg-green-500 
				rounded-full ">Dashboard</NavLink>
                  </li>

                </>
              }
            </div>
          <li>
            
            <details>
              <summary>Info</summary>
              <ul className="p-2 bg-base-100 w-40 z-1">


                {links}
              </ul>
            </details>
          </li>

        </ul>
        {user ? (
          <div className="flex items-center gap-3">
            {/* User Image */}
            <div className="w-9 h-9 border-2 border-gray-300 rounded-full overflow-hidden">
              <img
                src={user.photoURL ? user.photoURL : userL}
                className="w-full h-full object-cover" />
            </div>



            {/* Logout Button */}
            <button onClick={handleLogout} className="btn btn-outline">
              Log Out
            </button>
          </div>
        ) : (

          <div className="flex items-center">

            <Link to="/login" className="btn  text-black ">
              Log in
            </Link>


          </div>
        )}
      </div>

    </div>
  );
}

export default Navbar;