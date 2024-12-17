
import React from "react";
import { useState } from "react";
import { Button } from "react-bootstrap";
export default function TrimButton(){
    const [buttonText, setButtonText] = useState('Show Trimmed');
    const [variant, setVariant]=useState('outline-primary');
const handleText = () =>{
      setButtonText(buttonText==='Show Trimmed' ? 'Show Untrimmed':'Show Trimmed');
};
function handleVariant(){
            setVariant(variant==='outline-primary'? 'outline-secondary': 'outline-primary');
};
    const handleClick= ()=>{
     handleText();
     handleVariant();

    };
return(
<Button size='sm'variant={variant} style={{fontFamily:'poppins', textTransform:'none'}} onClick={handleClick}>{buttonText}</Button>
);
}