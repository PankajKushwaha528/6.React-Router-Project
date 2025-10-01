import React from 'react'
import Templet from '../components/Templet'
import signup from '../assets/signup.png'
import frame from '../assets/frame.png'
const Signup = ({setIsLoggedin}) => {
  return (
    <div>
      <Templet
        title="Join the millions learning to code with StudyNotion for free."
        desc1="Build skills for today, tomorrow and beyond."
        desc2="Eduction to future-proof your career."
        Image={signup}
        frameImage={frame}
        formType="signup"
        setIsLoggedin ={setIsLoggedin}
      />
    </div>
  )
}

export default Signup