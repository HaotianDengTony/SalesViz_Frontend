import React from 'react';

function SalesTable ( { sales, onDelete, onUpdate, isLoading, forecast } ) {
   const sortedSales = [ ...sales ].sort( ( a, b ) => new Date( a.date ) - new Date( b.date ) );
   return (
       <table>
           <thead>
               <tr>
                   <th>Title</th>
                   <th>Amount</th>
                   <th>Customer</th>
                   <th>Date</th>
                   <th>Actions</th>
               </tr>
           </thead>
           <tbody>
               { sortedSales.map( ( sale ) => (
                   <tr key={ sale.id }>
                       <td>{ sale.title }</td>
                       <td>{ sale.amount }</td>
                       <td>{ sale.customer }</td>
                       <td>{ sale.date }</td>
                       <td>
                           <button onClick={ () => onUpdate( sale ) }>Update</button>
                           <button onClick={ () => onDelete( sale.id ) }>Delete</button>
                       </td>
                   </tr>
               ) ) }
               { isLoading && (
                   <tr>
                       <td colSpan="5" style={ { textAlign: 'center' } }>
                           <div className="spinner">Loading forecast...</div>
                       </td>
                   </tr>
               ) }
               { forecast && forecast.predictedValue !== -1 && (
                   <tr>
                       <td colSpan="5" style={ { textAlign: 'center' } }>
                           <div>
                               <div>Next Day Forecast: { forecast.predictedValue }</div>
                               <div>Upper Bound: { forecast.upperBound }</div>
                               <div>Lower Bound: { forecast.lowerBound }</div>
                               <div>Confidence: { forecast.confidence }</div>
                           </div>
                       </td>
                   </tr>
               ) }
           </tbody>
       </table>
   );
}

export default SalesTable;
