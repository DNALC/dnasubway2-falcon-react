import React from "react";
import Select from 'react-select';
function StyledMultiSelect({onChange, options, name}){
    return(
<Select
  styles={{
    container:(base)=>({
      ...base,
      fontFamily:'poppins'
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
  blurInputOnSelect={false}
  isMulti={true}
  closeMenuOnSelect={false}
  isSearchable={false}
  name={name}
  onChange={onChange}
  options={options}
  >

 

</Select>)}
export function MultiSelectBase({onChange, options, name, isDisabled}){
    return(
        <Select
          styles={{
            container:(base)=>({
              ...base,
              fontFamily:'poppins'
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
          blurInputOnSelect={false}
          isMulti={true}
          closeMenuOnSelect={false}
          isSearchable={false}
          name={name}
          onChange={onChange}
          options={options}
          isDisabled={isDisabled}
          >
        
        
        
        </Select>)
}
export const selectStyles=(styles)=>({
    ...styles,
    container:(base)=>({
        ...base,
        fontFamily:'poppins'
      }),
      control:(base)=>({
        ...base,
        height:'44px'
      }),
      placeholder:(base)=>({
        ...base,
      
      })

})
  export const selectTheme=(theme)=>({
    ...theme, 
    colors:{
      ...theme.colors,
      primary:blue
    }
    
  })