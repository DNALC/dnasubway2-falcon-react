import ScrollSpy from 'react-scrollspy-navigation';
import React from 'react';
const Navigation = () => {
    return (
        <ScrollSpy activeClass="" offsetTop={80}
            rootMargin="-60px 0px 0px 0px" >
            <nav>
                <ul>
                    <li>
                        <a href="#select">Select</a>
                    </li>
                    <li>
                        <a href="#edit">Edit</a>
                    </li>
                    <li>
                        <a href="#analyze">Analyze</a>
                    </li>
                </ul>
            </nav>
        </ScrollSpy>
    );
};

export default Navigation