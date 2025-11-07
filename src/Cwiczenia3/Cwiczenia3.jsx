import React, {useState} from 'react';

const Cwiczenia3 = () => {
    const [dane, setDane] = useState([]);
    const [user, setUser] = useState({imie: "Anna", wiek:20})
    const [on, setOn] = useState(false)
    function dodajDane(){
        setDane(...dane, "Nowa wartość");
    }
    function zmienWiek(){
        setUser({...user, wiek: user.wiek + 1})
    }
    return (
        <div>
            <button onClick={zmienWiek}>
                Dodaj 1 rok
            </button>
            <p>{user.imie} {user.wiek}</p>
            <button onClick={() => setOn(!on)}>
                {on ? "Włączony" : "Wyłaczony"}
            </button>
            <button onClick={dodajDane}>
                Dodaj dane
            </button>
            <ul>
                {dane.map((dane, index) => <li>{index}.{dane}</li>)}
            </ul>
        </div>
    );
};

export default Cwiczenia3;