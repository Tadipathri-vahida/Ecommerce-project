import React from 'react'
import Nav from '../components/Nav'
import { useState,useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
const Products_details = () => {
 const {id}=useParams()
 const [product,setProduct]=useState({})
 useEffect(()=>{
   axios.get(`http://localhost:3000/products/${id}`)
   .then(x=>{setProduct(x.data)})
   .catch(err=>console.log(err))
 },[])
 const navigate=useNavigate()
 function billing_navigate(id){
     navigate(`/billing/${id}`)
 }
  return (
    <>
    <Nav/>
    <div className='f'>
        <img src={product.image} height={"300px"}/>
        <h2>Name:{product.name}</h2>
        <h2>Price:{product.price}</h2>
        <h2>About:{product.description}</h2>
        <h2>Ratings⭐:{product.ratings}</h2>
        <button onClick={()=>{billing_navigate(product.id)}}>buy</button>
    </div>
    </>
  )
}

export default Products_details