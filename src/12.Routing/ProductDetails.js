import React from 'react'
import { useLocation, useOutletContext, useParams } from 'react-router-dom'
// import Products from './Products'
import PageNotFound from './PageNotFound'

function ProductDetails() {
  var {id} = useParams()

  var location = useLocation()
  console.log(location)

  const Products = useOutletContext()

  const product = Products.find((p)=> p.id ===Number(id))
  if(!product){
    return <PageNotFound/>
  }
  return (
    <div className='details-div'>
        <h2>Product Details</h2>
      <h3>id:{id}</h3>
      <h3>Name:</h3>
      <h3>Price:</h3>
      {/* <h3>Rating:</h3> */}
      {/* <h3>Image:</h3> */}
      <div>{JSON.stringify(location)}</div>
    </div>
  )
}

export default ProductDetails
