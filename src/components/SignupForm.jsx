import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { IoMdEye ,IoMdEyeOff } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
const SignupForm = (props) => {
    const nevigate = useNavigate();
    const setIsLoggedin = props.setIsLoggedin;
    const [formData,setFormData] = useState({
        firstName:"", lastName:"",email:"",createPassword:"",confirmPassword:""
    })

    const [showCreatePass, setShowCreatePass] = useState(false);
    const [showConfirmPass, setShowConfirmPass] = useState(false);
    
    function changeHandler(event){
            setFormData((prev)=>({
                ...prev,
                [event.target.name] : event.target.value
            }))
    }
    function submitHandler(event){
            event.preventDefault();
            const createPass = formData.createPassword.trim();
            const confirmPass = formData.confirmPassword.trim();
    
    if (createPass !== confirmPass) { // Use !== for strict comparison
        toast.error("Password does not match.");
        
        return;
    }

               setIsLoggedin(true);
               toast.success("Account Created")
            nevigate("/dashboard");
    }
  return (
    <div>
       <div>
         {/* student - Instructer button */}
        <button>
            Student
        </button>
        <button>
            Instructor
        </button>
       </div>

       <form onSubmit={submitHandler}>
            {/* first and last name */}
            <div>
                <label htmlFor="">
                <p>
                    First Name <sup>*</sup>
                </p>
                <input 
                type="text"
                required
                placeholder='Enter first name'
                name='firstName'
                value={formData.firstName}
                onChange={changeHandler}
                
                />
                </label>

                <label htmlFor="">
                <p>
                    Last Name <sup>*</sup>
                </p>
                <input 
                type="text"
                required
                placeholder='Enter last name'
                name='lastName'
                value={formData.lastName}
                onChange={changeHandler}
                
                />
                </label>
            </div>
            <label htmlFor="">
                <p>
                    Email Address <sup>*</sup>
                </p>
                <input 
                type="email"
                required
                placeholder='Enter email address'
                name='email'
                value={formData.email}
                onChange={changeHandler}
                
                />
            </label>
            {/* create password and confirm password  */}
            <div>
                <label htmlFor="">
                    <p>
                        Create Password <sup>*</sup>
                    </p>

                    <input
                    required
                     type={showCreatePass  ? ("text") : ("password")}
                     placeholder='Enter Password'
                     name='createPassword'
                     value={formData.createPassword}
                     onChange={changeHandler}
                      />
                       <span onClick={()=> setShowCreatePass((prev)=> !prev)}>
                            {showCreatePass  ? (<IoMdEye/>) : (<IoMdEyeOff/>)}
                        </span>
                </label>

                 <label htmlFor="">
                    <p>
                        Confirm Password <sup>*</sup>
                    </p>

                    <input
                    required
                     type={showConfirmPass  ? ("text") : ("password")}
                     placeholder='Confirm Password'
                     name='confirmPassword'
                     value={formData.confirmPassword}
                     onChange={changeHandler}
                      />
                       <span onClick={()=> setShowConfirmPass((prev)=> !prev)}>
                            {showConfirmPass  ? (<IoMdEye/>) : (<IoMdEyeOff/>)}
                        </span>
                </label>
            </div>
            <button>
                Create Account
            </button>
       </form>
    </div>
  )
}

export default SignupForm