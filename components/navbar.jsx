
"use client"
import React, { useState } from 'react'
import { ShoppingCart, PanelLeftOpen ,PanelLeftClose,Bell} from 'lucide-react'


export default function Navbar() {
    const {collapsed,setCollapsed}= useState();
  return (
    <div>
      <header className="h-14 bg-white border-b border-gray-100 flex items-center justify-between px-5 flex-shrink-0">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-400 hover:text-gray-700 transition-colors"
          >
            {collapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
          </button>

          <div className="flex items-center gap-4">
            {/* Bell */}
            <button className="relative p-2 rounded-xl hover:bg-gray-50 transition-colors">
              <Bell size={17} className="text-gray-500" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-cyan-500 rounded-full text-[9px] text-white flex items-center justify-center font-bold">
                
              </span>
            </button>

            {/* Cart */}
            <button className="relative p-2 rounded-xl hover:bg-gray-50 transition-colors">
              <ShoppingCart size={17} className="text-gray-500" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-cyan-500 rounded-full text-[9px] text-white flex items-center justify-center font-bold">
                2
              </span>
            </button>

            {/* Avatar */}
            <div className="flex items-center gap-2.5">
              <div className="bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzHXcQ5U1gXq1tViKva_nNYaOVxzWlY2u-zw&s')] h-12 w-12 bg-cover rounded-full"></div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-gray-800 leading-none">
                  Admin User
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5">KSHRD</p>
              </div>
            </div>
          </div>
        </header>
    </div>
  )
}
