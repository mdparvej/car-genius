import React, { useContext } from 'react';
import img from '../../../src/assets/images/login/login.svg'
import { Link } from 'react-router-dom';
import { AuthProviderContex } from '../../AuthProvider/AuthContex/AuthContex';
const Signup = () => {
    const {creatUser} = useContext(AuthProviderContex);
    const handleSignup = event => {
        event.preventDefault();
        const  form = event.target;
        const email = form.email.value;
        const password = form.password.value;
        creatUser(email,password)
        .then(result => {
          const user = result.user;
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
            <h1 className='text-center text-5xl font-bold'>Sing Up</h1>
          <form onSubmit={handleSignup} className="card-body">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Your Name</span>
              </label>
              <input
                type="text" name='name' required
                placeholder="Your Name"
                className="input input-bordered"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email" name='email' required
                placeholder="Enter Your Email"
                className="input input-bordered"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password" name='password' required
                placeholder="password"
                className="input input-bordered"
              />
            </div>
            <div className="form-control mt-6">
                <input type="submit" value="Signup" className="btn btn-primary"/>
            </div>
          </form>
          <p className="text-center">Already Have an Account  <Link to='/login' className="text-orange-600 text-bold">Login</Link></p>
        </div>
      </div>
    </div>
    );
};

export default Signup;