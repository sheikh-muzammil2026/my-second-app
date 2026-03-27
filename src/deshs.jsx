import React, { use, useState } from 'react';
import Desh from './desh';

const   Deshs = ({deshsPoromise}) => {
    const deshsData = use(deshsPoromise);
    const countries = deshsData.countries;

    const [visitedDesh, setVisitedDesh] = useState([]);

    const handleVisitedDeshs = (country) => {
        const newVisitedDesh = [...visitedDesh,country ];
        setVisitedDesh(newVisitedDesh);
    }
    
    return (
        <div>
            <h1>Nadir on the GO</h1>
            <h4>Total visited countries: {visitedDesh.length} </h4>
            <div className='countries'>
                {
                countries.map(country => <Desh 
                    handleVisitedDeshs={handleVisitedDeshs}
                    key={country.cca3.cca3} 
                    country={country}></Desh>)
            }
            </div>
        </div>
    );
};

export default Deshs;