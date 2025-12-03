import AuthForm from "../components/auth/AuthForm";
import { useNavigate } from "react-router-dom";

const SignupPage = () => {
  const navigate = useNavigate();

  return (
    <AuthForm
      onSubmit={() => navigate("/")}
    />
  );
};

export default SignupPage;
