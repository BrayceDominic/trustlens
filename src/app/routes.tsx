import { createBrowserRouter } from "react-router";
import { SplashScreen } from "./components/SplashScreen";
import { HomeScreen } from "./components/HomeScreen";
import { LoadingScreen } from "./components/LoadingScreen";
import { ResultRiskScreen } from "./components/ResultRiskScreen";
import { ResultSafeScreen } from "./components/ResultSafeScreen";
import { EducationScreen } from "./components/EducationScreen";
import { VoiceAssistantScreen } from "./components/VoiceAssistantScreen";
import { ScanCameraScreen } from "./components/ScanCameraScreen";
import { CheckSMSScreen } from "./components/CheckSMSScreen";
import { CheckLinkScreen } from "./components/CheckLinkScreen";
import { ReportScamScreen } from "./components/ReportScamScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashScreen,
  },
  {
    path: "/home",
    Component: HomeScreen,
  },
  {
    path: "/loading",
    Component: LoadingScreen,
  },
  {
    path: "/result-risk",
    Component: ResultRiskScreen,
  },
  {
    path: "/result-safe",
    Component: ResultSafeScreen,
  },
  {
    path: "/education",
    Component: EducationScreen,
  },
  {
    path: "/voice",
    Component: VoiceAssistantScreen,
  },
  {
    path: "/scan-camera",
    Component: ScanCameraScreen,
  },
  {
    path: "/check-sms",
    Component: CheckSMSScreen,
  },
  {
    path: "/check-link",
    Component: CheckLinkScreen,
  },
  {
    path: "/report-scam",
    Component: ReportScamScreen,
  },
]);