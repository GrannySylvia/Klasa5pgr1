import React, {useEffect, useState} from 'react';

const Zegar = () => {
    const [czas, setCzas] = useState(new Date().toLocaleTimeString)
    useEffect(() => {
        setCzas(new Date().toLocaleTimeString)
        const  timer = setInterval()
        console.log("Zegar Dodany")
    }, []);
    return (
        <div>

        </div>
    );
};

export default Zegar;