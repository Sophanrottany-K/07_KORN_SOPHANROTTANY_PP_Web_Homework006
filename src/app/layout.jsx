// app/layout.jsx
import { Poppins } from "next/font/google";
import "./globals.css";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/appSidebar";
import Navbar from "@/components/navbar";

// Initialize font
const poppins = Poppins({
  subsets: ["latin"],   
  weight: ["400", "600", "700"], 
  variable: "--font-poppins",     
});

export default function Layout({ children }) {
  return (
    <html className={`${poppins.className} h-full antialiased`}>
      <body >
        <Navbar />
        <SidebarProvider>
          <AppSidebar />
          <main >
            <SidebarTrigger />
            {children}
          </main>
        </SidebarProvider>
      </body>
    </html>
  );
}