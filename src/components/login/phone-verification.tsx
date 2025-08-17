import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';
import { Button, FloatingLabel, Form } from 'react-bootstrap';

interface PhoneVerificationProps {
  onBack: () => void;
    onSubmit: (code: string) => void;}
const PhoneVerification: React.FC<PhoneVerificationProps> = ({ onBack, onSubmit }) => {
    const [phone, setPhone] = useState('');
    const [code, setCode] = useState('');


    const handleVerifyCode = (e: React.FormEvent) => {
        e.preventDefault();      
    };

    const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            alert('Phone verified!');
            onSubmit(code);
        };

    return (
        <div className='card-box'>
            <div className='d-flex align-items-center btn p-0' onClick={onBack}><FontAwesomeIcon icon={faArrowLeft} /><span className='p-2'>Back</span></div>
            
            <h2 className='lable-signin mt-2'>Phone Verification</h2>
            <div className='hint-signin'>Please enter your code that send to your phone</div>
            <Form onSubmit={handleSubmit} className='d-flex flex-column'>
                <FloatingLabel controlId="floatingInput" label="Your phone number" className="mb-3" aria-placeholder='Your phone number'>
                <Form.Control
                    type="email"
                    value={code}
                    onChange={e => setCode(e.target.value)}
                    required
                />
                </FloatingLabel>

                <Button type="submit" className="mt-3" variant="primary" onClick={handleSubmit}>Submit</Button>
            </Form>
            <div className='mt-5'>
                <span className='fw-light'> Code not receive?</span> <a href=''> Send again</a>
            </div>
        </div>
    );
};

export default PhoneVerification;