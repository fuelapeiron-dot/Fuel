import React from 'react';
import { RequestStatus } from '../types';

interface StatusBadgeProps {
  status: RequestStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const styles = {
    [RequestStatus.PENDING_SITE_APPROVAL]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    [RequestStatus.PENDING_LOGISTICS_APPROVAL]: 'bg-blue-100 text-blue-800 border-blue-200',
    [RequestStatus.APPROVED]: 'bg-green-100 text-green-800 border-green-200',
    [RequestStatus.REJECTED]: 'bg-red-100 text-red-800 border-red-200',
  };

  const labels = {
    [RequestStatus.PENDING_SITE_APPROVAL]: 'Pending Site Manager',
    [RequestStatus.PENDING_LOGISTICS_APPROVAL]: 'Pending Logistics',
    [RequestStatus.APPROVED]: 'Approved',
    [RequestStatus.REJECTED]: 'Rejected',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
      {labels[status]}
    </span>
  );
};