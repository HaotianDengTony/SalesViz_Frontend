import React, { useState } from 'react';
import './LoginRegister.css';

const Register = ( { onRegister, setIsRegisterView } ) => {
   const [ username, setUsername ] = useState( '' );
   const [ password, setPassword ] = useState( '' );

   const handleSubmit = async ( event ) => {
       event.preventDefault();
       onRegister( username, password );
   };

   const goBackToLogin = () => {
       setIsRegisterView( false );
   };

   return (
       <div className="login-register-container">
           <h2>Register</h2>
           <form className="form" onSubmit={ handleSubmit }>
               <label>
                   Username:
                   <input type="text" value={ username } onChange={ ( e ) => setUsername( e.target.value ) } required />
               </label>
               <label>
                   Password:
                   <input type="password" value={ password } onChange={ ( e ) => setPassword( e.target.value ) } required />
               </label>
               <button type="submit">Register</button>
               <button type="button" onClick={ goBackToLogin }>Back</button>
           </form>
       </div>
   );
};

export default Register;

