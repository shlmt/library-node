const crudPaths = ({
  path,
  id,
  tag,
  name,
  createSchema,
  updateSchema,
  deleteConflict = false,
  getQueryParameters = [],
  getListResponseSchema,
  getResponseSchema,
}) => ({
  [`${path}`]: {
    get: {
      tags: [tag],
      summary: `List ${name}`,
      ...(getQueryParameters.length > 0 ? { parameters: getQueryParameters } : {}),
      responses: {
        200: {
          description: `${name} list`,
          ...(getListResponseSchema
            ? {
                content: {
                  "application/json": {
                    schema: {
                      type: "array",
                      items: { $ref: `#/components/schemas/${getListResponseSchema}` },
                    },
                  },
                },
              }
            : {}),
        },
      },
    },
    post: {
      tags: [tag],
      summary: `Create ${name.slice(0, -1)}`,
      requestBody: {
        required: true,
        content: { "application/json": { schema: { $ref: `#/components/schemas/${createSchema}` } } },
      },
      responses: {
        201: { description: "Created" },
        400: { description: "Invalid request" },
      },
    },
  },
  [`${path}/{${id}}`]: {
    parameters: [{ name: id, in: "path", required: true, schema: { type: "string" } }],
    get: {
      tags: [tag],
      summary: `Get ${name.slice(0, -1)}`,
      ...(getQueryParameters.length > 0 ? { parameters: getQueryParameters } : {}),
      responses: {
        200: {
          description: "Found",
          ...(getResponseSchema
            ? {
                content: {
                  "application/json": {
                    schema: { $ref: `#/components/schemas/${getResponseSchema}` },
                  },
                },
              }
            : {}),
        },
        404: { description: "Not found" },
      },
    },
    put: {
      tags: [tag],
      summary: `Update ${name.slice(0, -1)}`,
      requestBody: {
        required: true,
        content: { "application/json": { schema: { $ref: `#/components/schemas/${updateSchema}` } } },
      },
      responses: { 200: { description: "Updated" }, 404: { description: "Not found" } },
    },
    delete: {
      tags: [tag],
      summary: `Delete ${name.slice(0, -1)}`,
      responses: {
        204: { description: "Deleted" },
        404: { description: "Not found" },
        ...(deleteConflict ? { 409: { description: "Conflict" } } : {}),
      },
    },
  },
});

const jsonContent = (schema, isArray = false) => {
  const ref = { $ref: `#/components/schemas/${schema}` };
  return { "application/json": { schema: isArray ? { type: "array", items: ref } : ref } };
};

export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Library API",
    version: "1.0.0",
    description: "API for managing library books, members, and book copies.",
  },
  servers: [{ url: "/" }],
  tags: [
    { name: "Auth" },
    { name: "Books" },
    { name: "Members" },
    { name: "Book copies" },
    { name: "Loans" },
  ],
  paths: {
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Log in as the admin",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/LoginInput" } } },
        },
        responses: {
          200: { description: "Logged in", content: jsonContent("AuthResponse") },
          401: { description: "Invalid credentials" },
        },
      },
    },
    "/api/auth/logout": {
      post: {
        tags: ["Auth"],
        summary: "Log out the current admin session",
        responses: { 204: { description: "Logged out" } },
      },
    },
    "/api/auth/me": {
      get: {
        tags: ["Auth"],
        summary: "Get the currently logged-in admin",
        responses: {
          200: { description: "Logged in", content: jsonContent("AuthResponse") },
          401: { description: "Not logged in" },
        },
      },
    },
    ...crudPaths({
      path: "/api/books",
      id: "isbn",
      tag: "Books",
      name: "Books",
      createSchema: "BookInput",
      updateSchema: "BookInput",
      deleteConflict: true,
      getListResponseSchema: "BookResponse",
      getResponseSchema: "BookResponse",
      getQueryParameters: [
        {
          name: "includeCopies",
          in: "query",
          required: false,
          schema: { type: "boolean", default: true },
          description: "Set to false to omit copies from the response",
        },
      ],
    }),
    "/api/books/{isbn}/stock": {
      parameters: [{ name: "isbn", in: "path", required: true, schema: { type: "string" } }],
      get: {
        tags: ["Books"],
        summary: "Check whether a book is in stock (has at least one available copy)",
        responses: {
          200: {
            description: "Stock status",
            content: {
              "application/json": { schema: { $ref: "#/components/schemas/BookStockResponse" } },
            },
          },
          404: { description: "Not found" },
        },
      },
    },
    ...crudPaths({
      path: "/api/members",
      id: "id",
      tag: "Members",
      name: "Members",
      createSchema: "MemberInput",
      updateSchema: "MemberInput",
    }),
    ...crudPaths({
      path: "/api/book-copies",
      id: "barcode",
      tag: "Book copies",
      name: "Book copies",
      createSchema: "BookCopyInput",
      updateSchema: "BookCopyInput",
    }),
    "/api/loans": {
      post: {
        tags: ["Loans"],
        summary: "Borrow a book copy",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/BorrowInput" } } },
        },
        responses: {
          201: { description: "Created", content: jsonContent("Loan") },
          400: { description: "Invalid request or inactive member" },
          404: { description: "Member or copy not found" },
          409: { description: "Copy unavailable or member loan limit reached" },
        },
      },
    },
    "/api/book-copies/{barcode}/return": {
      parameters: [{ name: "barcode", in: "path", required: true, schema: { type: "string" } }],
      post: {
        tags: ["Loans"],
        summary: "Return a book copy",
        responses: {
          200: { description: "Returned", content: jsonContent("ReturnResponse") },
          404: { description: "No active loan for this copy" },
        },
      },
    },
    "/api/members/{id}/loans": {
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
      get: {
        tags: ["Loans"],
        summary: "List loans of a member",
        parameters: [
          { name: "status", in: "query", schema: { type: "string", enum: ["active", "all"], default: "all" } },
        ],
        responses: { 200: { description: "Loans", content: jsonContent("Loan", true) }, 404: { description: "Not found" } },
      },
    },
    "/api/books/{isbn}/loans": {
      parameters: [{ name: "isbn", in: "path", required: true, schema: { type: "string" } }],
      get: {
        tags: ["Loans"],
        summary: "Loan history of a book",
        responses: { 200: { description: "Loans", content: jsonContent("Loan", true) }, 404: { description: "Not found" } },
      },
    },
    "/api/book-copies/{barcode}/loans": {
      parameters: [{ name: "barcode", in: "path", required: true, schema: { type: "string" } }],
      get: {
        tags: ["Loans"],
        summary: "Loan history of a book copy",
        responses: { 200: { description: "Loans", content: jsonContent("Loan", true) }, 404: { description: "Not found" } },
      },
    },
  },
  components: {
    schemas: {
      LoginInput: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", format: "email" },
          password: { type: "string" },
        },
      },
      AuthResponse: {
        type: "object",
        properties: {
          email: { type: "string", format: "email" },
        },
      },
      BookInput: {
        type: "object",
        required: ["isbn", "title", "author", "publisher", "category"],
        properties: {
          isbn: { type: "string", example: "978-0132350884" },
          title: { type: "string" },
          author: { type: "string" },
          publisher: { type: "string" },
          category: { type: "string" },
        },
      },
      BookResponse: {
        type: "object",
        required: ["_id", "isbn", "title", "author", "publisher", "category"],
        properties: {
          _id: { type: "string", description: "ObjectId of the book" },
          isbn: { type: "string", example: "978-0132350884" },
          title: { type: "string" },
          author: { type: "string" },
          publisher: { type: "string" },
          category: { type: "string" },
          copies: {
            type: "array",
            description: "Included by default; omitted when includeCopies=false",
            items: {
              type: "object",
              required: ["_id", "status"],
              properties: {
                _id: { type: "string", description: "Barcode of the copy" },
                status: {
                  type: "string",
                  enum: ["new", "available", "loaned", "underRepair", "lost", "outOfStock"],
                },
              },
            },
          },
        },
      },
      BookStockResponse: {
        type: "object",
        required: ["isbn", "inStock", "availableCopies"],
        properties: {
          isbn: { type: "string", example: "978-0132350884" },
          inStock: { type: "boolean", description: "True when availableCopies > 0" },
          availableCopies: { type: "integer", minimum: 0 },
        },
      },
      MemberInput: {
        type: "object",
        required: ["name"],
        properties: {
          name: { type: "string" },
          membershipNumber: { type: "string", readOnly: true },
          membershipType: {
            type: "object",
            required: ["name", "maxBooks"],
            properties: {
              name: { type: "string" },
              maxBooks: { type: "integer", minimum: 0 },
            },
          },
          isActive: { type: "boolean", default: true },
          note: { type: "string" },
        },
      },
      BorrowInput: {
        type: "object",
        required: ["memberId", "barcode"],
        properties: {
          memberId: { type: "string" },
          barcode: { type: "string" },
          overrideLimit: { type: "boolean", default: false },
        },
      },
      Loan: {
        type: "object",
        properties: {
          _id: { type: "string" },
          member: { type: "string" },
          bookCopy: { type: "string", description: "Barcode" },
          book: { type: "string", description: "isbn" },
          bookCategory: { type: "string" },
          loanDate: { type: "string", format: "date-time" },
          dueDate: { type: "string", format: "date-time" },
          returnedAt: { type: "string", format: "date-time", nullable: true, description: "null while active" },
        },
      },
      ReturnResponse: {
        type: "object",
        properties: {
          memberId: { type: "string" },
          memberName: { type: "string" },
          fine: { type: "number" },
          loan: { $ref: "#/components/schemas/Loan" },
        },
      },
      BookCopyInput: {
        type: "object",
        required: ["book"],
        properties: {
          book: { type: "string", description: "ObjectId of the book" },
          status: {
            type: "string",
            enum: ["new", "available", "loaned", "underRepair", "lost", "outOfStock"],
            default: "new",
          },
        },
      },
    },
  },
};