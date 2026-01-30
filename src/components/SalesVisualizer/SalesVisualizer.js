import React, { useEffect, useState } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import 'chart.js/auto';
import './SalesVisualizer.css';
import ConfidenceInterval from './ConfidenceInterval.js';
import { fetchForecast } from '../../services/SalesServices.js';

function SalesVisualizer ( { sales, onDelete, onUpdate } ) {
   const [ chartType, setChartType ] = useState( 'line' );
   const [ confidence, setConfidence ] = useState( 1.96 );
   const [ isLoading, setIsLoading ] = useState( false );
   const [ forecast, setForecast ] = useState( null );

   useEffect( () => {
       const getForecastData = async () => {
           setIsLoading( true );
           const forecastData = await fetchForecast( confidence );
           setForecast( forecastData );
           setIsLoading( false );
       };

       getForecastData();
   }, [ sales, confidence ] );

   const sortedSales = [ ...sales ].sort( ( a, b ) => new Date( a.date ) - new Date( b.date ) );
   const chartData = {
       labels: [ ...sortedSales.map( sale => sale.date ), 'Forecasted Value' ],
       datasets: [
           {
               label: 'Sales Amount',
               data: [ ...sortedSales.map( sale => sale.amount ), forecast?.predictedValue ?? 0 ],
               backgroundColor: 'rgba(0, 0, 0, 0.5)',
               borderColor: 'rgba(0, 0, 0, 0.7)',
               borderWidth: 2,
               fill: false,
           },
           {
               label: 'Upper Bound',
               data: [ ...sortedSales.map( () => null ), forecast?.upperBound ?? 0 ],
               backgroundColor: 'rgba(0, 0, 0, 0.3)',
               borderColor: 'rgba(0, 0, 0, 0.5)',
               borderWidth: 1,
               borderDash: [ 5, 5 ],
               fill: false,
           },
           {
               label: 'Lower Bound',
               data: [ ...sortedSales.map( () => null ), forecast?.lowerBound ?? 0 ],
               backgroundColor: 'rgba(0, 0, 0, 0.3)',
               borderColor: 'rgba(0, 0, 0, 0.5)',
               borderWidth: 1,
               borderDash: [ 5, 5 ],
               fill: false,
           },
       ],
   };

   const chartOptions = {
       plugins: {
           tooltip: {
               callbacks: {
                   label: ( tooltipItem ) => {
                       const sale = sortedSales[ tooltipItem.dataIndex ] || {};
                       return `Title: ${ sale.title || 'Forecasted' }\nCustomer: ${ sale.customer || 'N/A' }\nAmount: ${ tooltipItem.raw }`;
                   },
               },
           },
       },
       scales: {
           x: {
               stacked: false,
               grid: {
                   display: true,
                   color: 'rgba(0, 0, 0, 0.1)',
               },
               categoryPercentage: 0.6,
               barPercentage: 1.0,
           },
           y: {
               beginAtZero: true,
               grid: {
                   display: true,
                   color: 'rgba(0, 0, 0, 0.1)',
               },
           },
       },
   };

   const handleConfidenceChange = ( event ) => {
       setConfidence( parseFloat( event.target.value ) );
   };

   return (
       <div className="visualizer-container">
           <div className="chart-container">
               <div style={ { marginBottom: '20px' } }>
                   <button className="chart-button" onClick={ () => setChartType( 'line' ) }>Line Chart</button>
                   <button className="chart-button" onClick={ () => setChartType( 'bar' ) }>Bar Chart</button>
               </div>
               { chartType === 'line' ? <Line data={ chartData } options={ chartOptions } /> : <Bar data={ chartData } options={ chartOptions } /> }
           </div>
           <div className="confidence-container">
               <ConfidenceInterval
                   confidence={ confidence }
                   handleConfidenceChange={ handleConfidenceChange }
               />
           </div>
           <div className="table-container">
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
                   </tbody>
               </table>
           </div>
       </div>
   );
}

export default SalesVisualizer;

