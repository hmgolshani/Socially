import type { ComponentProps } from "react";
import { Link, useNavigate } from "react-router";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/schemas/auth.ts";
import type { LoginFormValues } from "@/types/auth.ts";
import { useForm } from "react-hook-form";
import { useLogin } from "@/hooks/auth/useLogin.ts";
import toast from "react-hot-toast";
import { isAxiosError } from "axios";

export function LoginForm({ className, ...props }: ComponentProps<"div">) {
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { mutate, isPending } = useLogin();

  const navigate = useNavigate();

  const onSubmit = (value:LoginFormValues) => {
    mutate(value, {
      onSuccess: () => {
        toast.success("Logged in successfully");
        navigate("/",{replace:true})
      },
      onError: (error) => {
        if (isAxiosError(error)) {
          const data = error.response?.data;
          toast.error(
            (typeof data?.error === "string" ? data.error : data?.message) ||"Login failed. Please try again "
          );
        } else {
          toast.error("Something went wrong.");
        }
      },
    });
  };

  const { errors } = form.formState;

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form
            className="p-6 md:p-8"
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
          >
            <FieldGroup className="gap-6">
              <div className="flex flex-col gap-2 text-center">
                <h1 className="text-2xl font-bold">Welcome back</h1>
                <p className="text-sm text-muted-foreground">
                  Login to your Socially account
                </p>
              </div>

              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="m@example.com"
                  aria-invalid={!!errors.email}
                  {...form.register("email")}
                />
                <FieldError errors={[errors.email]} />
              </Field>

              <Field data-invalid={!!errors.password}>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  aria-invalid={!!errors.password}
                  {...form.register("password")}
                />
                <FieldError errors={[errors.password]} />
              </Field>

              <Button type="submit" loading={isPending} className="w-full cursor-pointer">
                Login
              </Button>

              <FieldDescription className="text-center">
                Don&apos;t have an account?{" "}
                <Link
                  to="/register"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Sign up
                </Link>
              </FieldDescription>
            </FieldGroup>
          </form>

          <div className="hidden bg-muted md:block" aria-hidden="true" />
        </CardContent>
      </Card>

      <p className="px-4 text-center text-xs leading-relaxed text-muted-foreground">
        By clicking continue, you agree to our{" "}
        <span className="underline underline-offset-4">Terms of Service</span>{" "}
        and <span className="underline underline-offset-4">Privacy Policy</span>
        .
      </p>
    </div>
  );
}
