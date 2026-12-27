import { requireOptionalNativeModule } from 'expo';
import type { ExpoSpeechRecognitionModule } from 'expo-speech-recognition';

// Expo Go no incluye este módulo nativo: ahí devolvemos null y la app pasa a autoevaluación.
export const recognizer: typeof ExpoSpeechRecognitionModule | null = requireOptionalNativeModule(
  'ExpoSpeechRecognition',
)
  ? require('expo-speech-recognition').ExpoSpeechRecognitionModule
  : null;
