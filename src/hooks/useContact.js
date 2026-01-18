import { useState } from 'react';
import { contactService } from '../services/contactService';

export const useContact = () => {
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const submitForm = async (formData) => {
        setSubmitting(true);
        setError(null);
        setSuccess(false);
        try {
            await contactService.submitInquiry(formData);
            setSuccess(true);
        } catch (err) {
            setError(err);
        } finally {
            setSubmitting(false);
        }
    };

    return { submitForm, submitting, error, success };
};
