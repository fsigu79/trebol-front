import { LandingContent } from '../models/landing-content';

export abstract class LandingContentRepository {
  abstract get(): Promise<LandingContent>;
}
