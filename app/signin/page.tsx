import { SignInForm } from "./signin-form";

export default function SignInPage() {
  const enabledProviders = [
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET ? "google" : null,
    process.env.FACEBOOK_CLIENT_ID && process.env.FACEBOOK_CLIENT_SECRET ? "facebook" : null,
    process.env.GITHUB_ID && process.env.GITHUB_SECRET ? "github" : null,
  ].filter((id): id is string => Boolean(id));

  return <SignInForm enabledProviders={enabledProviders} />;
}
