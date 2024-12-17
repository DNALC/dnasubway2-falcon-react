import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import ListSubheader from '@mui/material/ListSubheader';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Flex from 'components/common/Flex';
import { useEffect, useState, array, forEach } from 'react';
import {  Col, Dropdown, DropdownButton, Form, FormCheck, Row, ToggleButton, ToggleButtonGroup } from 'react-bootstrap';
import { set } from 'react-hook-form';
import { Box, Button, Checkbox, Chip, FormControlLabel, FormGroup, p, List, ListItemButton, ListItemText } from '@mui/material';
import { getData, postData } from "./FetchData.tsx";
import SelectedListItem from './DropdownList';
import { blue } from './Colors.js';
import SelectReactSelect from './SelectReactSelect.js';
import SelectAriaKit from './SelectAriaKit.js';

const SelectContext= React.createContext(null)


function SampleSetDropdown({ projectData, type }) {
  
 
  const [selectedIndex, setSelectedIndex] = React.useState(1);
  const [checked, setChecked] = React.useState(false); 
  const [toggleChecked, setToggleChecked] = React.useState(false); 
    const [selectedType, setSelectedType] = React.useState("");
   
   const [dType, setDType] = React.useState([]);
  const [data, setData] = useState(null);
  const [sData, setSData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async (data) => {
      const result = await getData("reference_sets");
      setData(result);
      const sResult = await getData("sample_sets");
      setSData(sResult);
      setLoading(false); 
    };
    fetchData();
  },[]);

const handleDType = (e) =>{
  setDType(e.target.value)
  console.log(refs[dType])
}
const [sType, setSType] = React.useState([]);
const handleSType = (e) =>{
  setSType(e.target.value)
  console.log(sType)
}
const handleCheck= (e)=> {
     setChecked(e.target.checked);
  }
const handleToggleCheck= (e,)=> {
  setToggleChecked(e.target.toggleChecked);
  console.log(e.target.value);
}
  const handleListItemClick = (event, index) => {
    setSelectedIndex(index);
  };
  const handleClick = () => {
    console.info('You clicked the Chip.');
  };

  const handleDelete = () => {
    console.info('You clicked the delete icon.');
  };   
   const dna=[
      'GAI Genes'
      , 'ADH Genes'
    ];
    const dnaOut= dna.map((dna, index) =>
    <MenuItem  value={index} key={index} label={dna}>{dna}</MenuItem> 
    
  
    )
    
    const haploLetter=['A', 'B', 'C', 'D','H', 'HV', 'I','K', 'L1', 'L2','L3', 'M', 'M1', 'N1c', 'R', 'T', 'V', 'W', 'X']

    const haploList=

<Dropdown.ItemText>
  
  {haploLetter.map((haploLetter, i)=><FormControlLabel label={haploLetter} control={<Checkbox {...haploLetter}  inputProps={{
    'aria-label': 'Checkbox ${haploletter}',
  }}
  size='small' label={haploLetter} aria-checked='true || false' checked={checked[i]} onChange={(e)=> {setChecked({...checked, [e.target.label]:e.target.checked,})}}></Checkbox>}> </FormControlLabel>)}  
  
  </Dropdown.ItemText>
/*const rbcLRef=[
  'Common Plants',
  'Eudicots',
  'Ferns and allies',
  'Gymnosperms',
  'Monocots',
  'Mosses and allies'
];*/
const mtdnaS=['Misc Homonids', 'Anastasia DNA Forensics']
const mtdnaSOut=mtdnaS.map((mtdnaS, index)=><MenuItem value={index}>{mtdnaS}</MenuItem>)
//const rbcLRefOut=rbcLRef.map((rbcLRef, index)=><MenuItem value={index}>{rbcLRef}</MenuItem>)
const rbcLRefOut = data ? data["rbcL"].map((rbcLRef) =><MenuItem value={rbcLRef["id"]} key={rbcLRef["id"]}>{rbcLRef["name"]}</MenuItem>): "";
const mtdna=[
      'Misc. Hominids',
      'African',
      'African American',
      'Asian',
      'Australian and Pacific Islander',
      'European',
      'Native American',
      'Ancient',
      'Anastasia DNA Forensics',
      'Chimpanzee',
      'Dogs',
      // <Dropdown>
      // <Dropdown.Toggle size='sm' variant='outline-primary' className='mx-0 px-0 my-0 py-0'style={{boxShadow:'none', border:'none'}}>
      //   Modern Human Haplogroups
      // </Dropdown.Toggle>
      // <Dropdown.Menu>
      // {haploList}
      
      // </Dropdown.Menu>
           
      // </Dropdown>

    ];
    
const dnaRef = [<div value='null'></div>];


const sixteenRef=[<div value='null'></div>];

const its=[<div value='null'></div>];
const mtdnaRef=mtdna.map((mtdna, index) => 
<MenuItem value={index}>{mtdna}</MenuItem>
);

/*const coiRef=[
  'US ants',
  'Common mammals',
  'Common insects',
'Common fish',
'Sharks',
'Common Molluscs',
'Fresh water invertebrates',
'Marine invertebrates'
];*/
//const coiRefOut=coiRef.map((coiRef, index) =><MenuItem value={index+1}>{coiRef}</MenuItem>)
const coiRefOut = data ? data["COI"].map((coiRef) =><MenuItem value={coiRef["id"]} key={coiRef["id"]}>{coiRef["name"]}</MenuItem>): "";

const sixteenS=[
'Actinomycetota',
' Archaea',
'Bacillota',
'Campylobacterota',
'Deinococcota',
'Pseudomonadota'
];
const sixteenSOut=sixteenS.map((sixteenS, index)=> <MenuItem value={index}>{sixteenS}</MenuItem>)
const itsRef=[
  'Fungi'
]  
const itsRefOut=itsRef.map((itsRef, index)=><MenuItem value={index}>{itsRef}</MenuItem>)
const rbcl=[
      'rbcL Sample 1', 'CSH HS Oct 2010', 'Flavors'
    ];
    const rbclOut= sData ? sData["rbcL"].map((rbcL) => <MenuItem key={rbcL["id"]} value={rbcL["id"]}>{rbcL["name"]}</MenuItem>) : "";
    const coi= [
      'Dairy Doodle', 'Sushi Gate', 'Intro to Barcoding Bioinformatics: Mosquitoes', 'Mosquitoes, midges, and flies','HHMI Shells', 'Marine Invertebrates'
    ];
//    const coiOut=coi.map((coi, index) => <MenuItem value={index}>{coi}</MenuItem>)
    const coiOut= sData ? sData["COI"].map((coi) => <MenuItem key={coi["id"]} value={coi["id"]}>{coi["name"]}</MenuItem>) : "";
const refs=[dnaRef, mtdnaRef, rbcLRefOut, coiRefOut, sixteenRef, itsRefOut]


    const samples=[dnaOut, mtdnaSOut, rbclOut, coiOut, sixteenSOut, its]
    
    const mtdnaOut=mtdna.map((mtdna, index) =>
    <Button variant='outline-primary' tabIndex='0' value={index}  size='sm' type='button' checked={toggleChecked} onChange={(e)=> {setToggleChecked({...toggleChecked, [e.target.label]:e.target.checked,})}} className='mx-1 my-1' style={{flexWrap:'wrap'}}>{mtdna}</Button>
   
    )
    const mtdnaFinal=
    (<div>
      <ToggleButtonGroup type='checkbox'>
      {mtdnaOut}
    
   
      </ToggleButtonGroup>
    </div> );
  

const projectTypes=[
        dnaOut, mtdnaOut, rbcl, coi
    ];
   
  function Selection(){
const selected = React.useContext(SelectContext);

  }
const [currentSelected, setCurrentSelected] = useState({})
console.log()
  return (
    <div>
  
     
     <SelectContext.Provider
     value={{
      currentSelected,
      setCurrentSelected
     }}>
    
      <FormControl fullWidth className='my-1 mx-0 px-0'>
        
        <InputLabel>Project Type</InputLabel>
        
        <Select fullWidth className='' label="Project Type" value={selectedType} onChange={e => setSelectedType(e.target.value)}
          
          >
          
   
	  {false && <ListSubheader >Phylogenetics</ListSubheader>}
	  {false && <MenuItem sx={{ml:1}} value={0}>DNA</MenuItem>}
	  {false && <MenuItem sx={{ml:1}} value={1}>mtDNA</MenuItem>}
         
     
          <ListSubheader >Barcoding</ListSubheader>
            <MenuItem sx={{ml:1}} value={2}>rbcL</MenuItem>
            <MenuItem sx={{ml:1}} value={3}>COI</MenuItem>
	    {false && <MenuItem sx={{ml:1}} value={4}>16S</MenuItem>}
            {false && <MenuItem sx={{ml:1}} value={5}>ITS</MenuItem>}
            
          
        </Select>
        
      </FormControl>
       <FormControl fullWidth className='my-1' disabled={refs[selectedType]==="null"?true:false} >
        <InputLabel>Reference Data</InputLabel>
        <Select
        multiple
        fullWidth
        value={dType}
        label='Reference Data'
        onChange={handleDType}
       
        >
{refs[selectedType]}

        </Select>
       </FormControl>
     
	{type !== "nanopore" && <FormControl fullWidth className='my-1' disabled={refs[sType]===''?true:false} >
        <InputLabel>Sample Data Sets</InputLabel>
        <Select
        multiple
        fullWidth
        value={sType}
        label='Sample Data Sets'
        onChange={handleSType}
        >
 {samples[selectedType]}
        </Select>
       </FormControl>}
      
     <Box display='flex' justifyContent={'right'}>
        <Button  size='small' variant='contained' sx={{backgroundColor:blue, my:2,  fontFamily:'poppins', textTransform:'none'}} onClick={async () => {
            const resp = await postData("upload_reference_sets", {pid: projectData?.project?.id, reference_id: dType, sample_id: sType});
	    if (resp && !resp.error && resp.status !== "error") {
                alert("Reference and/or sample data added.");
            }
        }
	}>Add to project</Button>
  </Box>
</SelectContext.Provider> 

    <SelectReactSelect projectData={projectData} type={type}></SelectReactSelect>
    </div>
  );
}
export default SampleSetDropdown
