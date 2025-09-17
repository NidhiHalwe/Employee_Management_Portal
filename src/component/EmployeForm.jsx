import { useState } from "react"

export default function EmployeForm({ onAdd }) {
    const [form, setForm] = useState({
        name: "",
        age: "",
        address: "",
        dept: "",
        salary: "",
        married: false,
        img: "",
    });
    const [err, setErr] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        if (type === "checkbox") {
            setForm({ ...form, [name]: checked });
        }
        else if (type === "file") {
            const file = files[0];
            if (file) {
                const preview = URL.createObjectURL(file);
                setForm({ ...form, img: preview });
            }
        } else {
            setForm({ ...form, [name]: value });
        }
    }

    const valid = () => {
        const newerr = {};
        if (!form.name) newerr.name = "Name required";
        if (!form.age) newerr.age = "Age is required";
        if (!form.address) newerr.address = "Address is required";
        if (!form.dept || form.dept === "select") newerr.dept = "Select a department";
        if (!form.salary) newerr.salary = "Salary is required";
        if (!form.img) newerr.img = "Profile photo is required";

        setErr(newerr);
        return Object.keys(newerr).length === 0;
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!valid()) {
            return;
        }
        onAdd(form);
        setForm({
            name: "",
            age: "",
            address: "",
            dept: "",
            salary: "",
            married: false,
            img: "",
        });
        setErr({});
    };
    return (
        <div style={{textAlign:"center", marginBottom:"20px"}}>
            <form onSubmit={handleSubmit}>

                <label htmlFor="">Name</label>
                <input type="text" id="name" name="name" value={form.name} placeholder="Enter your Name" onChange={handleChange} />
                {err.name && <span style={{ color: "red" }}>{err.name}</span>}
                <br />
                <label htmlFor="">Age</label>
                <input type="number" id="age" name="age" value={form.age} placeholder="Enter your Age" onChange={handleChange} />
                {err.age && <span style={{ color: "red" }}>{err.age}</span>}
                <br />
                <label htmlFor="">Address</label>
                <input type="text" id="address" name="address" value={form.address} placeholder="Enter your Address" onChange={handleChange} />
                {err.address && <span style={{ color: "red" }}>{err.address}</span>}
                <br />
                <label htmlFor="">Department</label>
                <select name="dept" id="dept" value={form.dept} onChange={handleChange}>
                    <option value="">Select</option>
                    <option value="it">IT</option>
                    <option value="sales">Sales</option>
                    <option value="finance">Finance</option>
                    <option value="hr">HR</option>
                </select>
                {err.dept && <span style={{ color: "red" }}>{err.dept}</span>}
                <br />
                <label htmlFor="">Salary</label>
                <input type="text" name="salary" id="salary" value={form.salary} placeholder="Enter your salary" onChange={handleChange} />
                {err.salary && <span style={{ color: "red" }}>{err.salary}</span>}
                <br />
                <label htmlFor="">Marital State</label>
                <input type="checkbox" name="married" checked={form.married} onChange={handleChange} />
                <span>{form.married ? "Married" : "UnMarried"}</span>
                <br />
                <label htmlFor="">Profile photo</label>
                <input type="file" accept="image/*" onChange={handleChange} /><br />
                {form.img && <img src={form.img} alt="preview" width="80" />}
                {err.img && <span style={{ color: "red" }}>{err.img}</span>}
<br />
                <button type="submit">Add Employee</button>
            </form>
        </div>
    )
}