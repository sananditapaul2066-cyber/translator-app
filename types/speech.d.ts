// Minimal ambient types for the (still non-standard) Web Speech API,
// since TypeScript's lib.dom does not ship them yet.
interface Window {
  SpeechRecognition?: any;
  webkitSpeechRecognition?: any;
}
