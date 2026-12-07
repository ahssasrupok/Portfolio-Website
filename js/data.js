// Centralized project content. Add verified projects here as your work grows.
window.PORTFOLIO_DATA = {
  projects: [
    {
      id: "retail-security", number: "01", category: "developed",
      type: "ACADEMIC / DEVELOPED",
      title: "Cyber Security of Retail Supershop Management System",
      summary: "A C-based console application combining retail operations with role-based access control and timestamped security audit logs.",
      tags: ["C Programming", "Access Control", "Audit Logging"],
      overview: "A console-based retail supershop and access/security management system written in C. It uses struct arrays and flat-file persistence through users.txt, products.txt, and security_log.txt.",
      features: [
        "User registration with duplicate username prevention and three-attempt login lockouts.",
        "Role-based Admin and User permissions for product creation, stock updates, and security log viewing.",
        "Users can change passwords, view products, make sales with stock validation and receipts.",
        "Low-stock alerts are generated when inventory is at or below five units.",
        "Timestamped logs record registrations, logins, failed attempts, password changes, product additions, stock updates, insufficient-stock sale attempts, and sales."
      ],
      stack: ["C", "Structs", "stdio.h file handling", "Role-Based CLI", "time.h audit logs"],
      code: `/* Illustrative core pattern — integrate with the complete project source. */
#include <stdio.h>
#include <time.h>
#include <string.h>

void writeLog(const char *action, const char *username) {
    FILE *logFile = fopen("security_log.txt", "a");
    if (logFile == NULL) return;

    time_t now = time(NULL);
    struct tm *local = localtime(&now);
    char stamp[32];

    if (local != NULL) {
        strftime(stamp, sizeof(stamp), "%Y-%m-%d %H:%M:%S", local);
        fprintf(logFile, "[%s] user=%s action=%s\\n",
                stamp, username, action);
    }
    fclose(logFile);
}

/* Example stock guard used before completing a sale. */
int canSell(int availableStock, int requestedQuantity) {
    return requestedQuantity > 0 &&
           availableStock >= requestedQuantity;
}`
    }
  ],
  timeline: [
    {label:"EDUCATION", title:"B.Sc. in Computer Science & Engineering", detail:"Canadian University of Bangladesh"},
    {label:"FOUNDATIONS", title:"Core Programming & Data Structures", detail:"C programming, structured programming, and file-based systems."},
    {label:"EXPLORATION", title:"AI Prompt Engineering", detail:"Structured problem-solving, prompt design, and iterative workflows."},
    {label:"ONGOING", title:"Projects & Future Engineering Milestones", detail:"Continuing to learn, experiment, and improve through practical work."}
  ]
};