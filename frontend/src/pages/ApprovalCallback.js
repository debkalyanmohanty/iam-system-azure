import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ApprovalCallback = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const fetchToken = async () => {
            try {
                const res = await fetch("http://localhost:5000/auth/approval/redirect");
                const data = await res.json();

                localStorage.setItem("approvalToken", data.token);

                alert("Approval auth successful ✅");
                navigate("/");
            } catch (err) {
                console.error(err);
            }
        };

        fetchToken();
    }, []);

    return <h3>Re-authenticating...</h3>;
};

export default ApprovalCallback;