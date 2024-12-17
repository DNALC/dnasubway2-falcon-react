import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";

function LoadingButton() {
    const [isLoading, setLoading] = useState(false);

    useEffect(() => {
        if (isLoading) {
            setTimeout(() => {
                setLoading(false);
            }, 2000);
        }
    }, [isLoading]);

    const handleClick = () => setLoading(true);

    return (
        <Button className='mx-4 ' variant="primary" disabled={isLoading} onClick={!isLoading ? handleClick : null} style={{}}>
            {isLoading ? 'Processing...' : 'BLAST'}
        </Button >
    );
}
export default LoadingButton