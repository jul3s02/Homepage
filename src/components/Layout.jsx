import { NavLink, Outlet } from "react-router-dom"
import Header from "./Header"
import "./layout.css"
function Layout() {
  return (
    <>
      <Header/>
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default Layout