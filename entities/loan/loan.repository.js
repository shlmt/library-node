import { Loan } from "./loan.model.js";
import { Member } from "../member/member.model.js";
import { BookCopy } from "../bookCopy/bookCopy.model.js";
import { FineService } from "../../services/fineAndOverdue.js";

const LOAN_DAYS = 14;
const fineService = new FineService();

const httpError = (status, message) => Object.assign(new Error(message), { status });

const checkMemberCanBorrow = async (memberId, overrideLimit) => {
  const member = await Member.findById(memberId);
  if (!member) throw httpError(404, "Member not found");
  if (!member.isActive) throw httpError(400, "Member is not active");

  const activeLoans = await Loan.countDocuments({ member: memberId, returnedAt: null });
  if (activeLoans >= member.membershipType.maxBooks && !overrideLimit) {
    throw httpError(409, `Member reached the loan limit (${member.membershipType.maxBooks}). Use overrideLimit to exceed it`);
  }
};

export const loanRepository = {
  async borrow({ memberId, barcode, overrideLimit = false }) {
    await checkMemberCanBorrow(memberId, overrideLimit === true);

    const copy = await BookCopy.findById(barcode).populate("book");
    if (!copy) throw httpError(404, "Book copy not found");
    if (copy.status !== "available") throw httpError(409, `Book copy is not available (status: ${copy.status})`);

    const loanDate = new Date();
    const dueDate = new Date(loanDate.getTime() + LOAN_DAYS * 86_400_000);

    const loan = await Loan.create({
      member: memberId,
      bookCopy: barcode,
      book: copy.book.isbn,
      bookCategory: copy.book.category,
      loanDate,
      dueDate,
    });

    copy.status = "loaned";
    await copy.save();

    return loan;
  },

  async returnByBarcode(barcode) {
    const loan = await Loan.findOne({ bookCopy: barcode, returnedAt: null }).populate("member", "name");
    if (!loan) throw httpError(404, "No active loan for this book copy");

    loan.returnedAt = new Date();
    await loan.save();
    await BookCopy.findByIdAndUpdate(barcode, { status: "available" });

    return {
      memberId: loan.member._id,
      memberName: loan.member.name,
      fine: fineService.calculateFine([loan]),
      loan,
    };
  },

  findByMember(memberId, status = "all") {
    const filter = { member: memberId };
    if (status === "active") filter.returnedAt = null;
    return Loan.find(filter).sort({ loanDate: -1 });
  },

  findByBook(isbn) {
    return Loan.find({ book: isbn }).sort({ loanDate: -1 });
  },

  findByCopy(barcode) {
    return Loan.find({ bookCopy: barcode }).sort({ loanDate: -1 });
  },
};
