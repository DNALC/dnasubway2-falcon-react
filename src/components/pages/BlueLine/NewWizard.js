import React from 'react';
import PropTypes from 'prop-types';
import NewWizardLayout from './NewWizardLayout';
import AuthWizardProvider from 'providers/AuthWizardProvider';

const NewWizard = ({ variant, validation, progressBar }) => {
  return (
    <AuthWizardProvider>
      <NewWizardLayout
        variant={variant}
        validation={validation}
        progressBar={progressBar}
      />
    </AuthWizardProvider>
  );
};

NewWizard.propTypes = {
  variant: PropTypes.oneOf(['pills']),
  validation: PropTypes.bool,
  progressBar: PropTypes.bool
};

export default NewWizard;
