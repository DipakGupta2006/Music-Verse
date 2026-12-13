
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import AppNavbar from "../../components/AppNavbar";
import api from '../../api/axiosInstance';

const Liked = () => {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [songs, setSongs] = useState([]);

    const [loading, setLoading] = useState(true);

    // Get Logged-in User
    useEffect(() => {

        const getUser = async () => {

            try {
                const response = await api.get("/auth/me");

                setUser(response.data.user);
            }
            catch (error) {

                if (error.response?.status === 401) {
                    navigate("/login", { replace: true });
                }
                else {
                    console.log(error.response?.data);
                }
            }
        };

        getUser();

    }, []);

    // Get All Liked Songs
    useEffect(() => {

        const getData = async () => {

            try {
                const response = await api.get("/songs/liked");

                console.log(response.data);

                setSongs(response.data.songs);
            }
            catch (error) {
                console.error(error.response?.data || error.message);
            }
            finally {
                setLoading(false);
            }
        };

        getData();

    }, []);

    // Toggle Like / Unlike
    const handleLike = async (id) => {

        try {
            const response = await api.post(`/songs/${id}/like`);

            console.log(response.data);

            // Remove song from liked list after unlike
            if (!response.data.isLiked) {

                setSongs((prevSongs) =>
                    prevSongs.filter((song) => song._id !== id)
                );

            }
        }
        catch (error) {

            console.log("Full Error:", error);
            console.log("Error Message:", error.message);
            console.log("Backend Error:", error.response?.data);
            console.log("Status Code:", error.response?.status);

        }
    };

    // Loading Screen
    if (loading) {
        return <h2>Loading liked songs...</h2>;
    }

    // If User Not Found
    if (!user) {
        return null;
    }

    return (

        <div>

            <AppNavbar user={user} />

            {/* User Information */}
            <h1>Welcome, {user.name}</h1>

            <p>Email: {user.email}</p>
            <p>Role: {user.role}</p>

            {/* Liked Songs */}
            <h2>Liked Songs ❤️</h2>

            {songs.length === 0 && <p>No liked songs found</p>}

            <ul>

                {songs.map((song) => (

                    <li
                        key={song._id}
                        style={{ marginBottom: "30px" }}
                    >

                        {/* Cover Image */}
                        {song.coverUrl ? (

                            <img
                                src={song.coverUrl}
                                alt={song.title}
                                width="150"
                                height="150"
                            />

                        ) : (

                            <div
                                style={{
                                    width: 150,
                                    height: 150,
                                    background: "#444"
                                }}
                            >
                                No cover
                            </div>

                        )}

                        {/* Song Information */}
                        <h3>{song.title}</h3>

                        <p>Artist: {song.artist?.name}</p>
                        <p>Genre: {song.genre}</p>
                        <p>Play count: {song.playCount}</p>

                        {/* Audio Player */}
                        <audio
                            controls
                            src={song.audioUrl}
                        />

                        {/* Unlike Button */}
                        <button
                            onClick={() => handleLike(song._id)}
                            style={{
                                color: "red",
                                fontSize: "20px",
                                cursor: "pointer",
                                border: "none",
                                background: "transparent"
                            }}
                        >
                            ❤️
                        </button>

                    </li>

                ))}

            </ul>

        </div>
    );
};

export default Liked;
