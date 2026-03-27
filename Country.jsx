import React, { useState } from 'react';

const Country = ({country, handleVisitedCounties}) => {
    const [visited, setVisited] = useState(false);
   
    const handle = () =>{
        setVisited(!visited);
       handleVisitedCounties(country);
    }
    return (
        <div className={`card ${visited && 'country'}`}>
            <img src={country.flags.flags.png}></img>
            <p>Name: {country.name.common}</p> 
            <p>region: {country.region.region}</p>
            <p>continents: {country.continents.continents} </p>
            <p>{country.area.area > 300000 ? "Big country" : "Samll country"}</p>
            <button className='btn-primary' onClick={handle}>
                { visited  ? "Visited" : "Not visited"}
            </button>


        </div>
    );
};

export default Country;