import { useState, useEffect } from 'react';
import { portfolioService } from '../services/portfolioService';

export const usePortfolio = (featuredOnly = false) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPortfolio = async () => {
            try {
                setLoading(true);
                const items = featuredOnly 
                    ? await portfolioService.getFeatured() 
                    : await portfolioService.getAll();
                setData(items);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchPortfolio();
    }, [featuredOnly]);

    return { data, loading, error };
};
