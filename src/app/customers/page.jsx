import CustomerCardComponent from '@/components/CustomerCardComponent';
import React from 'react'

export default async function page() {
    const res = await fetch('https://homework-api.noevchanmakara.site/api/v1/customers');
    const customers = await res.json();
    console.log(customers)
  return (
    <div>
        {customers.payload.map((customer)=>(
            <CustomerCardComponent  key={customer.customerId} customers={customer} />
        ))}
      
    </div>
  )
}
