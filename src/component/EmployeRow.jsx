export default function EmployeRow({emp,onDelete}){
    return(
        <tr>
            <td>{emp.name}</td>
            <td>{emp.age}</td>
            <td>{emp.address}</td>
            <td>{emp.dept}</td>
            <td>{emp.salary}</td>
            <td>{emp.married?"Married":"UnMarried"}</td>
            <td>{emp.img && <img src={emp.img} alt="profile" width="60" />}
            
              <span onClick={onDelete} style={{cursor:"pointer", color:"red", fontWeight:"bold",fontSize:"20px",marginLeft:"10px",transition:"0.2s",}}
              onMouseOver={(e)=>(e.target.style.color="darkred")}
              onMouseOut={(e)=> (e.target.style.color="red")}>
                x
              </span>
            </td>
        </tr>
    )
}