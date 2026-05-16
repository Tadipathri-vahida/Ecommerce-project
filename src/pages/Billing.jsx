import React from 'react'
import Nav from '../components/Nav'
import { useNavigate,useParams } from 'react-router-dom'
import axios from 'axios'
import { useState,useEffect } from 'react'
import { toast } from 'react-toastify'
const Billing = () => {
   const [name,setName]=useState("")
   const [email,setEmail]=useState("")
   const [phone,setPhone]=useState("")
   const [address,setAddress]=useState("")
   const [product,setProduct]=useState({})
   const [count,setCount]=useState(1)
   const {id}=useParams()
   useEffect(()=>{
     axios.get(`http://localhost:3000/products/${id}`)
     .then(x=>setProduct(x.data))
     .catch(err=>console.log(err))
   },[])
   function add(){
     setCount(count+1)
   }
   function sub(){
    if (count>1){
        setCount(count-1)
    }
   }
   const navigate=useNavigate()
   function placeOrder(e){
      e.preventDefault()
      let order={
        productId:product.id,
        productname:product.name,
        productprice:product.price*count,
        productquantity:count,
        productimage:product.image,
        productratings:product.ratings,
        customer:{
          name:name,
          email:email,
          phone:phone,
          address:address
        },
        date:new Date().toLocaleDateString(),
        status:"pending"
      }
      axios.post("http://localhost:3000/orders",order)
      .then(()=>{
        setName("")
        setEmail("")
        setPhone("")
        setAddress("")
        toast.success("order placed")
        navigate("/products")
      })
      .catch((err)=>{console.log(err)})
    }
  return (
    <>
    <Nav/>
    <div className='g'>
       <div className='j'>
          <img src={product.image} height={"200px"}/>
          <h1>{product.name}</h1>
          <div className='i'>
              <button onClick={add}>+</button>
              <h1>{count}</h1>
              <button onClick={sub}>-</button>
          </div>
         <h1>price:{count*product.price}</h1>
        </div>
      <div className='h'>
        <form action="" onSubmit={placeOrder}>
        <fieldset>
        <label>Name:</label>
         <input type="text" placeholder='enter name' onChange={(e)=>{setName(e.target.value)}}/><br/><br/>
         <label>Mobile:</label>
         <input type="text" placeholder='enter phone number'onChange={(e)=>{setPhone(e.target.value)}}/><br/><br/>
         <label>Email:</label>
         <input type="email" placeholder='enter mail'onChange={(e)=>{setEmail(e.target.value)}}/><br/><br/>
         <label>Address:</label>
         <input type='text' placeholder='enter address'onChange={(e)=>{setAddress(e.target.value)}}/><br/><br/>
         <button>Order</button>
         </fieldset>
        </form>
       </div>
    </div>
    </>
  )
}

export default Billing