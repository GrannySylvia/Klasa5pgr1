import React, {useEffect, useState} from 'react';

const Powitanie = () => {
    const [teskt, setTekst] = useState("")
    useEffect(() => {
        console.log("Komponent został wyrenderowany")
    }, []);
    return (
        <div>
            <h3>powitanie {tekst}</h3>
        </div>
    );
};

export default Powitanie;