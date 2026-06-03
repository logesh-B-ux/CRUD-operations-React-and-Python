import React, { useEffect, useState } from 'react'
import axios from 'axios';

function Assetmaster() {

  const[asset,setAsset]=useState({
    asset_dept:"",
    asset_cat:"",
    brand:"",
    model:"",
    ip:"",
    cpu:"",
    memory:"",
    harddisk:"",
    asset_user:""
  });
  const[getasset,setGetasset]=useState([])

  useEffect(()=>{
    fetchasset()
  },[])

  const fetchasset=()=>{
     axios.get("http://127.0.0.1:5000/getasset")
     .then(res=>{
        setGetasset(res.data)
        console.log(res.data);
     })
     .catch(err=>console.log(err))
  }

  const addasset=()=>{
     axios.post("http://127.0.0.1:5000/addasset",asset)
     .then(()=>{
         setAsset({
            asset_dept:"",
            asset_cat:"",
            brand:"",
            model:"",
            ip:"",
            cpu:"",
            memory:"",
            harddisk:"",
            asset_user:""
         });
         alert("Added");
         fetchasset()
     })
     .catch(err=>console.log(err))
  }

  const handlechange=(e)=>{
     const{name,value}=e.target;
     setAsset({...asset,[name]:value})
  }

  return (
    <div>
        <div className='container'>
            <h1>Asset Master</h1>
            <div>
                <label>Asset Department</label>
                <input type="text" name='asset_dept' value={asset.asset_dept} onChange={handlechange}/>
                <label>Asset Category</label>
                <input type="text" name='asset_cat' value={asset.asset_cat} onChange={handlechange}/>
                <label>Brand</label>
                <input type="text" name='brand' value={asset.brand} onChange={handlechange}/>
                <label>Model</label>
                <input type="text" name='model' value={asset.model} onChange={handlechange}/>
                <label>IP Address</label>
                <input type="text" name='ip' value={asset.ip} onChange={handlechange}/>
                <label>CPU</label>
                <input type="text" name='cpu' value={asset.cpu} onChange={handlechange}/>
                <label>Memory</label>
                <input type="text" name='memory' value={asset.memory} onChange={handlechange}/>
                <label>Hard Disk</label>
                <input type="text" name='harddisk' value={asset.harddisk} onChange={handlechange}/>
                <label>Asset User</label>
                <input type="text" name='asset_user' value={asset.asset_user} onChange={handlechange}/>
                <button onClick={addasset}>Add Asset</button>
            </div>
        </div>
    </div>
  )
}

export default Assetmaster