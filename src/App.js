import React, { useEffect, useState } from 'react';
import './App.css';
import Login from './components/Login/Login.js';
import SalesForm from './components/SalesForm/SalesForm.js';
import SalesVisualizer from './components/SalesVisualizer/SalesVisualizer.js';
import EditSaleModal from './components/SalesForm/EditSalesForm.js';
import { fetchSales, createSale, deleteSale, updateSale, fetchHeader, fetchContent, authenticateUser } from './services/SalesServices.js';

function App () {
 const [ header, setHeader ] = useState( '' );
 const [ content, setContent ] = useState( '' );
 const [ sales, setSales ] = useState( [] );
 const [ newSale, setNewSale ] = useState( { title: '', amount: '', customer: '', date: '' } );
 const [ isModalOpen, setModalOpen ] = useState( false );
 const [ editableSale, setEditableSale ] = useState( null );
 const [ token, setToken ] = useState( localStorage.getItem( 'jwtToken' ) );
 const [ isLoginView, setIsLoginView ] = useState( false );

 useEffect( () => {
   if ( token ) {
     const fetchData = async () => {
       const headerData = await fetchHeader();
       const contentData = await fetchContent();
       const salesData = await fetchSales();
       setHeader( headerData );
       setContent( contentData );
       setSales( salesData );
     };

     fetchData();
   }
 }, [ token ] );

 const handleLogin = async ( username, password ) => {
   try {
     const token = await authenticateUser( username, password );
     setToken( token );
     localStorage.setItem( 'jwtToken', token ); // Store token in local storage
   } catch ( error ) {
     console.error( 'Login failed:', error );
     alert( 'Login failed. Please check your credentials and try again.' );
   }
 };

 const handleLogout = () => {
   setToken( null );
   setIsLoginView( false );
   localStorage.removeItem( 'jwtToken' ); // Clear token from local storage
 };

 const handleInputChange = ( event ) => {
   const { name, value } = event.target;
   setNewSale( prev => ( { ...prev, [ name ]: value } ) );
 };

 const handleSubmit = async ( event ) => {
   event.preventDefault();
   await createSale( newSale );
   setNewSale( { title: '', amount: '', customer: '', date: '' } ); // Reset form
   const updatedSales = await fetchSales(); // Fetch all sales
   setSales( updatedSales );
 };

 const handleDelete = async ( id ) => {
   await deleteSale( id );
   const updatedSales = await fetchSales(); // Fetch to refresh the list
   setSales( updatedSales );
 };

 const handleUpdate = ( sale ) => {
   setEditableSale( sale );
   setModalOpen( true );
 };

 const handleSaveUpdatedSale = async ( updatedSale ) => {
   await updateSale( updatedSale );
   setSales( await fetchSales() );
   setModalOpen( false );
 };

 return (
   <div className="App">
     <div className="header">
       { !token ? (
         <button className="login-button" onClick={ () => setIsLoginView( !isLoginView ) }>
           { isLoginView ? 'Back' : 'Login' }
         </button>
       ) : (
         <button className="logout-button" onClick={ handleLogout }>Logout</button>
       ) }
     </div>
     { !token ? (
       <>
         <div className="highlight">Sales Records Visualization</div>
         <Login
           onLogin={ handleLogin }
           isLoginView={ isLoginView }
           setIsLoginView={ setIsLoginView }
         />
       </>
     ) : (
       <>
         <h1>{ header }</h1>
         <p>{ content }</p>
         <SalesForm newSale={ newSale } handleInputChange={ handleInputChange } handleSubmit={ handleSubmit } />
         <SalesVisualizer
           sales={ sales }
           onDelete={ handleDelete }
           onUpdate={ handleUpdate }
         />
         <EditSaleModal sale={ editableSale } isOpen={ isModalOpen } onSave={ handleSaveUpdatedSale } onClose={ () => setModalOpen( false ) } />
       </>
     ) }
   </div>
 );
}

export default App;

