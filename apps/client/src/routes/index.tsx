import {createFileRoute} from "@tanstack/react-router";
import {Container, Flex, Heading, Text} from "@radix-ui/themes";
import {
  GoogleLogin,
  useGoogleOneTapLogin,
  CredentialResponse,
  GoogleOAuthProvider,
} from "@react-oauth/google";
import CodingChallengePNG from "../assets/code_challenge.png";

const GOOGLE_AUTH_ID = import.meta.env.NEXT_PUBLIC_GOOGLE_AUTHO_CLIENT_ID!;

function Index() {
  // Handle Google login success (for both button and one-tap)
  const handleLoginSuccess = (credentialResponse: CredentialResponse) => {
    console.log("Google login successful:", credentialResponse);
    const {credential} = credentialResponse;
    if (credential) {
      verifyIdToken(credential);
    }
  };

  // Handle Google login failure
  const handleLoginFailure = () => {
    console.error("Google login failed:");
  };

  // Function to send the ID token to the backend for verification
  const verifyIdToken = async (idToken: string): Promise<void> => {
    try {
      const res = await fetch("/api/verify-google-token", {
        method: "POST",
        body: JSON.stringify({idToken}),
        headers: {"Content-Type": "application/json"},
      });
      const data = await res.json();
      if (data.success) {
        console.log("Token verified:", data.user);
      } else {
        console.error("Verification failed");
      }
    } catch (error) {
      console.error("Error verifying token:", error);
    }
  };

  // Use the Google one-tap login hook
  useGoogleOneTapLogin({
    onSuccess: handleLoginSuccess,
    onError: handleLoginFailure,
  });

  return (
    <Container size="3">
      <div className="signing-container">
        <Flex justify="center" align="center">
          <img
            style={{maxHeight: "500px"}}
            src={CodingChallengePNG}
            alt="Coding Challenge Live"
            className="max-w-full max-h-full object-contain rounded-xl shadow-lg"
          />
        </Flex>

        <Heading align="center" size="8" mt="8">
          Signing to continue enjoying for free
        </Heading>
        <Text color="gray" mt="2" align="center" size="5" as="p">
          Click the button below to sign in and continue.
        </Text>

        <Flex justify="center" mt="6">
          <GoogleLogin
            onSuccess={handleLoginSuccess}
            onError={handleLoginFailure}
          />
        </Flex>
      </div>
    </Container>
  );
}

const IndexProvider = () => {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_AUTH_ID}>
      <Index />
    </GoogleOAuthProvider>
  );
};

export const Route = createFileRoute("/")({
  component: IndexProvider,
});
