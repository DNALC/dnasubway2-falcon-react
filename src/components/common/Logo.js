import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Link } from 'react-router-dom';
import logo from 'assets/img/illustrations/dna-subway.png';
import { Box, Stack, Typography } from '@mui/material';
import { blue, green, purple } from 'components/pages/BlueLine/components/Colors';
import logoPng from 'assets/img/dna-logo.png';
import blackLogoPng from 'assets/img/dna-logo-black.png';
const Logo = ({ at, width, className, textClass, variant='white', ...rest }) => {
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
     
      
        <img src={variant==='white'?logoPng:blackLogoPng} alt='DNA Subway' height={'26px'} style={{marginLeft:'16px', marginRight:'16px'}}></img>
      
        
       
	  {false && <span className={classNames('font-sans-serif', textClass)}>DNA Subway</span>}
      </div>
    </Link>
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
