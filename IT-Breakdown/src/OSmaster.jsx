import axios from 'axios';
import React, { useEffect, useState } from 'react'

function OSmaster() {

    const[osmaster,setOsmaster]=useState({
        os_id:"",
        os_type:"",
        os_flavour:"",
        os_version:""

    })
    const[oslist,setOslist]=useState([]);
    const[editid,setEditid]=useState(null);

    const handlechange=(e)=>{
        const{name,value}=e.target
        setOsmaster({...osmaster,[name]:value});
    
    }

    useEffect(()=>{
        fetchos()
    },[])

    const fetchos=()=>{
        axios.get("http://127.0.0.1:5000/getos")
        .then((res)=>{
            console.log(res.data);
            setOslist(res.data);
        })
        .catch(err=>console.log(err));
    }

    function addos(){
        axios.post("http://127.0.0.1:5000/addos",osmaster)
        .then(()=>{
            setOsmaster({
                os_id:"",
                os_type:"",
                os_flavour:"",
                os_version:""

            })
            fetchos()
            alert("Added");
        })
        .catch(err=>console.log(err));
    }

    function handleedit(os){
        setOsmaster({
            os_id:os.OS_id,
            os_type:os.OS_type,
            os_flavour:os.OS_flavour,
            os_version:os.OS_version
        })
        setEditid(os.OS_id)
    }

    function updateos(){
        axios.put(`http://127.0.0.1:5000/updateos/${editid}`,osmaster)
        .then(()=>{
             setOsmaster({
                os_id:"",
                os_type:"",
                os_flavour:"",
                os_version:""

            })
            setEditid(null);
            fetchos()
            alert("Updated");
        })
        .catch(err=>console.log(err));
    }

    function handledelete(id){
        axios.delete(`http://127.0.0.1:5000/deleteos/${id}`)
        .then(()=>{
            fetchos()
            alert("Deleted");
        })
        .catch(err=>console.log(err));
    }


  return (
    <div>
        <div className='container'>
            <h1>OS Master</h1>
            <div>
                <label>OS ID</label>
                <input type="text" name='os_id' value={osmaster.os_id} onChange={handlechange}/>
                <label>OS Type</label>
                <select name="os_type" id="" onChange={handlechange}>
                    <option value="">Select OS type</option>
                    <option value="Server">Server</option>
                    <option value="Client">Client</option>
                </select>
                <label>OS Flavour</label>
                <select name="os_flavour" id="" onChange={handlechange}>
                    <option value="">Select Flavour</option>
                    <option value="Windows">Windows</option>
                    <option value="MAC">MAC</option>
                    <option value="Linux">Linux</option>
                </select>
                <label>OS Version</label>
                <input type="text" name='os_version' value={osmaster.os_version} onChange={handlechange} />
                <button onClick={editid?updateos:addos}>Add OS</button>
            </div>
        </div>
        <div>
            <table>
                <thead>
                    <tr>
                        <th>OS ID</th>
                        <th>OS Type</th>
                        <th>OS Flavour</th>
                        <th>OS Version</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {oslist.map((os,index)=>(
                        <tr key={index}>
                            <td>{os.OS_id}</td>
                            <td>{os.OS_type}</td>
                            <td>{os.OS_flavour}</td>
                            <td>{os.OS_version}</td>
                            <td>
                                <button onClick={()=>handleedit(os)}>Edit</button>
                                <button onClick={()=>handledelete(os.OS_id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default OSmaster