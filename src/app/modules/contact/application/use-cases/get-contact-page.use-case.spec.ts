import { describe, expect, it } from 'vitest';
import { StaticContactPageRepository } from '../../infrastructure/adapters/static-contact-page.repository';
import { ManagedContactPage } from '../../domain/models/contact-page';
import { ManagedContactPageRepository } from '../../domain/ports/managed-contact-page.repository';
import { GetContactPageUseCase } from './get-contact-page.use-case';

const JUANA = '5b2f7c1e-0d4a-4c3e-9a51-1f6e2c8b0a01';

const managed: ManagedContactPage = {
  banner: { title: 'Talk to Us', subtitle: 'We answer fast.', imageUrl: null },
  team: {
    title: 'Team',
    subtitle: '',
    people: [
      { id: 'new-1', name: 'Ana', role: 'Sales', whatsapp: '+593 1234567', email: 'ana@x.com', photoUrl: 'https://api/media/a.jpg' },
      { id: 'new-2', name: 'Luis', role: 'Sales', whatsapp: '+593 1234567', email: 'luis@x.com', photoUrl: null },
      { id: JUANA, name: 'Juana C', role: 'Head', whatsapp: '+593 1234567', email: 'j@x.com', photoUrl: null },
    ],
  },
  hours: { label: 'Hours:', text: 'Mon–Fri' },
};

class FakeManaged extends ManagedContactPageRepository {
  constructor(private readonly result: ManagedContactPage | Error) {
    super();
  }
  override async get() {
    if (this.result instanceof Error) throw this.result;
    return this.result;
  }
}

const run = (result: ManagedContactPage | Error) =>
  new GetContactPageUseCase(new StaticContactPageRepository(), new FakeManaged(result)).execute();

describe('GetContactPageUseCase', () => {
  it('pone lo editado en el admin sobre el contenido por defecto', async () => {
    const page = await run(managed);
    expect(page.banner).toEqual({ title: 'Talk to Us', subtitle: 'We answer fast.', image: 'images/page-banner.jpg' });
    expect(page.hours).toEqual({ label: 'Hours:', text: 'Mon–Fri' });
    expect(page.form.title).toBe('Send us a Message'); // lo no editable sigue igual
    expect(page.team.people.map((p) => [p.name, p.photo])).toEqual([
      ['Ana', 'https://api/media/a.jpg'],
      ['Luis', ''], // sin foto: marcador
      ['Juana C', ''],
    ]);
  });

  it('usa la imagen del banner subida en el admin', async () => {
    const page = await run({ ...managed, banner: { ...managed.banner, imageUrl: 'https://api/media/b.jpg' } });
    expect(page.banner.image).toBe('https://api/media/b.jpg');
  });

  it('si el backend falla, muestra el contenido por defecto', async () => {
    const page = await run(new Error('offline'));
    expect(page.banner.title).toBe('Contact Us');
    expect(page.team.people.map((p) => p.name)).toEqual(['Juana Cabrera', 'Thais Espinosa']);
  });
});
