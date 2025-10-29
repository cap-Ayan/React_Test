import { useEffect } from "react";

import { createContext, useContext, useState } from "react";
const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [products, setProducts] = useState(null);

    useEffect(() => {
        // Simulate fetching user data
       try {
         const fetchUser = async () => {
            const response = await fetch("https://dummyjson.com/products");
            const data = await response.json();
            console.log("Fetched user data:", data);
            setProducts(data.products);
            console.log("User state updated:", data.products);
        };

        fetchUser();
       } catch (error) {
         console.error("Error fetching user data:", error.message);
       }
    }, []);

    return (
        <UserContext.Provider value={{ products, setProducts }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    return useContext(UserContext);
};