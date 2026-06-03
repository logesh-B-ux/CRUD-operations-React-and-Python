import axios from 'axios';
import React, { useEffect, useState } from 'react'

function category() {
  
    const[category,setCategory]=useState({
        cat_dept:"",
        cat_dept_code:"",
        cat_code:"",
        cat_name:""

    });

    const[cat,setCat]=useState([]);
    const[editid,setEditid]=useState(null);


    const handlechange=(e)=>{
        const{name,value}=e.target;
        setCategory({...category,[name]:value});
    }

    useEffect(()=>{
        fetchcat()
    },[])

    function fetchcat(){
        axios.get("http://127.0.0.1:5000/getcategory")
        .then((res)=>{
            console.log(res.data);
            setCat(res.data);
        })
        .catch(err=>console.log(err));
    }

    function addcat(){
        axios.post("http://127.0.0.1:5000/addcategory",category)
        .then(()=>{
            setCategory({
                cat_dept:"",
                cat_dept_code:"",
                cat_code:"",
                cat_name:""

            });
            fetchcat()
            alert("Added");
        })
        .catch(err=>console.log(err));
    }

    const handleEdit=(cat)=>{
       setCategory({
            cat_dept:cat.Cat_dept,
            cat_dept_code:cat.Cat_dept_code,
            cat_code:cat.Cat_code,
            cat_name:cat.Cat_name

         }); 
        setEditid(cat.Cat_id)
    }


    const updatecat=(id)=>{
        axios.put(`http://127.0.0.1:5000/updatecat/${editid}`,category)
        .then(()=>{
            setEditid(null);
            setCategory({
                cat_dept:"",
                cat_dept_code:"",
                cat_code:"",
                cat_name:""

            });
            fetchcat()
        })
        .catch(err=>console.log(err));
    }

    const handleDelete=(id)=>{
        axios.delete(`http://127.0.0.1:5000/deletecat/${id}`)
        .then(()=>{
            fetchcat()
            alert("Deleted")
        })
        .catch(err=>console.log(err));
    }

  return (
    <div>
        <div className='container'>
            <h1>Category Master</h1>
            <div>
                <label>Category Department</label>
                <input type="text" name='cat_dept' value={category.cat_dept} onChange={handlechange}/>
                <label>Category Dept Code</label>
                <input type="number" name='cat_dept_code' value={category.cat_dept_code} onChange={handlechange}/>
                <label>Category Code</label>
                <input type="number" name='cat_code' value={category.cat_code} onChange={handlechange}/>
                <label>Category Name</label>
                <input type="text" name='cat_name' value={category.cat_name} onChange={handlechange}/>
                <button onClick={editid?updatecat:addcat}>Add Category</button>
            </div>
        </div>
        <div>
            <table>
                <thead>
                    <tr>
                        <th>Category ID</th>
                        <th>Category Department</th>
                        <th>Category Department code</th>
                        <th>Category Code</th>
                        <th>Category Name</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {cat.map((cat,index)=>(
                        <tr key={index}>
                            <td>{cat.Cat_id}</td>
                            <td>{cat.Cat_dept}</td>
                            <td>{cat.Cat_dept_code}</td>
                            <td>{cat.Cat_code}</td>
                            <td>{cat.Cat_name}</td>
                            <td>
                                <button onClick={()=>handleEdit(cat)}>Edit</button>
                                <button onClick={()=>handleDelete(cat.Cat_id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default category