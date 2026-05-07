import React from 'react';
import clinicLogo from '@/assets/images/clinic-logo.jpg';

const ClinicLogo = () => {
  return (
    <img
      src={clinicLogo}
      alt="Senako Specialty Dental Clinic Logo"
      className="h-10 w-auto object-contain rounded-full"
    />
  );
};

export default ClinicLogo;