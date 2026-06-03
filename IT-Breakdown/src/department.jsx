import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Department() {

    const[dept,setDept]=useState({
        dept_id:"",
        dept_name:"",
        dept_code:"",
        dept_created:"",
        dept_modified:""
    })

    const[department,setDepartment]=useState([]);

    const[editid,setEditid]=useState(null);

    const handlechange=(e)=>{
          const{name,value}=e.target;
          setDept({...dept,[name]:value});

    }

    const handleid=(e)=>{
        const selectedid=e.target.value;
        const selecteddept=department.find((d)=>d.Dept_id==selectedid);

        setDept({...dept,dept_id:selectedid,dept_name:selecteddept?selecteddept.Dept_name:""});
    }

    useEffect(()=>{
        fetchdept();
    },[]);

    const fetchdept =()=>{
        axios.get("http://127.0.0.1:5000/department")
        .then((res)=>{
            console.log(res.data);
            setDepartment(res.data)})
        .catch(err=>console.log(err));
    }

    function adddept(){
        axios.post("http://127.0.0.1:5000/adddept",dept)
        .then((res)=>{fetchdept();alert("added");
           setDept({
            dept_id:"",
            dept_name:"",
            dept_code:"",
            dept_created:"",
            dept_modified:""
           }) 
        })
        .catch(err=>console.log(err))
    }

    function handleedit(dept){
        setDept({
            dept_id:dept. Dept_id,
            dept_name:dept. Dept_name,
            dept_code:dept. Dept_code,
            dept_created:dept. Dept_created,
            dept_modified:dept. Dept_modified
           });
           
        setEditid(dept. Dept_id);
    }

    function updatedept(){
        axios.put(`http://127.0.0.1:5000/updatedept/${editid}`,dept)
        .then(()=>{
            setEditid(null);
            setDept({
                dept_id:"",
                dept_name:"",
                dept_code:"",
                dept_created:"",
                dept_modified:""
           }) 
           fetchdept()
        })
        .catch(err=>console.log(err));
    }

    function handledelete(id){
        axios.delete(`http://127.0.0.1:5000/deletedept/${id}`)
        .then(()=>{
            fetchdept()
            alert("Deleted");
        })
        .catch(err=>console.log(err));
    }



  return (
    <div>
        <div className='container'>
            <h1>Department</h1>
            <div>
               <label>Department Id</label>
               <input type="text" value={dept.dept_id} name='dept_id' onChange={handlechange}/>

               <label>Department Name</label>
               <input type="text" value={dept.dept_name} name='dept_name' onChange={handlechange}/>

               <label>Department Code</label>
               <input type="text" value={dept.dept_code} name='dept_code' onChange={handlechange}/>

               <label >Department Created</label>
               <input type="date" value={dept.dept_created} name='dept_created' onChange={handlechange}/>

               <label >Department Modified</label>
               <input type="date" value={dept.dept_modified} name='dept_modified' onChange={handlechange}/>

               <button onClick={editid?updatedept:adddept}>Add Dept</button>
            </div>
        </div>
        <div>
            <table className='table-box' border='1'>
                <thead>
                    <tr>
                        <th>Department Id</th>
                        <th>Department Name</th>
                        <th>Department Code</th>
                        <th>Department Created</th>
                        <th>Department Modified</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {department.map((dept,index)=>(
                        <tr key={index}>
                            <td>{dept.Dept_id}</td>
                            <td>{dept.Dept_name}</td>
                            <td>{dept.Dept_code}</td>
                            <td>{dept.Dept_created}</td>
                            <td>{dept.Dept_modified}</td>
                            <td>
                                <button onClick={()=>handleedit(dept)}>Edit</button>
                                <button onClick={()=>handledelete(dept.Dept_id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default Department