import React, { useEffect, useState } from 'react'
import axios from "axios";

function Users() {

  const[formdata,setFormdata]=useState({
    username:"",
    password:"",
    dept:"",
    email:"",
    rights:""
  });

  const[users,setUsers]=useState([])
  const[editid,setEditid]=useState(null)


  useEffect(()=>{
      fetchuser();
  },[])

  const fetchuser=()=>{
     axios.get("http://127.0.0.1:5000/users")
    .then(res=>{
        setUsers(res.data);
    })
    .catch(err=>console.log(err));
  }

  const handlechange=(e)=>{
   const{name,value}=e.target;
   setFormdata({...formdata,[name]:value});
  }

  function adduser(){
    axios.post("http://127.0.0.1:5000/users",formdata)
    .then(res=>{alert("user added");
        setFormdata({
            username:"",
            password:"",
            dept:"",
            email:"",
            rights:"" 
        });
        fetchuser();
    })
    .catch(err=>console.log(err));
  }

  function handleedit(user){
    setFormdata({
        username:user.User_name,
        password:user.User_pwd,
        dept:user.User_dept,
        email:user.User_email,
        rights:user.User_rights
    });
    setEditid(user.User_id);
  }

  function updateuser(){
    axios.put(`http://127.0.0.1:5000/update/${editid}`,formdata)
    .then(res=>{
       setEditid(null);
       setFormdata({
            username:"",
            password:"",
            dept:"",
            email:"",
            rights:"" 
        });
    })
    .catch(err=>console.log(err));
  }

  
  function handledelete(id){
    axios.delete(`http://127.0.0.1:5000/delete/${id}`)
    .then(res=>{
        alert("deleted");
    })
    .catch(err=>console.log(err));
  }

  return (
    <div >
        <div className='container'>
            <h1>User Management</h1>
            <div className='form-box'>
                <label>UserName</label>
                <input type="text" placeholder='Username' name='username' value={formdata.username} onChange={handlechange} required/>
                <label>Password</label>
                
                <input type="password" placeholder='Password' name='password' value={formdata.password}  onChange={handlechange} required />
                <label>Dept</label>
                <select name="dept" value={formdata.dept}  onChange={handlechange}>
                    <option value="">Select</option>
                    <option value="IT">IT</option>
                    <option value="Electrical">Electrical</option>
                    <option value="Mechanical">Mechanical</option>
                </select>
           
                <label>User Email</label>
                <input type="email" placeholder='Email Id' name='email' value={formdata.email} onChange={handlechange} required/>
                <div className='checkbox'>
                <h3>User Rights</h3>
                <label className='rights'>
                    <input type="radio" name='rights' value="U"  onChange={handlechange} />U
                    
                </label>
                <label  className='rights'> 
                    <input type="radio" name='rights' value="A"  onChange={handlechange} />A
                   
                </label>
                <label  className='rights'>
                    <input type="radio" name='rights' value="M"  onChange={handlechange} />M
                    
                </label>
                </div>
                <br /><br />
                <button onClick={editid ? updateuser:adduser}>{editid ? "Update":"Add user"}</button>
            </div>
            
        </div>
        <div className='table-box'>
            <table border='1'>
                <thead>
                    <tr>
                        <th>User ID</th>
                        <th>User Name</th>
                        <th>Dept</th>
                        <th>Email</th>
                        <th>User Rights</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user,index)=>(
                        <tr key={index}>
                            <td>{user.User_id}</td>
                            <td>{user.User_name}</td>
                            <td>{user.User_dept}</td>
                            <td>{user.User_email}</td>
                            <td>{user.User_rights}</td>
                            <td>
                                <button onClick={()=>handleedit(user)}>Edit</button>
                                <button onClick={()=>handledelete(user.User_id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default Users