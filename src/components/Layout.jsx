import { NavLink, Outlet } from "react-router-dom"

function Layout() {
  return (
    <>
        <nav>
            <NavLink to="/">Hem</NavLink>
            <NavLink to="/om-mig">Om mig</NavLink>
        </nav>
        <Outlet />
    </>
  )
}

export default Layout