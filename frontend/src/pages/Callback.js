import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Callback = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const fetchToken = async () => {
            try {
                const res = await fetch("http://localhost:5000/auth/redirect");
                const data = await res.json();

                localStorage.setItem("token", data.token);

                alert("Login successful ✅");
                navigate("/");
            } catch (err) {
                console.error(err);
            }
        };

        fetchToken();
    }, []);

    return <h3>Logging in...</h3>;
};

export default Callback;