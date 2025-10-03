import type { User } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useFirestore } from "reactfire";
import type { UserFirestore } from "../types/User";

const useUserActions = () => {
  const db = useFirestore();

  const createOrUpdate = async (user: User) => {
    if (!user) throw new Error("user not authenticated");

    //Referenciar el documento del usuario en firestore
    const userDocRef = doc(db, "users", user.uid);

    const userData: UserFirestore = {
      email: user.email || "",
      uid: user.uid,
      displayName: user.displayName || "",
      photoUrl: user.photoURL || "",
    };

    return await setDoc(userDocRef, userData, { merge: true });
  };

  return createOrUpdate;
};

export default useUserActions;
