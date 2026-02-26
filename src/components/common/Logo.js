import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Link } from 'react-router-dom';
import logo from 'assets/img/illustrations/dna-subway.png';
import { Box, Stack, Typography } from '@mui/material';
import { offWhite, blue, green, purple } from 'components/pages/BlueLine/components/Colors';
import logoPng from 'assets/img/dna-logo.png';
import dnalcLogoLong from 'assets/img/DNALC-logo-long-white.svg';
import nsfLogo from 'assets/img/USNSF_Logo_Lockup_stacked_RGB_reversed.svg';
import blackLogoPng from 'assets/img/dna-logo-black.png';
const Logo = ({ type, at, width, className, textClass, variant='white', ...rest }) => {
  return (
    <Stack gap={2}>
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
     
      
      <Stack gap={1}>
        <img src={variant==='white'?logoPng:blackLogoPng} alt='DNA Subway' height={'26px'} style={{marginLeft:'16px', marginRight:'16px'}}></img>
      </Stack>
      
        
       
	  {false && <span className={classNames('font-sans-serif', textClass)}>DNA Subway</span>}
      </div>
    </Link>
    {type === "footer" && (
    <Stack direction={{ xs: "column", sm: "row"}} gap={1}>
      <Link
        to="https://dnalc.cshl.edu/"
      >
        <img src={dnalcLogoLong} alt='DNALC Logo' height={'60px'} style={{ marginLeft:'16px', marginRight:'16px'}}></img>
      </Link>
      <Link
        to="https://www.nsf.gov"
      >
        <img src={nsfLogo} alt='NSF Logo' height={'60px'} style={{ marginLeft:'16px', marginRight:'16px' }}></img>
      </Link>
      <Box sx={{ height: 60, display: "flex", alignItems: "center"}}>
        <Typography variant="body2" style={{color: offWhite}}>Supported by the U.S. National Science Foundation: Division Of Undergraduate Education, Awards <Link style={{color: "inherit"}} to="https://www.nsf.gov/awardsearch/show-award/?AWD_ID=2301207">#2301207</Link> and <Link style={{color: "inherit"}} to="https://www.nsf.gov/awardsearch/show-award/?AWD_ID=2349809">#2349809</Link></Typography>
      </Box>
    </Stack>
    )}
    </Stack>
  );
};

Logo.propTypes = {
  at: PropTypes.oneOf(['navbar-vertical', 'navbar-top', 'auth']),
  width: PropTypes.number,
  className: PropTypes.string,
  textClass: PropTypes.string,
  variant: PropTypes.oneOf(['white', 'black'])
};

// Logo.defaultProps = { at: 'auth', width: 80 };

export default Logo;
