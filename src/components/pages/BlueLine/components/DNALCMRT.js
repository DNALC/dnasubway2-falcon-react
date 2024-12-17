import React from "react";
const columns=[

    {field:'number', headerName:'Tracking #'},
    {field: 'date', headerName:'Date'},
    {field:'name', headerName:'Name'},
    {field:'institution', headerName:'Institution'}

]


export default function DNALCMRT(){
    const [data, setData] = useState(null);
    useEffect(() => {
      (async () => {
        const result = await getAzentaData();
        setData(result);
      })();
    }, []);
    if (!data) {
      return (
        <Box sx={{ display: 'flex' }}>
          <CircularProgress sx={{ margin: '0 auto' }} />
        </Box>
      );
    }
    return(
        <div>
            
        </div>
    )
}