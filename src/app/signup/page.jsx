"use client";
import { authClient } from "@/lib/auth-client";
import {
  Button,
  Card,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  Separator,
  TextField,
} from "@heroui/react";
import { Check } from "lucide-react";
import { redirect } from "next/navigation";
import { FaGoogle } from "react-icons/fa";

const SignupPage = () => {
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const signupData = Object.fromEntries(formData.entries());
    //   console.log(data);

    const { data, error } = await authClient.signUp.email({
      name: signupData.name,
      email: signupData.email,
      image: signupData.image,
      password: signupData.password,
    });
    if (data) {
      redirect("/");
    }
    if (error) {
      alert("error messgess");
    }
  };
  const handleGoogleSignin = async () => {
    await authClient.signIn.social({
      provider: "google",
    });
  };

  return (
    <div className="max-w-7xl mx-auto mt-10">
      <div className="text-center my-3">
        <h1 className="text-2xl font-semibold">Create Account</h1>
        <p className="text-sm font-normal">
          Start your adventure with Wanderlust
        </p>
      </div>
      <Card className="border rounded-none">
        <Form onSubmit={onSubmit} className="flex w-96 flex-col gap-4">
          <TextField name="name" type="text">
            <Label>Full Name</Label>
            <Input placeholder="Enter your name" />
            <FieldError />
          </TextField>
          <TextField name="image" type="url">
            <Label>Image</Label>
            <Input placeholder="Enter your image url" />
            <FieldError />
          </TextField>
          <TextField isRequired name="email" type="email">
            <Label>Email</Label>
            <Input placeholder="Enter your email" />
            <FieldError />
          </TextField>
          <TextField isRequired name="password" type="password">
            <Label>Password</Label>
            <Input placeholder="Enter your password" />
            <Description>
              Must be at least 8 characters with 1 uppercase and 1 number
            </Description>
            <FieldError />
          </TextField>
          <div className="flex justify-center w-full">
            <Button className="w-full" type="submit">
              <Check />
              Submit
            </Button>
          </div>
        </Form>
        <div className="flex justify-center items-center gap-3">
          <div className="whitespace-nowrap">
            <p>Or signUp with</p>
          </div>
        </div>
        <div>
          <Button onClick={handleGoogleSignin} className="w-full">
            <FaGoogle /> Sign Up With Google
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default SignupPage;
