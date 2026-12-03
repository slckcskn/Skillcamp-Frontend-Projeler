import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const USERS_FILE = path.join(__dirname, '../data/users.json');
export const NOTES_FILE = path.join(__dirname, '../data/notes.json');
