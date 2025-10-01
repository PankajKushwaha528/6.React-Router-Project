import React, { useState } from 'react'
import { IoMdEye ,IoMdEyeOff } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import {toast} from 'react-hot-toast'
const LoginForm = ({setIsLoggedin}) => {
    const [isShowPassword,setIsShowPassword] = useState(false)
    const [FormData , setFormData] = useState({
        email:"", password:""
    })

    const nevigate = useNavigate();
    function changeHandler(event){
        setFormData((prev)=>(
            {
                ...prev,
                [event.target.name] : [event.target.value]
            }
        )
    )}

     function submitHandler(event){
            event.preventDefault();
            setIsLoggedin(true);
            toast.success("User Logged in successfully")
            nevigate("/dashboard")
            // console.log(setIsLoggedin);
    }
  return (
    <div>
        <form action="" onSubmit={submitHandler}>
            <label htmlFor="">
                <p>Email Addresh <sup>*</sup></p>

            <input
            required
             type="email"
             placeholder='Enter email addresh'
             name='email'
             value={FormData.email}
             onChange={changeHandler}
             
             />
             </label>

             <label htmlFor="">
                <p>Password <sup>*</sup></p>

            <input
             required 
             type={isShowPassword ? ("text") : ("password")}
             placeholder='Enter Password addresh'
             name='password'
             value={FormData.password}
             onChange={changeHandler}
             
             />
             <span onClick={()=> setIsShowPassword((prev)=> !prev)}>
                {isShowPassword ? (<IoMdEye/>) : (<IoMdEyeOff/>)}
             </span>

             <span>
                <button>
                    <p>Forget Password</p>
                </button>
             </span>
             </label>
            <div>
                <button>
                    Login
                </button>

            </div>

        </form>
    </div>
  )
}

export default LoginForm;