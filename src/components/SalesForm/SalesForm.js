import React from 'react';
import './SalesForm.css';

function SalesForm ( { newSale, handleInputChange, handleSubmit } ) {
   return (
       <form className="form" onSubmit={ handleSubmit }>
           <input
               type="text"
               name="title"
               value={ newSale.title }
               onChange={ handleInputChange }
               placeholder="Title"
               required
           />
           <input
               type="number"
               name="amount"
               value={ newSale.amount }
               onChange={ handleInputChange }
               placeholder="Amount"
           />
           <input
               type="text"
               name="customer"
               value={ newSale.customer }
               onChange={ handleInputChange }
               placeholder="Customer"
           />
           <input
               type="date"
               name="date"
               value={ newSale.date }
               onChange={ handleInputChange }
           />
           <button type="submit">Add Sale</button>
       </form>
   );
}

export default SalesForm;

