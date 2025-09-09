import React, { useState } from 'react';
import { MettingContext } from './MettingContext';

export default function ContextChild({ children }) {
    const [formData, setFormData] = useState([]);

    function handleValue(newEvent) {
        setFormData([...formData,newEvent]);
    }

    return (
        <MettingContext.Provider value={{ handleValue, formData }}>
            {children}
        </MettingContext.Provider>
    );
}
