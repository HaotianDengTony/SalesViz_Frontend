import React, { useState } from 'react';
import Register from './Register.js';
import './LoginRegister.css';

import { registerUser } from '../../services/SalesServices.js';

const Login = ( { onLogin, isLoginView, setIsLoginView } ) => {
   const [ isRegisterView, setIsRegisterView ] = useState( false );

   const toggleView = () => {
       setIsRegisterView( !isRegisterView );
   };

   const handleRegister = async ( username, password ) => {
       try {
           await registerUser( username, password );
           alert( 'Registration successful, please log in.' );
           setIsLoginView( true ); // Switch to login view after successful registration
       } catch ( error ) {
           alert( 'Registration failed: ' + error );
       }
   };

   return (
       <div>
           { isLoginView ?
               !isRegisterView ?
                   <div className="login-register-container">
                       <>
                           <h2>Login</h2>
                           <form className="form" onSubmit={ ( e ) => {
                               e.preventDefault();
                               onLogin( e.target.username.value, e.target.password.value );
                           } }>
                               <label>
                                   Username:
                                   <input name="username" type="text" required />
                               </label>
                               <label>
                                   Password:
                                   <input name="password" type="password" required />
                               </label>
                               <button type="submit">Login</button>
                               <button type="button" onClick={ toggleView }>Need an account? Register</button>
                           </form>
                       </>
                   </div>
                   : (
                       <Register onRegister={ handleRegister } setIsRegisterView={ setIsRegisterView } />
                   )
               :
               null }
       </div>
   );
};

export default Login;

