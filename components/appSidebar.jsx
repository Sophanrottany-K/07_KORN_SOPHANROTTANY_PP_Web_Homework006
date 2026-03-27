
"use client"
import { BookOpen, LayoutDashboard, Settings, ShoppingBag, ShoppingBasketIcon, User, Users } from 'lucide-react'
import { Sidebar,SidebarContent,SidebarGroup,SidebarGroupLabel,SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '../components/ui/sidebar'
import React from 'react';
import Link from 'next/link';



export default function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader >
        <ShoppingBag size={30} className="text-cyan-500 " />
      
        
      </SidebarHeader>
      <SidebarContent>
         <SidebarGroup>
          
          <SidebarGroupLabel  className={"text-xl text-gray-500"}>Menu Item</SidebarGroupLabel>
          <SidebarMenu >
            <SidebarMenuItem className={"flex flex-col gap-3 text-2xl text-gray-600"}> 

              <SidebarMenuButton>
                <LayoutDashboard className='text-cyan-500'/>
                <Link href={"/products"}><span>Product</span></Link>
               
              </SidebarMenuButton>

              <SidebarMenuButton>
              <Users className='text-cyan-500'/>
                <Link href={"/customers"}><span>Customer</span></Link>
              </SidebarMenuButton>
        

              <SidebarMenuButton>
                <BookOpen className='text-cyan-500'/>
                <span>Category</span>
              </SidebarMenuButton>

              <SidebarMenuButton>
                <Settings className='text-cyan-500'/>
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
    
  )
}
