/**
 * Lets TypeScript import .gql files. The react builder turns each file
 * into a GraphQL document (DocumentNode) ready for useQuery / useMutation.
 */
declare module '*.gql' {
  import type { DocumentNode } from 'graphql'

  const schema: DocumentNode

  export default schema
}
