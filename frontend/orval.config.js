module.exports = {
  travelboard: {
    input: "http://localhost:8080/api.json",
    output: {
      mode: "tags-split",
      target: "src/api/generated/index.ts",
      schemas: "src/api/generated/models",
      client: "react-query",
      override: {
        mutator: {
          path: "src/api/mutator.ts",
          name: "customInstance",
        },
      },
    },
  },
};
