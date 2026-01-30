import React from 'react';
import './ConfidenceInterval.css';

function ConfidenceInterval ( { confidence, handleConfidenceChange } ) {

   const zScoreToConfidencePercentage = ( z ) => {
       return ( 1 - 2 * ( 1 - cumulativeDistributionFunction( z ) ) ) * 100;
   };

   const cumulativeDistributionFunction = ( z ) => {
       const t = 1 / ( 1 + 0.2316419 * Math.abs( z ) );
       const d = 0.3989423 * Math.exp( -z * z / 2 );
       const probability = d * t * ( 0.3193815 + t * ( -0.3565638 + t * ( 1.781478 + t * ( -1.821256 + t * 1.330274 ) ) ) );
       return z > 0 ? 1 - probability : probability;
   };

   const confidencePercentage = zScoreToConfidencePercentage( confidence ).toFixed( 1 );

   return (
       <div className="confidence-interval-container">
           <label>
               Forecast Confidence Level:
               <input
                   type="range"
                   min="1"
                   max="3"
                   step="0.01"
                   value={ confidence }
                   onChange={ handleConfidenceChange }
               />
               <span>{ confidencePercentage }%</span>
           </label>
       </div>
   );
}

export default ConfidenceInterval;
