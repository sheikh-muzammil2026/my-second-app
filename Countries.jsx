import React, { use, useState } from 'react';
import Country from './country';

const Countries = ({countriesPromises}) => {
    const countriesData = use(countriesPromises);
    //  console.log(countriesData);
    const countries = countriesData.countries;
        const [visitedCountries, setVisitedCounties] = useState([]);
    const handleVisitedCounties = (country) => {
        console.log("clicked.", country);
        
        const newVisitedCountries = [...visitedCountries, country];
        setVisitedCounties(newVisitedCountries);
    }
   
       
//  console.log(visitedCountries);
    
    return (
        <div className='container'>
            <h1>Muzammil on the Go</h1>
            <h3>Total visited: {visitedCountries.length} countries</h3>
          <ol>
            {
                visitedCountries.map(country => <li key={country.cca3.cca3}>  {country.name.common}</li>)
            }
          </ol>
           <div className='countries'>
             {
               countries.map(country => 
               <Country 
              
               handleVisitedCounties={handleVisitedCounties}
                key={country.cca3.cca3} country={country}>
                </Country>)
            }
           </div>
        </div>
    )
};

export default Countries;