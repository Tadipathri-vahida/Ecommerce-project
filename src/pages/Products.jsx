import React from 'react'
import Nav from '../components/Nav'
import { useEffect,useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
const Products = () => {
   const {id}=useParams()
    const [products,setProducts]=useState([])
    useEffect(()=>{
      axios.get("http://localhost:3000/products")
      .then(x=>setProducts(x.data))
      .catch(err=>console.log(err))
    },[])
    const navigate=useNavigate()
    function products_navigate(id){
      navigate(`/product_details/${id}`)
    }
    
  return (
    <>
    <Nav/>
        <h1 className='product'>Products</h1>
        <div className='d'>
        {products.map((x)=>{
          return <div>
            <img src={x.image} alt="" height={"200px"}/>
            <h3>{x.name}</h3>
            <button onClick={(id)=>{products_navigate(x.id)}}>View product</button>
          </div>
        })}
        </div>
    </>
  )
}

export default Products