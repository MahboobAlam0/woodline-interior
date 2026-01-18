import { useState, useEffect } from 'react';
import { servicesService } from '../services/servicesService';

export const useServices = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                setLoading(true);
                const items = await servicesService.getAll();
                setData(items);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    return { data, loading, error };
};
