import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout({ children }) {

  const [sidebarOpen, setSidebarOpen] = useState(false);


  return (

    <div className="app">


      <Sidebar

        open={sidebarOpen}

        onClose={() => setSidebarOpen(false)}

      />



      {
        sidebarOpen &&

        <button

          className="sidebar-overlay"

          aria-label="Close menu"

          onClick={() => setSidebarOpen(false)}

        />

      }



      <div className="main-area">


        <Navbar

          onMenuClick={() => setSidebarOpen(true)}

        />



        <main className="page-content">

          {children}

        </main>



      </div>


    </div>

  );

}