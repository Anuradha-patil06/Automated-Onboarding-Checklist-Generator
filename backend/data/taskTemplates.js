const commonTasks = [
    "Complete HR documentation",
    "Create company email account",
    "Attend company orientation",
    "Complete security training"
];

const roleTasks = {
    "Software Developer": [
        "Set up GitHub access",
        "Install development tools",
        "Read the coding guidelines"
    ],
    "Data Analyst": [
        "Get database access",
        "Set up reporting tools",
        "Review existing dashboards"
    ],
    "HR Executive": [
        "Learn the HR management system",
        "Read the leave and attendance policy",
        "Shadow an interview process"
    ],
    "Marketing Executive": [
        "Read the brand guidelines",
        "Get social media and analytics access",
        "Review current campaigns"
    ]
};

const departmentTasks = {
    IT: ["Collect laptop and set up VPN"],
    HR: ["Sign the data confidentiality agreement"],
    Finance: ["Read the expense approval process"],
    Marketing: ["Meet the content and design team"]
};

module.exports = { commonTasks, roleTasks, departmentTasks };