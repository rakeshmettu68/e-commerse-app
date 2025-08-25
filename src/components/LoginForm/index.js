import { useState, } from 'react';
import { Navigate,useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';


import './index.css'
const LoginForm = ()=>{
  const [user, setUser] = useState({
    username: '',
    password: '',
    showErrorMsg: false,
    errorMsg: ''
  });
  const navigate = useNavigate()
 
  
  const updateUserName = event => {
    setUser(prev => ({ ...prev, username: event.target.value }));
  };

  const updatePassword = event => {
    setUser(prev => ({ ...prev, password: event.target.value }));
  };

  const onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, { expires: 30 });
     navigate('/',{replace:true})
  };

  const onSubmitFailure = errorMsg => {
    setUser(prev => ({ ...prev, showErrorMsg: true, errorMsg }));
  };

  const submitFormData = async event => {
    event.preventDefault();
    const{username,password} = user
    const url = "https://apis.ccbp.in/login";
    const userDetails = { username, password }; // ⚠️ API expects "username", not "name"
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails)
    };
    const response = await fetch(url, options);
    const data = await response.json();
    if (response.ok) {
      onSubmitSuccess(data.jwt_token);
    } else {
      onSubmitFailure(data.error_msg);
    }
  };
  const{username,password,showErrorMsg,errorMsg} = user

  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken !== undefined){
    return  <Navigate to ='/' replace/>
  }

  const renderUserNameField = ()=>(
    <>
    <label className='label-element'>USERNAME</label>
    <input type='text' value={username} onChange={updateUserName} placeholder='Enter User Name'
    className='input-element'
    />
    </>
  )

  const renderPasswordField =()=>(
    <>
    <label className='label-element'>PASSWORD</label>
    <input type='password' value={password} onChange={updatePassword} placeholder='Enter password'
    className='input-element'
    />
    </>
  )
  return ( 
    <div className='login-container'>
      <img src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-login-img.png"
      alt='trendz logo' className='login-img'/>
      <form onSubmit={submitFormData} className='form-container'>
        <img src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
        alt='logo img' className='logo-img'/>
        <div className='input-container'>{renderUserNameField()}</div>
        <div className='input-container'>{renderPasswordField()}</div>
        <button type="submit" className='login-button'>Login</button>
        {showErrorMsg && <p className='error-message'>{errorMsg}</p>}
      </form>
    </div>
  );
}

export default LoginForm;
