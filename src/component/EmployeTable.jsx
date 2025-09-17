import EmployeRow from "./EmployeRow"
export default function EmployeTable({data,onDelete}) {
    if (data.length === 0) {
        return <p>No employees added yet.</p>
    }
    return (
        <table border="1" cellPadding="8" style={{ width: "100%", marginTop: 20 }}>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Address</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>Marital Status</th>
                    <th>Profile Photo</th>
                </tr>
            </thead>
            <tbody>
                {data.map((emp, index) => (
                    <EmployeRow key={index} emp={emp} onDelete={()=> onDelete(index)} />
                ))}
            </tbody>
        </table>
    )
}