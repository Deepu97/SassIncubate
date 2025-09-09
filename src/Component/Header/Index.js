import React, { useState, useEffect, useRef } from "react";
import ThemeControls from "../ThemesControl/Config";
import { IconButton } from '@mui/material';
import { CiBellOn, CiSettings, CiUser } from "react-icons/ci";
import Profile from './Profile'
import Search from './search';

export default function Header() {
    const { useStyles, img } = ThemeControls;
    const classes = useStyles();
    const ref = useRef();
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);


    const Name = localStorage.getItem('name');
    const userName = localStorage.getItem('userName');
    function getFirstLetter(str) {
        return str.charAt(0);
    }
    function splitString(str) {
        return str.split(' ')[0];
    }
    const firstLetter = getFirstLetter(Name ? Name : '');
    const firstName = splitString(Name ? Name : '');


    useEffect(() => {
        const handleClickOutside = (event) => {
            if (ref.current && !ref.current.contains(event.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            // Check if the body is scrolled
            if (window.scrollY > 0) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        // Add scroll event listener
        window.addEventListener('scroll', handleScroll);

        // Clean up the event listener
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <>
            <header style={{}} className={classes.header}>
                <div className={scrolled ? 'headerNav' : 'headerNav'}>
                    <div className="hnav">
                        <div className="srchBox">
                            <div className="logoBox">
                                <div className="logo">
                                    {/* <span className="logoIcon">A</span> */}
                                  
                                    <span className="logoName">SaaS</span>
                                      <img style={{width:"5rem"}} src="data:image/png;base64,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"/>
                                </div>
                                <span></span>
                            </div>
                            {/* <div className="srchBox">
                                <CiSearch />
                                <div>Search</div>
                               
                            </div> */}
                             <Search/>
                        </div>
                        <div className="srchBox">
                            <IconButton><CiSettings /></IconButton>
                            <IconButton><CiBellOn /></IconButton>
                            {Name}
                            <div className="avatar" onClick={() => setOpen(true)}>
                                {img.Admin ? <img
                                    alt={Name}
                                    src={img.Admin}
                                /> : <IconButton><CiUser /></IconButton>}
                            </div>
                        </div>
                    </div>
                </div>
            </header>
            {open && <div ref={ref}>
                <Profile />
            </div>}
        </>

    )
}
