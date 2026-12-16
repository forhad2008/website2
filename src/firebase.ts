import {initializeApp} from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type Unsubscribe,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import {
  DEFAULT_SITE_CONTENT,
  type SiteContent,
} from './data/courseData';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({prompt: 'select_account'});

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
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export function subscribeToAuth(
  callback: (user: User | null) => void,
): Unsubscribe {
  return onAuthStateChanged(auth, callback);
}

export async function signInAdminWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutAdmin(): Promise<void> {
  await signOut(auth);
}

export async function verifyAdminAccess(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  const path = 'adminStatus/check';
  try {
    await getDoc(doc(db, 'adminStatus', 'check'));
    return true;
  } catch (error) {
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as {code?: unknown}).code)
        : '';
    const msg = error instanceof Error ? error.message.toLowerCase() : '';
    if (
      code === 'permission-denied' ||
      msg.includes('permission-denied') ||
      msg.includes('missing or insufficient permissions')
    ) {
      return false;
    }
    handleFirestoreError(error, OperationType.GET, path);
  }
}

function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function sanitizeSiteContentForFirestore(content: SiteContent): SiteContent {
  const safeCourses = (content.courses.length > 0
    ? content.courses
    : DEFAULT_SITE_CONTENT.courses
  ).slice(0, 12);

  return {
    noticeText: clampString(content.noticeText, 300),
    courses: safeCourses,
    schedules: {
      foundation: {
        label: clampString(content.schedules.foundation.label || 'Spoken & Foundation', 120),
        timing: clampString(content.schedules.foundation.timing, 120),
        days: clampString(content.schedules.foundation.days, 160),
        mode: clampString(content.schedules.foundation.mode, 160),
        focus: clampString(content.schedules.foundation.focus, 500),
        cohortCap: clampString(content.schedules.foundation.cohortCap, 160),
      },
      academic: {
        label: clampString(content.schedules.academic.label || 'HSC & Admission', 120),
        timing: clampString(content.schedules.academic.timing, 120),
        days: clampString(content.schedules.academic.days, 160),
        mode: clampString(content.schedules.academic.mode, 160),
        focus: clampString(content.schedules.academic.focus, 500),
        cohortCap: clampString(content.schedules.academic.cohortCap, 160),
      },
      ielts: {
        label: clampString(content.schedules.ielts.label || 'IELTS & Executive', 120),
        timing: clampString(content.schedules.ielts.timing, 120),
        days: clampString(content.schedules.ielts.days, 160),
        mode: clampString(content.schedules.ielts.mode, 160),
        focus: clampString(content.schedules.ielts.focus, 500),
        cohortCap: clampString(content.schedules.ielts.cohortCap, 160),
      },
    },
    testimonials: content.testimonials.slice(0, 50),
    faqs: content.faqs.slice(0, 50),
    centerLocation: {
      cityLabel: clampString(
        content.centerLocation.cityLabel || DEFAULT_SITE_CONTENT.centerLocation.cityLabel,
        200,
      ),
      areaDetail: clampString(content.centerLocation.areaDetail, 400),
      landmarkNote: clampString(content.centerLocation.landmarkNote, 400),
      visitingHours: clampString(content.centerLocation.visitingHours, 200),
      googleMapsUrl: clampString(content.centerLocation.googleMapsUrl, 600),
    },
  };
}

export function subscribeToSiteContent(
  onData: (content: SiteContent | null) => void,
  onError: (err: Error) => void,
): Unsubscribe {
  const path = 'siteConfig/main';
  return onSnapshot(
    doc(db, 'siteConfig', 'main'),
    (snapshot) => {
      if (!snapshot.exists()) {
        onData(null);
        return;
      }
      const data = snapshot.data() as Partial<SiteContent>;
      onData({
        noticeText:
          typeof data.noticeText === 'string'
            ? data.noticeText
            : DEFAULT_SITE_CONTENT.noticeText,
        courses:
          Array.isArray(data.courses) && data.courses.length > 0
            ? data.courses
            : DEFAULT_SITE_CONTENT.courses,
        schedules:
          data.schedules &&
          data.schedules.foundation &&
          data.schedules.academic &&
          data.schedules.ielts
            ? data.schedules
            : DEFAULT_SITE_CONTENT.schedules,
        testimonials: Array.isArray(data.testimonials)
          ? data.testimonials
          : DEFAULT_SITE_CONTENT.testimonials,
        faqs: Array.isArray(data.faqs) ? data.faqs : DEFAULT_SITE_CONTENT.faqs,
        centerLocation:
          data.centerLocation && data.centerLocation.cityLabel
            ? data.centerLocation
            : DEFAULT_SITE_CONTENT.centerLocation,
      });
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    },
  );
}

export async function saveSiteContentToCloud(content: SiteContent): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.email) {
    throw new Error('অ্যাডমিন Google অ্যাকাউন্ট দিয়ে সাইন-ইন করা আবশ্যক।');
  }
  const path = 'siteConfig/main';
  const sanitized = sanitizeSiteContentForFirestore(content);
  try {
    await setDoc(doc(db, 'siteConfig', 'main'), {
      ...sanitized,
      updatedAt: serverTimestamp(),
      updatedByUid: user.uid,
      updatedByEmail: user.email,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
