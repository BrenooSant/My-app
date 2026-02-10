import { Redirect } from "expo-router";

export default function Index() {
  // depois você troca isso por AsyncStorage / Auth
  const hasSeenOnboarding = false;

  if (!hasSeenOnboarding) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(tabs)" />;
}