import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import type { Prompt } from '../backend';

export function useListPrompts() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  return useQuery<Prompt[]>({
    queryKey: ['prompts'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPrompts();
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
  });
}

export function useGetPrompt(index: bigint) {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  return useQuery<Prompt>({
    queryKey: ['prompt', index.toString()],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getPrompt(index);
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
  });
}

export function useSavePrompt() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ title, content }: { title: string; content: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.savePrompt(title, content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['prompts'] });
    },
  });
}

export function useDeletePrompt() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (index: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deletePrompt(index);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['prompts'] });
    },
  });
}
