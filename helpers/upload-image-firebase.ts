import { app } from "@/firebase/firebase";
import { getDownloadURL, getStorage, ref, uploadBytes } from "firebase/storage";

export const uploadFileToFirebase = async (file: File, path: string) => {
  const storage = getStorage(app);

  // Generate unique filename using original extension
  const extension = file.name.split(".").pop();
  const uniqueId = crypto.randomUUID(); // You can use Date.now() if older browsers are a concern
  const uniqueFileName = `${uniqueId}.${extension}`;

  const fullPath = `${path}/${uniqueFileName}`;
  const storageRef = ref(storage, fullPath);

  await uploadBytes(storageRef, file);
  return await getDownloadURL(storageRef);
};
