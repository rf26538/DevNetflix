export const checkValidData = (email, password, name) => {
    email = email.trim();
    password = password.trim();
  
    const isEmailValid =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  
    const isPasswordValid =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
        .test(password);

    const isNameValid = name === undefined || /^[A-Za-z ]{3,}$/.test(name);
  
    if (!isNameValid) return "Name must contain only letters and be at least 3 characters";
    if (!isEmailValid) return "Email ID is not valid";
    if (!isPasswordValid) return "Password is not valid";

    return null;
  };
  