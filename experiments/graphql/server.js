# GraphQL experiment (RFC-025 — rejected)

const { ApolloServer, gql } = require('apollo-server-express');

const typeDefs = gql`
  type Query {
    merchant(id: ID!): Merchant
    invoices(merchantId: ID!): [Invoice]
  }
  type Merchant { id: ID!, name: String }
  type Invoice { id: ID!, amount: String, status: String }
`;

const resolvers = {
  Query: {
    merchant: (_, { id }) => ({ id, name: 'Acme' }),
    invoices: () => [],
  },
};

// Never mounted in production — REST chosen per ADR-009
module.exports = { typeDefs, resolvers, ApolloServer };
