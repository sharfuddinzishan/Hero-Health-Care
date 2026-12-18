import { useState, useEffect } from 'react';
export const useServices = () => {
    const [services, setServices] = useState([]);
    useEffect(() => {
        let url = "./hhcare.json"
        // Admin dashboard theke change kora service thakle setai dekhabe
        const savedServices = localStorage.getItem('hhcServices');
        if (savedServices) {
            setServices(JSON.parse(savedServices));
            return;
        }
        fetch(`${url}`)
            .then(response => response.json())
            .then(data => setServices(data.Services))
    }, [])
    return [services, setServices]
}
