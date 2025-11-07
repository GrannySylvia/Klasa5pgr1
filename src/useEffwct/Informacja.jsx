import React, {useEffect} from 'react';

const Informacja = ({wiadomosc}) => {
    useEffect(() => {
        console.log("Treść wiadomości" + wiadomosc)
    }, [wiadomosc]);
    return (
        <div>

        </div>
    );
};

export default Informacja;