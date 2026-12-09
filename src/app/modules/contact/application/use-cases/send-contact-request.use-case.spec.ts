import { ContactRequest } from '../../domain/models/contact-request';
import { ContactRepository } from '../../domain/ports/contact.repository';
import { SendContactRequestUseCase } from './send-contact-request.use-case';

class FakeContactRepository extends ContactRepository {
  readonly sent: ContactRequest[] = [];
  override async send(request: ContactRequest): Promise<void> {
    this.sent.push(request);
  }
}

describe('SendContactRequestUseCase', () => {
  it('envía la solicitud válida al repositorio', async () => {
    const repo = new FakeContactRepository();
    await new SendContactRequestUseCase(repo).execute({
      name: 'Ana',
      email: 'ana@mail.com',
      message: 'Quiero más información',
    });
    expect(repo.sent).toHaveLength(1);
  });

  it('no llama al repositorio si los datos son inválidos', async () => {
    const repo = new FakeContactRepository();
    await expect(
      new SendContactRequestUseCase(repo).execute({ name: '', email: 'x', message: '' }),
    ).rejects.toThrow();
    expect(repo.sent).toHaveLength(0);
  });
});
