# FYP Management Portal — Oracle 21c DBA Project

A full-stack Final Year Project (FYP) Management Portal built for the **DI-324L Database Administration** course at **Govt. Graduate College Sheikhupura (Department of Computer Science & IT)**.

## Tech Stack
- **Database:** Oracle 21c Express Edition (`XEPDB1` Pluggable Database, Schema: `fyp_admin`)
- **Backend:** Node.js, Express, `oracledb` driver (Port `5000`)
- **Frontend:** React, Vite (Port `5173`)
- **Admin Tools:** Oracle SQL Developer, SQL*Plus, RMAN

## Database Architecture & DBA Features
- **Relational Schema (5 Tables):** `CLASSES`, `FYP_GROUPS`, `STUDENTS`, `SUBMISSIONS`, and `FEEDBACK` with Primary Key, Foreign Key, and Check constraints.
- **Live CRUD Operations:** Real-time dashboard retrieval via SQL `LEFT JOIN` queries and instant `INSERT` transactions (`autoCommit: true`) for new deliverable submissions.
- **Administration & Recovery:** Configured inside `XEPDB1` with dedicated tablespace management, user roles/privileges, and full schema/data SQL export via Oracle SQL Developer.

