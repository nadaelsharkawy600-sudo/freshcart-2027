import { getMyToken } from '@/Utilities/getMyToken'
import React from 'react'

export default  async function Brands() {

  const res = await getMyToken()
  console.log(res);
  
  return (
    <div>Brands</div>
  )
}