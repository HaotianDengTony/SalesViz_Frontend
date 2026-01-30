
import React from 'react';
import './SalesForm.css';

function EditSalesForm ( { sale, isOpen, onSave, onClose } ) {
   if ( !isOpen ) return null;

   const handleSubmit = ( event ) => {
       event.preventDefault();
       const updatedSale = {
           ...sale,
           title: event.target.title.value,
           amount: parseFloat( event.target.amount.value ),
           customer: event.target.customer.value,
           date: event.target.date.value
       };
       onSave( updatedSale );
   };

   return (
       <div className="centered-form-container">
           <form className="form" onSubmit={ handleSubmit }>
               <input
                   type="text"
                   name="title"
                   defaultValue={ sale.title }
                   required
               />
               <input
                   type="number"
                   name="amount"
                   defaultValue={ sale.amount }
                   required
               />
               <input
                   type="text"
                   name="customer"
                   defaultValue={ sale.customer }
                   required
               />
               <input
                   type="date"
                   name="date"
                   defaultValue={ sale.date }
                   required
               />
               <div className="form-buttons">
                   <button type="submit">Save</button>
                   <button type="button" onClick={ onClose }>Cancel</button>
               </div>
           </form>
       </div>
   );
}

export default EditSalesForm;

