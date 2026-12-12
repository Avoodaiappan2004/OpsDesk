
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";

function CreateIssue() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await API.post("/issues", {
                title,
                description,
                priority
            });

            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to create issue");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>Report an Issue</h1>
                <p>Describe the technical problem</p>

                {error && <p className="error-message">{error}</p>}

                <label>Issue Title</label>
                <input
                    type="text"
                    placeholder="Enter issue title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <label>Description</label>
                <textarea
                    placeholder="Explain the issue..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    rows="5"
                />

                <label>Priority</label>
                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <button type="submit" disabled={loading}>
                    {loading ? "Submitting..." : "Create Issue"}
                </button>

                <Link to="/dashboard">Back to Dashboard</Link>
            </form>
        </div>
    );
}

export default CreateIssue;
