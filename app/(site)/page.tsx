import Carousels from '@/components/store/Carousels'
import Category from '@/components/store/Category'
import Product from '@/components/store/Product'
import React from 'react'

const page = () => {
  return (
    <div>
      <Carousels />
      <Category />
      <Product />
    </div>
  )
}

export default page