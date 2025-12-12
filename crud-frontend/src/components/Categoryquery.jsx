// src/App.jsx
import React, { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

const App = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            const { data, error } = await supabase
                .from('categories')
                .select('*');

            if (error) {
                console.error('Error fetching categories:', error);
            } else {
                setCategories(data);
            }
            setLoading(false);
        };

        fetchCategories();
    }, []);

    return (
        <div>
            <h1>Categories</h1>
            {loading ? (
                <p>Loading...</p>
            ) : (
                <ul>
                    {categories.map((category) => (
                        <li key={category.id}>
                            {category.code} - {category.name}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default App;
