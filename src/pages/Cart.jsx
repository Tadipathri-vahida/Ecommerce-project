import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import Nav from '../components/Nav'
const Cart = () => {
    const [product,setProduct]=useState([])
    useEffect(()=>{
        axios.get("http://localhost:3000/orders")
        .then((x)=>{setProduct(x.data)})
        .catch((err)=>{console.log(err)})
    },[])
  return (
    <>
    <Nav/>
    <div className='d'>
    {product.map((x)=>{
        return <div>
            <img src={x.productimage} height={"200px"}/>
            <h1>Name:{x.productname}</h1>
            <h1>Price:{x.productprice}</h1>
            <h1>Quantity:{x.productquantity}</h1>
            <h1>Date:{x.date}</h1>
        </div>
    })
}
</div>

    </>
  )
}

export default Cart