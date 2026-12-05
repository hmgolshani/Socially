import  { type ComponentProps, useState } from "react";
import { Link, useNavigate } from "react-router";
import { cn } from "@/lib/utils.ts";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription, FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import type { RegisterFormValues } from "@/types/auth.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/schemas/auth.ts";
import { useRegister } from "@/hooks/auth/useRegister.ts";
import toast from "react-hot-toast";
import { isAxiosError } from "axios";
import { Eye, EyeOff } from "lucide-react";

export function SignupForm({ className, ...props }: ComponentProps<"div">) {
  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const { mutate, isPending } = useRegister();

  const navigate = useNavigate();

  const onSubmit = (value:RegisterFormValues) => {
    mutate(value, {
      onSuccess: () => {
        toast.success("Account created successfully");
        navigate("/", { replace: true });
      },
      onError: (error) => {
        if (isAxiosError(error)) {
          toast.error(
            error.response?.data?.message || "Registration failed . Please try again.",
          );
        } else {
          toast.error("Something went wrong.");
        }
      },
    });
  }
  
  const {errors} =form.formState;
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0">
          <form
            className="p-6 md:px-10 md:py-12"
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
          >
            <FieldGroup className="gap-6">
              <div className="flex flex-col gap-2 text-center">
                <h1 className="text-3xl font-bold">Create your account</h1>
                <p className="text-sm text-muted-foreground">
                  Join Socially and start sharing your moments.{" "}
                </p>
              </div>

              <Field data-invalid={!!errors.name}>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your name"
                  className="h-11"
                  {...form.register("name")}
                  aria-invalid={!!errors.name}
                />
                <FieldError errors={[errors.name]} />
              </Field>

              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="m@example.com"
                  className="h-11"
                  {...form.register("email")}
                  aria-invalid={!!errors.email}
                />
                <FieldError errors={[errors.email]} />
              </Field>

              <Field data-invalid={!!errors.password}>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    aria-invalid={!!errors.password}
                    className="h-11 pr-10"
                    {...form.register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex cursor-pointer items-center text-muted-foreground hover:text-foreground"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <FieldError errors={[errors.password]} />
              </Field>

              <Button
                type="submit"

                loading={isPending}
                className="h-11 w-full cursor-pointer"
              >
                Create Account
              </Button>

              <FieldDescription className="text-center">
                Already on Socially?{" "}
                <Link
                  to="/login"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Log in
                </Link>
              </FieldDescription>
            </FieldGroup>
          </form>

          <div className="hidden bg-muted md:block" aria-hidden="true" />
        </CardContent>
      </Card>
    </div>
  );
}
