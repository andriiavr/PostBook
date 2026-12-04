import { NavLink } from "react-router-dom";
import styled from "styled-components";

export const MobileNav = styled.nav`
    display: flex;
    position: fixed;
    bottom: 0;
    max-width: 100vw;
    width: 100%;
    border-top: 1px #dfdfdf solid;
    background-color: ${({theme}) => theme.colors.elevatedBg};
`

export const Page = styled(NavLink)`
    display: flex;
    height: 44px;
    min-width: 16px;
    width: 100%;
    justify-content: center;
    align-items: center;
    fill: ${({theme}) => theme.colors.accent}
`