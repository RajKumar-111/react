import React, { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'

function Products() {
  var [products]= useState([{id:1, name: 'apple'},{id:2,name:'banana'},
    {id:3,name:'grape'},{id:4,name:'papaya'}])

  return (
    <div className='products-div'>
      {
        products.map((product)=>{
          return <Link state={product} key={product.id} to={`/products/${product.id}`}>{product.name}</Link>
        })
      }

      <Outlet context={products}/>
      
      
      {/* <Link to='/products/1'>Apple</Link>
      <Link to='/products/2'>Banana</Link>
      <Link to='/products/3'>Grape</Link> */}
    </div>
  )
}

export default Products
