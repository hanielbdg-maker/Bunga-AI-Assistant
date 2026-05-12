import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  where,
  onSnapshot,
  getDoc,
  setDoc,
  serverTimestamp,
  Timestamp,
  getDocFromServer
} from 'firebase/firestore';
import { db, auth } from './firebase';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export const dbService = {
  async testConnection() {
    try {
      // Small test to verify connection and auth
      await getDocFromServer(doc(db, '_connection_test_', 'ping'));
    } catch (error) {
      if (error instanceof Error && error.message.includes('the client is offline')) {
        console.error("Please check your Firebase configuration.");
      }
    }
  },

  async add(path: string, data: any) {
    try {
      return await addDoc(collection(db, path), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        userId: auth.currentUser?.uid
      });
    } catch (e) {
      handleFirestoreError(e, OperationType.CREATE, path);
    }
  },

  async set(path: string, id: string, data: any, merge = false) {
    try {
      const ref = doc(db, path, id);
      return await setDoc(ref, {
        ...data,
        updatedAt: serverTimestamp(),
        // Only set createdAt if it's a new document and not merging
        ...(!merge ? { createdAt: serverTimestamp() } : {})
      }, { merge });
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `${path}/${id}`);
    }
  },

  async update(path: string, id: string, data: any) {
    try {
      const ref = doc(db, path, id);
      return await updateDoc(ref, {
        ...data,
        updatedAt: serverTimestamp()
      });
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, `${path}/${id}`);
    }
  },

  async delete(path: string, id: string) {
    try {
      return await deleteDoc(doc(db, path, id));
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, `${path}/${id}`);
    }
  },

  async get(path: string, id: string) {
    try {
      const snapshot = await getDoc(doc(db, path, id));
      return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, `${path}/${id}`);
    }
  },

  async list(path: string, conditions: { field: string, operator: any, value: any }[] = []) {
    try {
      let q = query(collection(db, path), where('userId', '==', auth.currentUser?.uid));
      for (const cond of conditions) {
        q = query(q, where(cond.field, cond.operator, cond.value));
      }
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (e) {
      handleFirestoreError(e, OperationType.LIST, path);
    }
  },

  subscribe(path: string, callback: (data: any[]) => void, conditions: { field: string, operator: any, value: any }[] = []) {
    let q = query(collection(db, path), where('userId', '==', auth.currentUser?.uid));
    for (const cond of conditions) {
      q = query(q, where(cond.field, cond.operator, cond.value));
    }
    
    return onSnapshot(q, (snapshot) => {
      callback(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (e) => {
      handleFirestoreError(e, OperationType.LIST, path);
    });
  }
};
