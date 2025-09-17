import { useState } from 'react'
import './App.css'
import EmployeForm from './component/EmployeForm'
import EmployeTable from './component/EmployeTable';
function App() {

  const[employee,setEmployee]=useState([]);

  const handleAdd=(emp)=>{
    if (!emp.name && !emp.age && !emp.address && !emp.dept && !emp.salary && !emp.img) {
      return; 
    }
    setEmployee([...employee,emp]);
  }

  const handleDelete=(idx)=>{
    const update =employee.filter((_,indx)=>
      indx!==idx);
    setEmployee(update);
  }
  
  return (
    <div style={{textAlign:"center"}}>
    <h1>Employee Management Portal</h1>

    <EmployeForm onAdd={handleAdd}/>
    <hr />
    <EmployeTable data={employee} onDelete={handleDelete}/>
    </div>
  )
}

export default App
