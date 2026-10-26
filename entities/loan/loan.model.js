import mongoose from "mongoose";

const loanSchema = new mongoose.Schema(
  {
    member: { type: mongoose.Schema.Types.ObjectId, ref: "Member", required: true },
    bookCopy: { type: String, ref: "BookCopy", required: true },

    // Snapshot of the copy's book, kept to avoid populate chains and for fine calculation.
    book: { type: String, required: true }, // isbn
    bookCategory: { type: String, required: true },

    loanDate: { type: Date, required: true },
    dueDate: { type: Date, required: true },
    returnedAt: { type: Date, default: null },
  },
  {
    versionKey: false,
    timestamps: true,
  },
);

// At most one active loan per copy.
loanSchema.index(
  { bookCopy: 1 },
  { unique: true, partialFilterExpression: { returnedAt: { $type: "null" } } },
);

export const Loan = mongoose.model("Loan", loanSchema);
