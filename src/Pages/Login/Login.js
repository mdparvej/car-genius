import React, { useContext } from "react";
import img from '../../../src/assets/images/login/login.svg'
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthProviderContex } from "../../AuthProvider/AuthContex/AuthContex";
const Login = () => { 
    const {signInEmail} = useContext(AuthProviderContex);
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from?.pathname || '/';
    console.log('this is location',from);
    const handleLoging = event => {
        event.preventDefault();
        const form = event.target;
        const email = form.email.value;
        const password = form.password.value;
        signInEmail(email,password)
        .then(result => {
          const user = result.user;
          const currenUser = {
              email : user.email
          }
          // get jwt
          fetch('https://genius-car-server-sh8x.vercel.app/jwt', {
            method : 'POST',
            headers : {
              'content-type' : 'application/json'
            },
            body : JSON.stringify(currenUser)
          })
          .then(res => res.json())
          .then(data => {
            console.log('jwt ',data);
            localStorage.setItem('genius-token', data.token);
          })

          //navigate(from, {replace : true})
        })
        .catch(err => console.error(err)) 

    }
  return (
    <div className="hero w-full">
      <div className="hero-content flex-col lg:flex-row md:grid-cols-2 gap-20 my-20">
        <div className="text-center lg:text-left">
          <img src={img} alt="" className="w-3/4"/>
        </div>
        <div className="card flex-shrink-0 w-full max-w-sm shadow-2xl bg-base-100 my-20 py-20">
        <h1 className='text-center text-5xl font-bold'>Login</h1>
          <form onSubmit={handleLoging} className="card-body">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email" required name="email"
                placeholder="email"
                className="input input-bordered"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password" required name="password"
                placeholder="password"
                className="input input-bordered"
              />
              <label className="label">
                <a href="#" className="label-text-alt link link-hover">
                  Forgot password?
                </a>
              </label>
            </div>
            <div className="form-control mt-6">
                <input type="submit" value="Login" className="btn btn-primary"/>
            </div>
          </form>
          <p className="text-center">New to Genius Car <Link to='/signup' className="text-orange-600 text-bold">Signup</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
