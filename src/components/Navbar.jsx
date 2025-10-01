import React from 'react'
import logo from '../assets/logo.svg'
import Signup from '../pages/Signup'
import { Link } from 'react-router-dom'
import {toast} from 'react-hot-toast'
const Navbar = (props) => {
    let isLoggedin = props.isLoggedin;
    let setIsLoggedin = props.setIsLoggedin;
    console.log(isLoggedin);
  return (
    <div className='flex items-center-safe justify-between px-2.5'>
        <Link to="/">
            <img src={logo} alt=""  width="100px" height="100px" />
        </Link>

        <nav>
            <ul className='flex gap-4'>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/">About</Link>
                </li>
                <li>
                    <Link to="/">Contect</Link>
                </li>
            </ul>
        </nav>

        <div className='flex gap-4 items-center justify-start'>
            { !isLoggedin &&
                <Link to="/login">
                    <button>
                        Login
                    </button>
                </Link>
            }
            { !isLoggedin &&
                <Link to="/signup">
                    <button >
                        SignUp
                    </button>
                </Link>
            }
            { isLoggedin &&
                <Link to="/">
                    <button onClick={()=>{
                        setIsLoggedin(false);
                        toast.success("Logged Out")
                    }}>
                        Logout
                    </button>
                </Link>
            }
            { isLoggedin &&
                <Link to="/dashboard">
                    <button>
                        Dashboard
                    </button>
                </Link>
            }
        </div>
    </div>
  )
}

export default Navbar