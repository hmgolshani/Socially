import { LoginForm } from "@/components/forms/LoginForm";
import DotGrid from "@/components/shared/DotGrid.tsx";


const LoginPage = () => {
  return (
    <div className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-background p-6 md:p-10">
      <div className="absolute inset-0 opacity-80" aria-hidden="true">
        <DotGrid
          dotSize={1.5}
          gap={16}
          baseColor="var(--border)"
          activeColor="var(--muted-foreground)"
          proximity={100}
        />
      </div>
      <div className="relative z-10 w-full max-w-sm md:max-w-lg">
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
