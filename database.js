const subjects = [
    { name: "Mathematics", credits: 4 },
    { name: "DBMS", credits: 4 },
    { name: "Operating Systems", credits: 3 },
    { name: "Computer Networks", credits: 3 },
    { name: "Software Engineering", credits: 3 },
    { name: "AI Lab", credits: 2 }
];

const branches = ["CSE", "ECE", "EEE"];
const batches = ["2022", "2023"];

const students = [];

function getGrade(marks) {
    if (marks >= 90) return "O";
    if (marks >= 80) return "A+";
    if (marks >= 70) return "A";
    if (marks >= 60) return "B";
    if (marks >= 50) return "C";
    if (marks >= 40) return "P";
    return "F";
}

function getGradePoint(grade) {
    const points = {
        O: 10,
        "A+": 9,
        A: 8,
        B: 7,
        C: 6,
        P: 5,
        F: 0
    };

    return points[grade] || 0;
}

function calculateSGPA(records) {
    let totalCredits = 0;
    let totalPoints = 0;

    records.forEach(subject => {
        totalCredits += subject.credits;
        totalPoints += subject.credits * getGradePoint(subject.grade);
    });

    return totalCredits
        ? Number((totalPoints / totalCredits).toFixed(2))
        : 0;
}

// Generate simulated student data
for (let i = 1; i <= 120; i++) {

    const branch = branches[(i - 1) % branches.length];
    const batch = batches[Math.floor((i - 1) / 60)];

    const hallTicket = i === 1
        ? "22CSE104"
        : `${batch}${branch}${String(100 + i).padStart(3, "0")}`;

    const subjectRecords = subjects.map((subject, index) => {

        // Simulated marks between 35 and 100
        const marks = 35 + ((i * 17 + index * 13) % 66);

        const internal = Math.round(marks * 0.3);
        const external = marks - internal;

        const grade = getGrade(marks);

        return {
            name: subject.name,
            credits: subject.credits,
            internal,
            external,
            total: marks,
            grade,
            gradePoint: getGradePoint(grade),
            status: grade === "F" ? "Fail" : "Pass"
        };
    });

    const sgpa = calculateSGPA(subjectRecords);

    const history = [];

    for (let sem = 1; sem <= 6; sem++) {
        const semesterSGPA = Number(
            (5.5 + ((i + sem * 7) % 45) / 10).toFixed(2)
        );

        history.push({
            semester: `Semester ${sem}`,
            sgpa: semesterSGPA
        });
    }

    history[5].sgpa = sgpa;

    const cgpa = Number(
        (
            history.reduce((sum, sem) => sum + sem.sgpa, 0)
            / history.length
        ).toFixed(2)
    );

    students.push({
        hallTicket,
        name: `Student ${i}`,
        branch,
        batch,
        semester: 6,
        subjects: subjectRecords,
        sgpa,
        cgpa,
        totalCredits: subjectRecords.reduce(
            (sum, subject) => sum + subject.credits, 0
        ),
        history
    });
}

module.exports = {
    subjects,
    students,
    getGrade,
    getGradePoint,
    calculateSGPA
};