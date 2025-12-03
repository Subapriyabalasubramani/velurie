import { useState } from "react";
import { useAuth } from "../../context/auth/useAuth";
import {
  FormWrapper,
  Title,
  Input,
  Button,
  RedirectText
} from "./AuthForm.styles";

interface Props {
  onSubmit: () => void;
}

const AuthForm = ({ onSubmit }: Props) => {
  const { dispatch } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    const newUser = {
      id: Date.now().toString(),
      name,
      email
    };

    dispatch({ type: "SIGNUP", payload: newUser });

    localStorage.setItem("velurie_user", JSON.stringify(newUser));

    onSubmit();  
  };

  return (
    <FormWrapper>
      <Title>Create Account</Title>

      <Input
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <Input
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Button onClick={handleSubmit}>Sign Up</Button>

      <RedirectText>
        Your beauty journey starts here ✨
      </RedirectText>
    </FormWrapper>
  );
};

export default AuthForm;
