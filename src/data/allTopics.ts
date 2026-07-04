import type { Topic } from '../types';
import { domain1Topics } from './domain1';
import { domain2Topics } from './domain2';
import { domain3Topics } from './domain3';
import { domain4Topics } from './domain4';
import { domain5Topics } from './domain5';
import { domain6Topics } from './domain6';
import { domain7Topics } from './domain7';

export const allTopics: Topic[] = [
  ...domain1Topics,
  ...domain2Topics,
  ...domain3Topics,
  ...domain4Topics,
  ...domain5Topics,
  ...domain6Topics,
  ...domain7Topics,
];

export function getTopicById(id: string): Topic | undefined {
  return allTopics.find((t) => t.id === id);
}

export function getTopicsByDomain(domainId: string): Topic[] {
  return allTopics.filter((t) => t.domainId === domainId);
}
