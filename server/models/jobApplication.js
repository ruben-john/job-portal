import mongoose from "mongoose";

const JobApplicationSchema = new mongoose.Schema({
    userId: {
        type: String,
        ref: "User",          // Reference to Job model
        required: true
    },
    jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job",         // Reference to User model (the job seeker)
        required: true
    },
    companyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",      // Reference to Company model
        required: true
    },
    status: {
        type: String,
        enum: ["Pending", "Reviewed", "Interview", "Rejected", "Accepted"],
        default: "Pending"
    },
    date: {
        type: Number,
        required:true         // Company/admin notes about the application
    },
    // Cached extracted resume text to avoid repeated parsing
    resumeText: {
        type: String,
        default: ""
    },
    // Cached AI ranking results for this application against its job
    rankingCache: {
        jdHash: { type: String, default: "" },
        resumeHash: { type: String, default: "" },
        provider: { type: String, default: "" },
        jdMatchScore: { type: Number, default: 0 },
        resumeQualityScore: { type: Number, default: 0 },
        finalScore: { type: Number, default: 0 },
        matchedKeywords: { type: [String], default: [] },
        missingSkills: { type: [String], default: [] },
        computedAt: { type: Date }
    }
}, {
    timestamps: true         // Adds createdAt and updatedAt automatically
});

const JobApplication = mongoose.model("JobApplication", JobApplicationSchema);
export default JobApplication;