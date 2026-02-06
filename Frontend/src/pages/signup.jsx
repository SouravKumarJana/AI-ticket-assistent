import React, { useState } from 'react'
import { data, useNavigate } from 'react-router-dom';

const Signup = () => {
    const [form , setForm] = useState({email: "", password: ""});
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) =>{
        setForm({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = async(e) =>{
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch(`${import.meta.env.VITE_BASE_URL}/auth/signup`,   // also we use axios instead of fetch
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(form)
                }
            )
            //console.log(response)
            const data = await response.json();
            console.log(data);

            if(response.ok){
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.token));
                navigate("/");
            }
            else{
                alert(data.message || "Signup failed");
            }
        } catch (error) {
            alert("Signup - something went wrong");
        }
        finally{
            setLoading(false);
        }
    }
  return (
    <div className='min-h-screen flex items-center justify-center bg-red-500'>
        <div className='card w-full max-w-sm shadow-xl bg-yellow-400'>
            <form onSubmit={handleSubmit} className='card-body'>
                <h3 className='card-title justify-center'>SignUp</h3>
                <input 
                    type='email'
                    name='email'
                    placeholder='Enter your email'
                    value={form.email}
                    onChange={handleChange}
                    className='input input-bordered'
                    required
                />
                <input
                    type='password'
                    name='password'
                    placeholder='Enter a password'
                    value={form.password}
                    onChange={handleChange}
                    required
                    className='input input-bordered'
                />
                <div className='form-control mt-6'>
                    <button
                        type='submit'
                        disabled={loading}    // disable the button when loading is true
                        className='btn btn-primary w-full'
                    >
                        {loading ? "Signing up..." : "Sign Up"}
                    </button>
                </div>
            </form>
        </div>
      
    </div>
  )
}

export default Signup;
