import Counter from "../models/Counter.js";

const generateCaseNumber = async () => {

    const counter = await Counter.findByIdAndUpdate(
        "caseNumber",
        {
            $inc: {
                sequenceValue: 1
            }
        },
        {
            new: true,
            upsert: true
        }
    );

    const year = new Date().getFullYear();

    return `JCB-${year}-${String(counter.sequenceValue).padStart(6, "0")}`;
};

export default generateCaseNumber;