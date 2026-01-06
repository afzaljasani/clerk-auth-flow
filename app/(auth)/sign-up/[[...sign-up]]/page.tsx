import { SignUp } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function SignUpPage() {
  const { userId } = await auth();

  // If user is already signed in, redirect to profile completion
  if (userId) {
    redirect("/complete-profile");
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-8 px-4 bg-gray-50">
      <h1 className="text-2xl font-bold mb-6 text-gray-900">Create your account</h1>
      <SignUp
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "shadow-lg bg-white",
            headerTitle: "text-gray-900",
            headerSubtitle: "text-gray-600",
            socialButtonsBlockButton: "text-gray-700 border-gray-300",
            formButtonPrimary: "bg-blue-600 hover:bg-blue-700",
            footerActionLink: "text-blue-600 hover:text-blue-800",
            formFieldLabel: "text-gray-700",
            formFieldInput: "text-gray-900 border-gray-300",
            identityPreviewText: "text-gray-900",
            formResendCodeLink: "text-blue-600 hover:text-blue-800",
          },
        }}
        routing="path"
        path="/sign-up"
        signInUrl="/sign-in"
        afterSignUpUrl="/complete-profile"
      />
    </div>
  );
}

