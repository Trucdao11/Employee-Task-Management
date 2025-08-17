import React, { useState } from 'react';
import './login.scss';
import SignIn from './signin';
import PhoneVerification from './phone-verification';
import { authService } from '../../services/auth.service';
import { useNavigate } from 'react-router';

const Login: React.FC = () => {
    const [isPhoneVerificationEnabled, setIsPhoneVerificationEnabled] = useState(false); 
    const [phoneNumber, setPhoneNumber] = useState(''); 
    const [code, setCode] = useState('');
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = () => {
    const success = authService.login(phoneNumber, code);

    if (success) {
      navigate("/dashboard/manage-employee"); // sau khi login redirect vào dashboard
    } else {
      setError("Invalid username or password");
    }
  };
    return (
        
    <div className="login-container">
        {
            isPhoneVerificationEnabled ? 
                <PhoneVerification onBack={() => setIsPhoneVerificationEnabled(false)} onSubmit={(code) => { handleSubmit(), setCode(code)}} />
                : <SignIn onNext={(phone) => { setIsPhoneVerificationEnabled(true); setPhoneNumber(phone); }} />
        }
    </div>
  );
};

export default Login;