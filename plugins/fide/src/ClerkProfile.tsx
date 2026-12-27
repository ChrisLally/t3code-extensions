import { useClerk } from "@clerk/react";
import { ClerkContextProvider } from "@clerk/shared/react";
import {
  UserProfileAccountPanel,
  UserProfileProvider,
  UserProfileSecurityPanel,
} from "@clerk/ui/experimental";

export default function ClerkProfile({ security = false }: { readonly security?: boolean }) {
  // The bundled panels have their own React context. Reuse T3’s signed-in Clerk instance.
  const clerk = useClerk();
  return (
    <ClerkContextProvider clerk={clerk} clerkStatus={clerk.status}>
      <UserProfileProvider>
        {security ? <UserProfileSecurityPanel /> : <UserProfileAccountPanel />}
      </UserProfileProvider>
    </ClerkContextProvider>
  );
}
