import React, { useState, useEffect } from 'react';
import { ILead, ICreateLeadInput, IUpdateLeadInput, LeadStatus, LeadSource } from '../../types';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { validateLeadForm, ValidationError } from '../../utils/validators';

interface LeadFormProps {
  lead?: ILead | null;
  onSubmit: (data: ICreateLeadInput | IUpdateLeadInput) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

const statusOptions = Object.values(LeadStatus).map((s) => ({
  value: s,
  label: s,
}));

const sourceOptions = Object.values(LeadSource).map((s) => ({
  value: s,
  label: s,
}));

const LeadForm: React.FC<LeadFormProps> = ({
  lead,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<LeadStatus>(LeadStatus.NEW);
  const [source, setSource] = useState<LeadSource | ''>('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isEditing = !!lead;

  // Populate form when editing
  useEffect(() => {
    if (lead) {
      setName(lead.name);
      setEmail(lead.email);
      setStatus(lead.status);
      setSource(lead.source);
    }
  }, [lead]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Validate
    const validationErrors: ValidationError[] = validateLeadForm(name, email, source);
    if (validationErrors.length > 0) {
      const errorMap: Record<string, string> = {};
      validationErrors.forEach((err) => {
        errorMap[err.field] = err.message;
      });
      setErrors(errorMap);
      return;
    }

    const data: ICreateLeadInput = {
      name: name.trim(),
      email: email.trim(),
      status,
      source: source as LeadSource,
    };

    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" id="lead-form">
      <Input
        label="Full Name"
        type="text"
        placeholder="Enter lead's full name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
        id="lead-name"
      />

      <Input
        label="Email Address"
        type="email"
        placeholder="lead@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        id="lead-email"
      />

      <Select
        label="Status"
        value={status}
        onChange={(e) => setStatus(e.target.value as LeadStatus)}
        options={statusOptions}
        id="lead-status"
      />

      <Select
        label="Source"
        value={source}
        onChange={(e) => setSource(e.target.value as LeadSource)}
        options={sourceOptions}
        placeholder="Select source"
        error={errors.source}
        id="lead-source"
      />

      <div className="flex items-center gap-3 pt-2">
        <Button type="submit" loading={loading} className="flex-1" id="lead-submit-btn">
          {isEditing ? 'Update Lead' : 'Create Lead'}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          className="flex-1"
          id="lead-cancel-btn"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default LeadForm;
