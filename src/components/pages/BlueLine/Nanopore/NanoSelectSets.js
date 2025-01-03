import React, { useEffect, useState } from "react";
import Select from 'react-select';
import { blue } from "../components/Colors";
import { Card } from "react-bootstrap";
import { Box, Button, createTheme, Stack, ThemeProvider } from "@mui/material";
import { getData, postData } from "../components/FetchData.tsx";

const theme = createTheme({
    palette:{
      primary:{
        main:blue
      }
    },
    typography:{
      fontFamily:'poppins',
      textTranform:'none',
      button:{
        textTransform:'none',
        fontFamily:'poppins'
      }
  
    },})
export default function NanoSelectSets({projectData}){
    const pid = projectData?.project?.id;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async (data) => {
      const result = await getData("nanopore_sample_sets");
      setData(result);
      setLoading(false); 
    };
    fetchData();
  },[]);
  const [selected, setSelected] = useState('');
    return(
<ThemeProvider theme={theme}>
        <Card className='my-2 justify-content-start align-content-center text-start flex-fill' style={{boxShadow:'none' }}>
        <Card.Header className=' flex-fill pb-3'>
        
                   <h4 className=''>Select Example Sets</h4>
                   <p mb-0>Select sequences from provided example sets</p>
                   
       </Card.Header>
       <Card.Body className='pt-0'>
           {/* <FormControl fullWidth className='my-1 mx-0 px-0'>
               <InputLabel id='example-set-nano-label'>Example Sets</InputLabel>
             <Select
           labelId='example-set-nano-label'
           fullWidth
           value={selected}
           label='Example Sets'
           onChange={handleChange}
           renderValue={(selected) => {
               // Find the selected item by searching through the grouped data
               let selectedItem;
       
               Object.keys(data).forEach((category) => {
                   const foundItem = data[category].find((item) => item.id === selected);
                   if (foundItem) {
                       selectedItem = foundItem;
                   }
               });
       
               return (
                 <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.25 }}>
                   {selectedItem && (
                     <Chip key={selectedItem.id} label={selectedItem.name} />
                   )}
                 </Box>
               );
           }}
           >
             {Object.keys(data).map((category) => [
               // Add a subheader for each category
               <ListSubheader key={category}>{category}</ListSubheader>,
               data[category].map((item) => (
                 <MenuItem sx={{ marginLeft: '8px'}} key={item.id} value={item.id}>
                   {item.name}
                 </MenuItem>
               ))
             ])}
           </Select>
           
           </FormControl> */}
           <Stack gap={2} width={'100%'} direction={{xs:'column', sm:'row'}} >
           <Select
             styles={{
               container:(base)=>({
                 ...base,
                 fontFamily:'poppins',
                 width:'100%'
               }),
               control:(base)=>({
                 ...base,
                 height:'44px'
               }),
               placeholder:(base)=>({
                 ...base,
               
               })
             }}
             theme={(theme)=>({
               ...theme, 
               colors:{
                 ...theme.colors,
                 primary:blue
               }
               
             })}
             isMulti={true}
             closeMenuOnSelect={false}
             name='example-sets'
             
           >
       
           </Select>
       
           
           {/* <Button size='small' onClick={() => setSelected("")} variant="outlined" sx={{ color:blue,my:2}}>
               Clear Selection
           </Button>  */}
           <Box display={'flex'} justifyContent={'end'}>
           <Button size='small'
           sx={{minHeight:'44px', textWrap:'nowrap', px:4}}
           onClick={async () => {
               const resp = await postData("upload_nanopore_sample_set", {pid: pid, set_id: selected});
               if (resp && !resp.error && resp.status !== "error") {
                   let message = "";
                   if (resp.warnings) {
                       message += resp.warnings.join("\n") + "\n";
                   }
                   if (!resp.sequences_added) {
                       message += "No new sequences added.";
                   }
                   if (message.replace(/\s/g, '').length > 0) {
                       alert(message);
                   }
               }
           }} variant="contained" >
               Add to project 
           </Button> 
           </Box>
           </Stack>
       </Card.Body>
       
       </Card>
       </ThemeProvider>
    )
}