import React, { useState } from 'react';
import { Button, FloatingLabel, Form } from 'react-bootstrap';
import './login.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
interface SignInProps {
    onNext: (phoneNumber: string) => void;
}
const SignIn: React.FC<SignInProps> = ({ onNext }) => {
    const [phoneNumber, setPhoneNumber] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Add login logic here
        console.log('phoneNumber:', phoneNumber);
         onNext(phoneNumber); 
    };

    return (
        <div className='card-box'>
            <div className='d-flex align-items-center  btn p-0'><FontAwesomeIcon icon={faArrowLeft} /><span className='p-2'>Back</span></div>
            
            <h2 className='lable-signin mt-2'>Sign in</h2>
            <div className='hint-signin'>Please enter your phone to sign in</div>
            <Form onSubmit={handleSubmit} className='d-flex flex-column'>
                <FloatingLabel controlId="floatingInput" label="Your phone number" className="mb-3" aria-placeholder='Your phone number'>
                <Form.Control
                    type="number"
                    value={phoneNumber}
                    onChange={e => setPhoneNumber(e.target.value)}
                    required
                />
                </FloatingLabel>

                <Button type="submit" className="mt-3" variant="primary" onClick={handleSubmit}>Next</Button>
                <div className='mx-auto mt-2 fs-6 fw-light'>Passwordless authentication methods</div>
            </Form>
            <div className='mt-5'>
                <span className='fw-light'> Don't having account?</span> <a href=''> Sign up</a>
            </div>
            </div>
    )
}
export default SignIn;