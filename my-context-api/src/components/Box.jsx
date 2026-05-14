import React, { useContext } from 'react'
import ThemeContext from '../ThemeContext';

const Box = () => {

    const { theme } = useContext(ThemeContext);

    return (
        <div>

            <div style={{
                background: theme === "dark" ? "#333" : "#fff",
                color: theme === "dark" ? "#fff" : "#000",
                padding: "80px",
                marginTop: "40px"
            }}>
                This is {theme} mode
            </div>

        </div>
    )
}

export default Box
