import { FiSearch, FiSettings, FiUser } from "react-icons/fi"
import { GrHomeRounded } from "react-icons/gr"
import { useLogin } from "../LoginContext"
import { MobileNav, Page } from "./MobileNavBar.styled"
import { useLocation } from "react-router-dom"

export const MobileNavBar = () => {
  const location = useLocation()
  const { loggedIn, account } = useLogin()

    return (
        <MobileNav>
            <Page to="/" ><GrHomeRounded /></Page>
            <Page to="/search" ><FiSearch /></Page>
            <Page to="/" ><GrHomeRounded /></Page>
            <Page to={!account.username ? `/login` : `/@${account.username}`} state={{from: location}} ><FiUser /></Page>
            <Page to="/settings" ><FiSettings /></Page>
        </MobileNav>
    )
}