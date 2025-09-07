
import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: 아래 firebaseConfig 객체를 실제 Firebase 프로젝트 설정으로 교체해주세요.
// Firebase 콘솔 -> 프로젝트 설정 (톱니바퀴 아이콘) -> 일반 탭 -> 내 앱 섹션에서 확인할 수 있습니다.
const firebaseConfig = {
  apiKey: "AIzaSyAQ_waD41zGJJnNkZQC6zL8g8Xi4Dx5WRs",
  authDomain: "jongdalshop.firebaseapp.com",
  projectId: "jongdalshop",
  storageBucket: "jongdalshop.appspot.com",
  messagingSenderId: "572305721228", // Firebase 콘솔의 동일한 위치에서 찾을 수 있습니다.
  appId: "1:572305721228:web:2123590898aa09f0c338a9" // Firebase 콘솔의 동일한 위치에서 찾을 수 있습니다.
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
