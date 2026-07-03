import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getContacts } from '../services/contactsService';

export function useContacts(searchValue: string) {
  const contacts = useMemo(() => getContacts(), []);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedContactId = searchParams.get('contact') ?? contacts[0]?.id ?? '';

  const filteredContacts = useMemo(() => {
    const normalizedQuery = searchValue.trim().toLowerCase();

    if (!normalizedQuery) {
      return contacts;
    }

    return contacts.filter((contact) => {
      const searchableValue = `${contact.name} ${contact.email} ${contact.company} ${contact.role}`.toLowerCase();
      return searchableValue.includes(normalizedQuery);
    });
  }, [contacts, searchValue]);

  const selectedContact = useMemo(
    () => contacts.find((contact) => contact.id === selectedContactId) ?? filteredContacts[0] ?? contacts[0],
    [contacts, filteredContacts, selectedContactId],
  );

  const selectContact = (contactId: string) => {
    setSearchParams({ contact: contactId });
  };

  return {
    contacts: filteredContacts,
    selectedContact,
    selectContact,
  };
}
