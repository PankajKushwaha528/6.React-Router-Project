import React from 'react'
import Templet from '../components/Templet'
import loginImage from '../assets/loginImage.png'
import frame from '../assets/frame.png'
const Login = ({setIsLoggedin}) => {
  return (
    <div>
      <Templet
        title="Welcome Back"
        desc1="Build skills for today, tomorrow and beyond."
        desc2="Eduction to future-proof your career."
        Image={loginImage}
        frameImage={frame}
        formType="login"
        setIsLoggedin ={setIsLoggedin}
      />
    </div>
  )
}

export default Login