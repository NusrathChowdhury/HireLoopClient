import type { Metadata } from "next"

import { AuthForm } from "@/components/auth-form"
import { authClient } from "@/lib/auth-client";

export const metadata: Metadata = {
  title: "Sign Up — HireLoop",
  description: "Create your HireLoop account.",
}

export default function SignUpPage() {

    const handleSignUp = async(data) => {
        const { data: signUpResponse, error } = await authClient.signUp.email({
    name: "John Doe", // required, The name of the user.
    email: "john.doe@example.com", // required, The email address of the user.
    password: "password1234", // required, The password of the user. It should be at least 8 characters long and max 128 by default.
    image: "https://example.com/image.png", // An optional profile image of the user.
    callbackURL: "https://example.com/callback", // An optional URL to redirect to after the user signs up.
});

    }

  return <AuthForm mode="sign-up" onSignUp={handleSignUp} />
}
