import React from "react";
import styled from "styled-components";
import { colors, fonts } from "../styles/variables";
import { Link } from "react-router-dom";

const AppHeader = styled.header`
    background-color: ${colors.tertiary};
    padding: 20px;
    text-align: center;
    border-bottom: 2px solid ${colors.primary};
    `;

const Title = styled(Link)`
    color: ${colors.primary};
    font-size: 3em; 
    text-decoration: none;
    font-family: ${fonts.starwars ? fonts.starwars : 'Impact, sans-serif'};
    text-shadow: 0px 0px 0px 10px ${colors.primary};
    transition: transform 0.2s ease-in-out;
    &:hover {
        transform: scale(1.05);
    }
    `;

const Header = () => {
    return (
        <AppHeader>
            <Title to="/">Star Wars Explorer</Title>
        </AppHeader>
    );
};

export default Header;