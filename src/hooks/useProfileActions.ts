import { updateProfile } from "firebase/auth";
import { useState } from "react";
import { useUser } from "reactfire";
import useUserActions from "./useUserActions";

const useProfileActions = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { data: user } = useUser();

  const createOrUpdate = useUserActions();

  const updateUserProfile = async (data: {
    displayName?: string;
    photoURL?: string;
  }) => {
    if (!user) {
      throw new Error("User is not authenticated");
    }

    setIsLoading(true);

    try {
      await updateProfile(user, {
        displayName: data.displayName || user.displayName,
        photoURL: data.photoURL || user.photoURL,
      });

      await createOrUpdate({
        ...user,
        ...data,
      });

      return {
        success: true,
      };
    } catch (error) {
      console.log("Error updating profile", error);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    updateProfile: updateUserProfile,
    isLoading,
  };
};

export default useProfileActions;
