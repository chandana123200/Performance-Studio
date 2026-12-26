import "../../styles/RecentExecutions.css";
function RecentExecutions() {
    return (
        <div className="recent-executions">
            <h2>Recent Executions</h2>

            <table>
                <thead>
                    <tr>
                        <th>Project Name</th>
                        <th>Test Name</th>
                        <th>Status</th>
                        <th>Executed At</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td colSpan={4}>
                            No recent executions found
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export default RecentExecutions;