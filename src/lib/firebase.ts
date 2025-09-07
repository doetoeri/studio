
import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: 아래 firebaseConfig 객체를 실제 Firebase 프로젝트 설정으로 교체해주세요.
// Firebase 콘솔 -> 프로젝트 설정 (톱니바퀴 아이콘) -> 일반 탭에서 확인할 수 있습니다.
const firebaseConfig = {
  apiKey: "AIzaSyC...YI",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID"
};

// Firebase 앱이 이미 초기화되었는지 확인하여 중복 초기화를 방지합니다.
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

const db = getFirestore(app);

export { db };
