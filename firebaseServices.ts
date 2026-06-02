import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  serverTimestamp 
} from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "./firebase";
import { ProjectData, Message, AutomationItem } from "../context/PortfolioContext";

// --- HERO SECTION CONTENT ---
export async function getHeroContent() {
  const path = "hero_content";
  try {
    const docRef = doc(db, path, "landing");
    const snapshot = await getDoc(docRef);
    if (snapshot.exists()) {
      return snapshot.data();
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${path}/landing`);
    return null;
  }
}

export async function updateHeroContent(content: { titleName: string; tagline: string; bio: string; technologies?: string }) {
  const path = "hero_content";
  try {
    const docRef = doc(db, path, "landing");
    await setDoc(docRef, {
      ...content,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${path}/landing`);
  }
}

// --- ABOUT SECTION BIOGRAPHY ---
export async function getAboutContent() {
  const path = "about";
  try {
    const docRef = doc(db, path, "biography");
    const snapshot = await getDoc(docRef);
    if (snapshot.exists()) {
      return snapshot.data();
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${path}/biography`);
    return null;
  }
}

export async function updateAboutContent(content: { title: string; desc1: string; desc2: string }) {
  const path = "about";
  try {
    const docRef = doc(db, path, "biography");
    await setDoc(docRef, content);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${path}/biography`);
  }
}

// --- FEATURED PROJECTS ---
export async function getProjects(): Promise<ProjectData[]> {
  const path = "projects";
  try {
    const colRef = collection(db, path);
    const q = query(colRef);
    const snapshot = await getDocs(q);
    const results: ProjectData[] = [];
    snapshot.forEach((d) => {
      const data = d.data();
      results.push({
        id: d.id,
        name: data.name || "",
        description: data.description || "",
        category: data.category || "",
        tags: data.tags || [],
        metrics: data.metrics || "",
        image: data.image || "",
        status: data.status || "Completed",
      });
    });
    return results;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

export async function createProject(proj: Omit<ProjectData, "id"> & { id?: string }): Promise<string> {
  const path = "projects";
  try {
    const { id, ...data } = proj;
    if (id) {
      const docRef = doc(db, path, id);
      await setDoc(docRef, data);
      return id;
    } else {
      const colRef = collection(db, path);
      const docRef = await addDoc(colRef, data);
      return docRef.id;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
    throw error;
  }
}

export async function updateProject(id: string, proj: Partial<ProjectData>) {
  const path = "projects";
  try {
    const docRef = doc(db, path, id);
    await updateDoc(docRef, proj);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${path}/${id}`);
    throw error;
  }
}

export async function deleteProject(id: string) {
  const path = "projects";
  try {
    const docRef = doc(db, path, id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${path}/${id}`);
    throw error;
  }
}

// --- SOCIAL LINKS ---
export async function getSocialLinks() {
  const path = "social_links";
  try {
    const docRef = doc(db, path, "handles");
    const snapshot = await getDoc(docRef);
    if (snapshot.exists()) {
      return snapshot.data();
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${path}/handles`);
    return null;
  }
}

export async function updateSocialLinks(links: { 
  linkedin?: string; 
  instagram?: string; 
  github?: string; 
  email?: string; 
  cvUrl?: string; 
}) {
  const path = "social_links";
  try {
    const docRef = doc(db, path, "handles");
    await setDoc(docRef, links, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${path}/handles`);
  }
}

// --- SERVICES SECTION ---
export async function getServices() {
  const path = "services";
  try {
    const colRef = collection(db, path);
    const snapshot = await getDocs(colRef);
    const results: any[] = [];
    snapshot.forEach((d) => {
      results.push({ id: d.id, ...d.data() });
    });
    return results;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

export async function seedService(id: string, service: any) {
  const path = "services";
  try {
    const docRef = doc(db, path, id);
    await setDoc(docRef, service);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${path}/${id}`);
  }
}

// --- SKILLS SECTION ---
export async function getSkills() {
  const path = "skills";
  try {
    const colRef = collection(db, path);
    const snapshot = await getDocs(colRef);
    const results: any[] = [];
    snapshot.forEach((d) => {
      results.push({ id: d.id, ...d.data() });
    });
    return results;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

export async function seedSkill(id: string, skill: any) {
  const path = "skills";
  try {
    const docRef = doc(db, path, id);
    await setDoc(docRef, skill);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${path}/${id}`);
  }
}

export async function createSkill(skill: any & { id?: string }) {
  const path = "skills";
  try {
    const { id, ...data } = skill;
    if (id) {
      const docRef = doc(db, path, id);
      await setDoc(docRef, data);
      return id;
    } else {
      const colRef = collection(db, path);
      const docRef = await addDoc(colRef, data);
      return docRef.id;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    throw error;
  }
}

export async function updateSkill(id: string, skill: any) {
  const path = "skills";
  try {
    const docRef = doc(db, path, id);
    await setDoc(docRef, skill, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${path}/${id}`);
    throw error;
  }
}

export async function deleteSkill(id: string) {
  const path = "skills";
  try {
    const docRef = doc(db, path, id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${path}/${id}`);
    throw error;
  }
}

// --- CONTACT INBOUND MESSAGES ---
export async function saveContactMessage(msg: {
  name: string;
  email: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
}) {
  const path = "messages";
  try {
    const colRef = collection(db, path);
    const payload = {
      ...msg,
      company: msg.company || "",
      service: msg.service || "",
      budget: msg.budget || "",
      createdAt: new Date().toISOString(),
    };
    const docRef = await addDoc(colRef, payload);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
    throw error;
  }
}

// --- AUTOMATION GALLERY ---
export async function getAutomations(): Promise<AutomationItem[]> {
  const path = "automations";
  try {
    const colRef = collection(db, path);
    const q = query(colRef);
    const snapshot = await getDocs(q);
    const results: AutomationItem[] = [];
    snapshot.forEach((d) => {
      const data = d.data();
      results.push({
        id: d.id,
        title: data.title || "",
        description: data.description || "",
        image: data.image || "",
        tools: data.tools || [],
        metrics: data.metrics || "",
        useCase: data.useCase || "",
        highlights: data.highlights || [],
      });
    });
    return results;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

export async function createAutomation(item: Omit<AutomationItem, "id"> & { id?: string }): Promise<string> {
  const path = "automations";
  try {
    const { id, ...data } = item;
    if (id) {
      const docRef = doc(db, path, id);
      await setDoc(docRef, data);
      return id;
    } else {
      const colRef = collection(db, path);
      const docRef = await addDoc(colRef, data);
      return docRef.id;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
    throw error;
  }
}

export async function updateAutomation(id: string, item: Partial<AutomationItem>) {
  const path = "automations";
  try {
    const docRef = doc(db, path, id);
    await updateDoc(docRef, item);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${path}/${id}`);
    throw error;
  }
}

export async function deleteAutomation(id: string) {
  const path = "automations";
  try {
    const docRef = doc(db, path, id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${path}/${id}`);
    throw error;
  }
}
