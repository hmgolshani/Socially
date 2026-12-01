import { LoginForm } from "@/components/cards/loginform";

const LoginPage = () => {
  return (
    <div className="flex min-h-svh w-full items-center justify-center bg-background p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-md">
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
