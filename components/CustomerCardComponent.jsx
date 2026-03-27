import React from 'react'

export default function CustomerCardComponent({ customers }) {
   const shortCusomerId =
    customers.customerId?.length > 8
      ? customers.customerId.slice(0, 8) + "…"
      : customers.customerId;

  return (
    <div className='flex justify-between'>
      <div className="flex flex-col items-center">
        <span>{customers.firstName}{customers.lastName}</span>
        <span className="text-gray-500">{shortCusomerId}</span>
        
      </div>
      <div>
        <span>{customers.birthDate}</span>
        <span>{customers.moneySpent}</span>
      </div>
    </div>
  );
}
