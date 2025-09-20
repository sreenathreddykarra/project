import React, {useState} from 'react';

function SignInModal({onClose,onSignIn}){
  const [credentials,setCredentials]=useState({user:'',pass:''});
  const [errors,setErrors]=useState({user:"",pass:""});

  const handleSubmit=e=>{
    e.preventDefault();
    let formErrors={user:"",pass:""};
    if (!credentials.user.trim()) formErrors.user="Username or Email is required";
    if (!credentials.pass||credentials.pass.length<8) formErrors.pass="Password must be at least 8 characters";
    setErrors(formErrors);
    if (formErrors.user||formErrors.pass) return;
    onSignIn();
  };

  const handleChange=e=>{
    const{name,value}=e.target;
    setCredentials(c=>({...c,[name]:value}));
  };

  return(
    <div className="modal">
      <form className="modal-content" onSubmit={handleSubmit}>

        <h2>Sign In</h2>

        <label>
          Username or Email
          <input name="user" required value={credentials.user} onChange={handleChange} className={errors.user?"input-error":""} />
          {errors.user && <small className="error-text">{errors.user}</small>}
        </label>

        <label>
          Password
          <input type="password" name="pass" required value={credentials.pass} onChange={handleChange} className={errors.pass ? "input-error":""} />
          {errors.pass&&<small className="error-text">{errors.pass}</small>}
        </label>

        <button type="submit" style={{ marginRight: 8 }}>Submit</button>

        <button type="button" onClick={onClose}>Cancel</button>

      </form>
      
    </div>
  );
}

export default SignInModal;