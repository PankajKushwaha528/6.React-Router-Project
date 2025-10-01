import React from 'react'
import Signup from '../pages/Signup'
import Login from '../pages/Login'
import SignupForm from './SignupForm'
import LoginForm from './LoginForm'


const Templet = ({title,desc1,desc2,frameImage,Image,formType,setIsLoggedin}) => {
  return (
    <div>
        <div>
            <h1>{title}</h1>
            <p>
                <span>{desc1}</span>
                <span>{desc2}</span>
            </p>

            {formType == "signup" ?
            (<SignupForm setIsLoggedin={setIsLoggedin}/>):
            (<LoginForm setIsLoggedin={setIsLoggedin}/>)
            }

            <div>
                <div></div>
                <p>OR</p>
                <div></div>
            </div>

            <button>
                <p>Sign up with Google</p>
            </button>
        </div>

        <div>
            <img
             src={frameImage}
             alt="frame"
             width={558}
             height={504}
             loading='lazy'
             />

              <img
             src={Image}
             alt="student Image"
             width={558}
             height={504}
             loading='lazy'
             />
        </div>
    </div>
  )
}

export default Templet