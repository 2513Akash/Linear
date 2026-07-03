import { Contact } from '../types/Contact';
import { contacts } from '../data/mockContacts';

export function getContacts(): Contact[] {
  return contacts;
}
