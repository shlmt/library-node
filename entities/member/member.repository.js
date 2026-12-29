import { Member } from "./member.model.js";

export const memberRepository = {
  findAll() {
    return Member.find().sort({ createdAt: -1 });
  },

  findById(id) {
    return Member.findById(id);
  },

  async create(data) {
    const members = await Member.find();
    let nextNumber = members.reduce((maxNumber, member) => {
      const number = Number(member.membershipNumber);
      return Number.isSafeInteger(number) ? Math.max(maxNumber, number) : maxNumber;
    }, 10000) + 1;

    while (true) {
      try {
        return await Member.create({ ...data, membershipNumber: String(nextNumber) });
      } catch (error) {
        if (error.code !== 11000) throw error;
        nextNumber += 1;
      }
    }
  },

  update(id, data) {
    return Member.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
  },

  delete(id) {
    return Member.findByIdAndDelete(id);
  },
};
