import React, { useState } from "react";

function NewDropzone() {
    const [file, setFile] = useState()
    const [uploadedFileURL, setUploadedFileURL] = useState(null)
    function handleMultipleChange(event) {
        setFile(event.target.files[0])
    }
    function handleMultipleSubmit(event) {
        event.preventDefault()
        const url = 'http://localhost:3000/pages/compnents/UploadFiles'
    }
    return (
        <div>
            <form>
                <h1>React File Upload</h1>
                <input type="file" onChange={handleMultipleChange} />
                <button type="button">Upload Files</button>
            </form>
        </div>
    );
}
export default NewDropzone