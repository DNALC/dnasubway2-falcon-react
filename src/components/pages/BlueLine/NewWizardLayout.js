import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Card, Form, Nav, ProgressBar } from 'react-bootstrap';
import classNames from 'classnames';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useForm } from 'react-hook-form';

import PersonalForm from 'components/wizard/PersonalForm';
import BillingForm from 'components/wizard/BillingForm';
import Success from 'components/wizard/Success';
import { useAuthWizardContext } from 'providers/AuthWizardProvider';
import IconButton from 'components/common/IconButton';
import WizardModal from 'components/wizard/WizardModal';
import Flex from 'components/common/Flex';
import { useAppContext } from 'providers/AppProvider';
import AccountForm from 'components/wizard/AccountForm';
import Select from './Select';
import Edit from './Edit';
import Analyze from './Analyze';
import SectionHeader from './components/SectionHeader';

const NewWizardLayout = ({ variant, validation, progressBar }) => {
  const { isRTL } = useAppContext();
  const { user, setUser, step, setStep } = useAuthWizardContext();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
    clearErrors
  } = useForm();

  const navItems = [
    {
      icon: 'lock',
      label: 'Select'
    },
    {
      icon: 'user',
      label: 'Edit'
    },
    {
      icon: 'dollar-sign',
      label: 'Analyze'
    },
    {
      icon: 'thumbs-up',
      label: 'Done'
    }
  ];

  const onSubmitData = data => {
    setUser({ ...user, ...data });
    setStep(step + 1);
    handleScroll();
  };
  const onError = () => {
    if (!validation) {
      clearErrors();
      setStep(step + 1);
    }
  };

 
  const handleScroll = () =>{
    window.scrollTo({top:0, behavior:"instant" })
}
  const handleNavs = targetStep => {
    if (step !== 4) {
      if (targetStep < step) {
        setStep(targetStep);
        handleScroll();
      } else {
        handleSubmit(onSubmitData, onError)();
        handleScroll();
      }
    } else {
     
      handleScroll();
    }
  };

  return (
    <>
      
      <Card
        as={Form}
        noValidate
        onSubmit={handleSubmit(onSubmitData, onError)}
        className="theme-wizard mb-5 bg-primary-subtle"
      >
        <Card.Header
          className={classNames('bg-body-tertiary', {
            'px-4 py-3': variant === 'pills',
            'pb-2': !variant
          })}
        >
          <Nav className="justify-content-center" variant={variant}>
          { navItems.map((item, index) => (
                  <NavItem
                    key={item.label}
                    index={index + 1}
                    step={step}
                    handleNavs={handleNavs}
                    icon={item.icon}
                    label={item.label}
                  />
                ))}
          </Nav>
        </Card.Header>
        {progressBar && <ProgressBar now={step * 25} style={{ height: 2 }} />}
        <Card.Body className="fw-normal px-md-6 py-4">
          {step === 1 && (
            <div>
            <SectionHeader title='Select Sequences'></SectionHeader>
            <Select></Select>
            </div>
          )}
          {step === 2 && (
            <div>
              <SectionHeader title='Edit Sequences'></SectionHeader>
              <Edit></Edit>
           </div>
          )}
          {step === 3 && (
            <div>
              <SectionHeader title='Analyze Sequences'></SectionHeader>
           <Analyze/>
           </div>
          )}
          {step === 4 && <Success reset={reset} />}
        </Card.Body>
        <Card.Footer
          className={classNames('px-md-6 bg-body-tertiary align-self-flex-end mt-3 py-3', {
            'd-none': step === 4,
            ' d-flex': step < 4
          })}
        >
          <IconButton
            variant="link"
            icon={isRTL ? 'chevron-right' : 'chevron-left'}
            iconAlign="left"
            transform="down-1 shrink-4"
            className={classNames('px-0 fw-semibold', {
              'd-none': step === 1
            })}
            onClick={() => {
              setStep(step - 1);
              handleScroll();
            }}
          >
            Prev
          </IconButton>

          <IconButton
            variant="primary"
            className="ms-auto px-5"
            type="submit"
            icon={isRTL ? 'chevron-left' : 'chevron-right'}
            iconAlign="right"
            transform="down-1 shrink-4"
          >
            Next
          </IconButton>
        </Card.Footer>
      </Card>
    </>
  );
};

const NavItem = ({ index, step, handleNavs, icon, label }) => {
  return (
    <Nav.Item>
      <Nav.Link
        className={classNames('fw-semibold', {
          done: index < 4 ? step > index : step > 3,
          active: step === index
        })}
        onClick={() => handleNavs(index)}
      >
        <span className="nav-item-circle-parent" style={{}}>
          <span className="nav-item-circle justify-items-center align-items-center">
         

          </span>
        </span>
        <span className="d-none d-md-block mt-1 fs-10">{label}</span>
      </Nav.Link>
    </Nav.Item>
  );
};



NewWizardLayout.propTypes = {
  variant: PropTypes.oneOf(['pills']),
  validation: PropTypes.bool,
  progressBar: PropTypes.bool
};




export default NewWizardLayout;
