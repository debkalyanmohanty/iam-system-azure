import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000",
});

export const setAuthToken = (token) => {
    if (token) {
        API.defaults.headers.common["Authorization"] = `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImUyN2VmYzUzLWU2MzItNDc4MC1iZTIzLTQyOWJjMGZkZjc1OCIsImVtYWlsIjoiRGViTW9oYW50eUBSZWNrb25QbGF5ei5vbm1pY3Jvc29mdC5jb20iLCJpYXQiOjE3NzQ1OTUxNDgsImV4cCI6MTc3NDU5ODc0OH0.menjeRh8dlBG4Hd2EdBKKFbZj0aicK1vYmETMMsQagI`;
    }
};

export default API;