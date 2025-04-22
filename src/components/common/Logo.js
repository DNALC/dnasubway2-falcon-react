import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Link } from 'react-router-dom';
import logo from 'assets/img/illustrations/dna-subway.png';
import { Box, Stack, Typography } from '@mui/material';
import { blue, green, purple } from 'components/pages/BlueLine/components/Colors';
import logoPng from 'assets/img/dna-logo.png';
const Logo = ({ at, width, className, textClass, ...rest }) => {
  return (
    <Link
      to="/landing"
      className={classNames(
        'text-decoration-none',
        { 'navbar-brand text-left': at === 'navbar-vertical' },
        { 'navbar-brand text-left': at === 'navbar-top' }
      )}
      {...rest}
    >
      <div
        className={classNames(
          'd-flex',
          {
            'align-items-center py-3': at === 'navbar-vertical',
            'align-items-center': at === 'navbar-top',
            ' fw-bolder fs-4 ': at === 'auth'
          },
          className
        )}
      >
        {/* <Stack display='flex' direction='row' alignContent={'center'} spacing={0.25} textAlign={'center'}>
          <Box display='flex' overflow={'hidden'} sx={{backgroundColor:blue, borderRadius:50, height:28, width:28, alignItems:'center', justifyContent:'center', textAlign:'center'}}>
          <Typography fontFamily='poppins' textAlign='center' lineHeight={28} fontWeight={600} variant='h6' sx={{ WebkitTextFillColor:'white', p:0, m:0}}>
            D</Typography>
          </Box>
          <Box display='flex' overflow={'hidden'} sx={{backgroundColor:green, borderRadius:50, height:28, width:28, alignItems:'center', justifyContent:'center', textAlign:'center'}}>
          <Typography fontFamily='poppins' textAlign='center' lineHeight={28} fontWeight={600} variant='h6' sx={{ WebkitTextFillColor:'white', p:0, m:0}}>
            N</Typography>
          </Box>
          <Box display='flex' overflow={'hidden'} sx={{backgroundColor:purple, borderRadius:50, height:28, width:28, alignItems:'center', justifyContent:'center', textAlign:'center'}}>
          <Typography fontFamily='poppins' textAlign='center' lineHeight={28} fontWeight={600} variant='h6' sx={{ WebkitTextFillColor:'white', p:0, m:0}}>
            A</Typography>
          </Box>
          <Box display='flex' overflow={'hidden'} sx={{ height:28, alignItems:'center', justifyContent:'center', textAlign:'center'}}>
          <Typography px={.5} color={'white'} variant='h6' fontFamily='poppins' textAlign='center' fontWeight={600}>
            Subway
          </Typography>
          </Box>
          <Box justifyContent={'left'} alignContent={'start'}>
            <Box bgcolor={'white'} height={20} width={20} borderRadius={50} alignContent={'center'} textAlign={'center'}>
              <Typography fontFamily='poppins' textAlign='center' color='black' fontWeight={600} fontSize={10}>2.0</Typography>
            </Box>
          </Box>
        </Stack> */}
      
        <img src={logoPng} alt='DNA Subway' height={'26px'} style={{marginLeft:'16px', marginRight:'16px'}}></img>
      
        
       
	  {false && <span className={classNames('font-sans-serif', textClass)}>DNA Subway</span>}
      </div>
    </Link>
  );
};

Logo.propTypes = {
  at: PropTypes.oneOf(['navbar-vertical', 'navbar-top', 'auth']),
  width: PropTypes.number,
  className: PropTypes.string,
  textClass: PropTypes.string
};

// Logo.defaultProps = { at: 'auth', width: 80 };

export default Logo;
