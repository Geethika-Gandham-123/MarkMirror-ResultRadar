const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/style.css", (req, res) => {
    res.sendFile(path.join(__dirname, "style.css"));
});

app.get("/app.js", (req, res) => {
    res.sendFile(path.join(__dirname, "app.js"));
});


const database = require("./database");

// API: Get all students
app.get("/api/students", (req, res) => {
    res.json(database.students);
});

// API: Search student by hall ticket
app.get("/api/results/:hallTicket", (req, res) => {
    const hallTicket = req.params.hallTicket.toUpperCase();

    const student = database.students.find(
        s => s.hallTicket === hallTicket
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

// API: Batch analytics
app.get("/api/analytics", (req, res) => {
    const students = database.students;

    const totalStudents = students.length;

    const passed = students.filter(
        s => s.sgpa >= 5
    ).length;

    const passPercentage = totalStudents
        ? (passed / totalStudents) * 100
        : 0;

    const averageSGPA = totalStudents
        ? students.reduce((sum, s) => sum + s.sgpa, 0) / totalStudents
        : 0;

    const toppers = [...students]
        .sort((a, b) => b.sgpa - a.sgpa)
        .slice(0, 10);

    res.json({
        totalStudents,
        passPercentage: passPercentage.toFixed(2),
        averageSGPA: averageSGPA.toFixed(2),
        toppers
    });
});

// API: Subject pass rates
app.get("/api/subjects", (req, res) => {
    const subjects = database.subjects;

    const result = subjects.map(subject => {
        let passed = 0;
        let failed = 0;

        database.students.forEach(student => {
            const record = student.subjects.find(
                s => s.name === subject.name
            );

            if (record) {
                if (record.grade !== "F") {
                    passed++;
                } else {
                    failed++;
                }
            }
        });

        const total = passed + failed;

        return {
            name: subject.name,
            credits: subject.credits,
            passed,
            failed,
            passRate: total
                ? ((passed / total) * 100).toFixed(2)
                : 0
        };
    });

    res.json(result);
});

// API: CGPA distribution
app.get("/api/distribution", (req, res) => {
    const bins = {
        "0-5": 0,
        "5-6": 0,
        "6-7": 0,
        "7-8": 0,
        "8-9": 0,
        "9-10": 0
    };

    database.students.forEach(student => {
        const cgpa = student.cgpa;

        if (cgpa < 5) bins["0-5"]++;
        else if (cgpa < 6) bins["5-6"]++;
        else if (cgpa < 7) bins["6-7"]++;
        else if (cgpa < 8) bins["7-8"]++;
        else if (cgpa < 9) bins["8-9"]++;
        else bins["9-10"]++;
    });

    res.json(bins);
});

// API: Department leaderboard
app.get("/api/leaderboard/:branch", (req, res) => {
    const branch = req.params.branch.toUpperCase();

    const students = database.students
        .filter(s => s.branch === branch)
        .sort((a, b) => b.sgpa - a.sgpa)
        .slice(0, 10);

    res.json(students);
});

// API: Historical SGPA trends
app.get("/api/trends/:hallTicket", (req, res) => {
    const student = database.students.find(
        s => s.hallTicket === req.params.hallTicket.toUpperCase()
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student.history);
});

// API: Subject difficulty
app.get("/api/difficulty", (req, res) => {
    const subjects = database.subjects.map(subject => {
        let failures = 0;
        let total = 0;

        database.students.forEach(student => {
            const record = student.subjects.find(
                s => s.name === subject.name
            );

            if (record) {
                total++;
                if (record.grade === "F") failures++;
            }
        });

        return {
            subject: subject.name,
            difficulty: total
                ? ((failures / total) * 100).toFixed(2)
                : 0
        };
    });

    res.json(subjects);
});

// API: Re-evaluation fee
app.post("/api/reevaluation", (req, res) => {
    const { subjects } = req.body;

    const feePerSubject = 300;

    res.json({
        subjects: subjects.length,
        feePerSubject,
        totalFee: subjects.length * feePerSubject
    });
});

// API: Batch comparison
app.get("/api/batches", (req, res) => {
    const batches = {};

    database.students.forEach(student => {
        if (!batches[student.batch]) {
            batches[student.batch] = {
                count: 0,
                totalSGPA: 0,
                passed: 0
            };
        }

        batches[student.batch].count++;
        batches[student.batch].totalSGPA += student.sgpa;

        if (student.sgpa >= 5) {
            batches[student.batch].passed++;
        }
    });

    const result = Object.entries(batches).map(
        ([batch, data]) => ({
            batch,
            students: data.count,
            averageSGPA: (
                data.totalSGPA / data.count
            ).toFixed(2),
            passRate: (
                data.passed / data.count * 100
            ).toFixed(2)
        })
    );

    res.json(result);
});

app.listen(PORT, () => {
    console.log(`MarkMirror running at http://localhost:${PORT}`);
});