import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosInstance';
import AppNavbar from '../../components/AppNavbar';

const Home = () => {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [logoutLoading, setLogoutLoading] = useState(false);

    const [songs, setSongs] = useState([]);
const [likedIds, setLikedIds] = useState([]);

    // Get Logged-in User
    useEffect(() => {

        const getUser = async () => {

            try {
                const response = await api.get("/auth/me");

                setUser(response.data.user);
            }
            catch (error) {

                if (error.response?.status === 401) {
                    navigate("/login");
                }
                else {
                    console.log(error.response?.data);
                }
            }
            finally {
                setLoading(false);
            }
        };

        getUser();

    }, []);

    // Get All Songs
    useEffect(() => {

        const getSong = async () => {

            try {
                const response = await api.get("/songs/");

                console.log(response);
                console.log(response.data.songs);

                setSongs(response.data.songs);
            }
            catch (error) {
                console.log(error);
            }
        };

        getSong();

    }, []);

    // Get Liked Song Ids
useEffect(() => {

    const getLikedIds = async () => {

        try {
            const response = await api.get("/songs/liked");

            setLikedIds(response.data.songs.map((song) => song._id));
        }
        catch (error) {
            console.log(error.response?.data);
        }
    };

    getLikedIds();

}, []);

    // Logout Handler
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLogoutLoading(true);

            const response = await api.post("/auth/logout");

            console.log(response.data.message);

            setUser(null);

            navigate("/login");

        }
        catch (error) {
            console.log(error.response?.data);
        }
        finally {
            setLogoutLoading(false);
        }
    };

    // Like Handler
// Like Handler
const handleLike = async (id) => {

    try {
        const response = await api.post(`/songs/${id}/like`);

        if (response.data.isLiked) {
            setLikedIds((prev) => [...prev, id]);
        }
        else {
            setLikedIds((prev) => prev.filter((x) => x !== id));
        }
    }
    catch (error) {
        console.log(error.response?.data);
    }
};

    // Loading Screen
    if (loading) {
        return <h2>Loading...</h2>;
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

            {/* Logout */}
            <form onSubmit={handleSubmit}>

                <button type="submit" disabled={logoutLoading}>
                    {logoutLoading ? "Logging out..." : "Logout"}
                </button>

            </form>

            {/* All Songs */}
            <h2>All Songs</h2>

            {songs.length === 0 && <p>No songs found</p>}

            <ul>

                {songs.map((song) => (

                    <li key={song._id} style={{ marginBottom: "30px" }}>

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
                        <p>Artist ID: {song.artist?._id}</p>
                        <p>Genre: {song.genre}</p>
                        <p>Play count: {song.playCount}</p>
                        <p>Status: {song.status}</p>

                        <p>
                            Created: {new Date(song.createdAt).toLocaleString()}
                        </p>

                        <p>
                            Updated: {new Date(song.updatedAt).toLocaleString()}
                        </p>

                        <p>Song ID: {song._id}</p>
                        <p>Audio URL: {song.audioUrl}</p>
                        <p>Audio File ID: {song.audioFileId}</p>
                        <p>Cover URL: {song.coverUrl || "none"}</p>
                        <p>Cover File ID: {song.coverFileId || "none"}</p>

                        {/* Audio Player */}
                        <audio controls src={song.audioUrl}></audio>

                        {/* Like Button */}
                        {/* Like Button */}
<button
    onClick={() => handleLike(song._id)}
    style={{
        fontSize: "22px",
        cursor: "pointer",
        border: "none",
        background: "transparent",
        marginTop: "10px"
    }}
>
    {likedIds.includes(song._id) ? "❤️" : "🤍"}
</button>

                    </li>

                ))}

            </ul>

        </div>
    );
};

export default Home;
