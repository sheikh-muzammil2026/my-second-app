import React, { useState } from 'react';

const Desh = ({country, handleVisitedDeshs}) => {
    const [visited, setVisited] = useState(false);
    
    const handleVisited = () => {
        setVisited(!visited);
       handleVisitedDeshs(country)
       
    }
    return (
        <div className={`card ${visited && 'country'}` }>
             <img src={country.flags.flags.png} alt="" />
            <p>Name: {country.name.common}</p>
            <button onClick={handleVisited} className='btn-primary'>{visited ? "Visited" : "Not visited"}</button>
        </div>
    );
};

export default Desh;