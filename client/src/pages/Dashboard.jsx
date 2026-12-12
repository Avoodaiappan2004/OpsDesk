
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Dashboard() {
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [employees, setEmployees] = useState([]);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "null");

    useEffect(() => {
        const fetchIssues = async () => {
            try {
                const response = await API.get("/issues");
                setIssues(response.data);
                if (user?.role === "admin") {
                const employeeResponse = await API.get("/issues/employees");
                setEmployees(employeeResponse.data);
            }
            } catch (err) {
                setError(err.response?.data?.message || "Unable to load issues");

                if (err.response?.status === 401) {
                    localStorage.clear();
                    navigate("/");
                }
            } finally {
                setLoading(false);
            }
        };

        if (!localStorage.getItem("token")) {
            navigate("/");
            return;
        }

        fetchIssues();
    }, [navigate]);

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    const openCount = issues.filter(
        issue => issue.status === "Open"
    ).length;

    const progressCount = issues.filter(
        issue => issue.status === "In Progress"
    ).length;

    const resolvedCount = issues.filter(
        issue => issue.status === "Resolved"
    ).length;
    const assignIssue = async (issueId, employeeId) => {
    try {
        await API.put(`/issues/${issueId}/assign`, {
            assignedTo: employeeId
        });

        const response = await API.get("/issues");
        setIssues(response.data);
    } catch (err) {
        alert(err.response?.data?.message || "Assignment failed");
    }
};
const updateStatus = async (issueId, status) => {
    try {
        await API.put(`/issues/${issueId}/status`, { status });

        const response = await API.get("/issues");
        setIssues(response.data);
    } catch (err) {
        alert(err.response?.data?.message || "Status update failed");
    }
};

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <div>
                    <h1>OpsDesk</h1>
                    <p>Issue Management Dashboard</p>
                </div>

                <div>
                    <span>Welcome, {user?.name}</span>
                    <button onClick={logout}>Logout</button>
                </div>
            </header>

            <main className="dashboard-content">
                <h2>Dashboard Overview</h2>
                <button onClick={() => navigate("/create-issue")}>
                    + Create New Issue
                </button>

                <div className="stats-container">
                    <div className="stat-card">
                        <h3>Total Issues</h3>
                        <h2>{issues.length}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Open</h3>
                        <h2>{openCount}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>In Progress</h3>
                        <h2>{progressCount}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Resolved</h3>
                        <h2>{resolvedCount}</h2>
                    </div>
                </div>

                <section className="issues-section">
                    <h2>Recent Issues</h2>

                    {loading && <p>Loading issues...</p>}
                    {error && <p className="error-message">{error}</p>}

                    {!loading && !error && issues.length === 0 && (
                        <p>No issues found.</p>
                    )}

                    {!loading && issues.length > 0 && (
                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Priority</th>
                                        <th>Status</th>
                                        <th>Created By</th>
                                        <th>Assigned To</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {issues.map(issue => (
                                        <tr key={issue._id}>
                                            <td>{issue.title}</td>
                                            <td>{issue.priority}</td>
                                            <td>{issue.status}</td>
                                            <td>{issue.createdBy?.name || "Unknown"}</td>
                                            <td>{issue.assignedTo?.name || "Not Assigned"}</td>
                                            <td>
                                            {user?.role === "admin" && (
                                                <select
                                                    value={issue.assignedTo?._id || ""}
                                                    onChange={(e) => assignIssue(issue._id, e.target.value)}
                                                >
                                                    <option value="">Unassigned</option>

                                                    {employees.map(employee => (
                                                        <option key={employee._id} value={employee._id}>
                                                            {employee.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            )}

                                            {user?.role === "employee" &&
                                                issue.assignedTo?._id === user.id && (
                                                    <select
                                                        value={issue.status}
                                                        onChange={(e) => updateStatus(issue._id, e.target.value)}
                                                    >
                                                        <option value="Open">Open</option>
                                                        <option value="In Progress">In Progress</option>
                                                        <option value="Resolved">Resolved</option>
                                                    </select>
                                                )}
                                        </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default Dashboard;
