import '@testing-library/jest-dom';

// Corrige o erro de TextEncoder/TextDecoder no Jest
import { TextEncoder, TextDecoder } from 'util';
globalThis.TextEncoder = TextEncoder;
globalThis.TextDecoder = TextDecoder;
