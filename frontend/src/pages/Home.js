import React from "react";

const Home = () => {
    const login = () => {
        window.location.href = "http://localhost:5000/auth/login";
    };

    const approve = () => {
        window.location.href = "http://localhost:5000/auth/approval";
    };

    return (
        <div style={{ padding: "40px" }}>
            <h2>IAM System</h2>

            <button onClick={login}>Login (MFA)</button>
            <br /><br />

            <button onClick={approve}>Approve Task (Re-auth)</button>
        </div>
    );
};

export default Home;