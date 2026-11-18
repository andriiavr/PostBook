import { FiSearch, FiSettings, FiUser } from "react-icons/fi"
import { GrHomeRounded } from "react-icons/gr"
import { NavLink, useLocation } from "react-router-dom"
import { useLogin } from "../LoginContext"
import { MobileNav } from "./MobileNavBar.styled"

export const MobileNavBar = () => {
  const location = useLocation()
  const { loggedIn, account } = useLogin()

    return (
        <MobileNav>
            <NavLink to="/" ><GrHomeRounded /></NavLink>
            <NavLink to="/search" ><FiSearch /></NavLink>
            <NavLink to="/" ><GrHomeRounded /></NavLink>
            <NavLink to={!account.username ? `/login` : `/@${account.username}`} state={{from: location}} ><FiUser /></NavLink>
            <NavLink to="/settings" ><FiSettings /></NavLink>
        </MobileNav>
    )
}