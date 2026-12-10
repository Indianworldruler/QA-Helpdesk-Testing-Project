# QA Helpdesk – Support Ticket Management System

**Author:** Parth Sahani

An academic support desk with a user workspace and an administrator queue. The entire deployable site is in `docs/`. Visitors need a browser. Start with **RUN_GUIDE.md** for local checks, automation and deployment.

| Role | Username | Demonstration password |
|---|---|---|
| Administrator | admin | Admin@123 |
| Normal user | user | User@123 |

Each browser initialises four tickets across two normal users. The administrator can review both users' tickets. Registration always creates a normal user. Client-side controls and visible fictional credentials are appropriate for this coursework. Browser data is scoped to the origin and project path. Use fictional data only. The same tab retains its login on refresh. Tickets remain in local storage after logout.

## Finalised testing case studies

| Test ID | Test case | Testing type |
|---|---|---|
| TC-01 | New user registration | Functional |
| TC-02 | Valid user login | Positive |
| TC-03 | Invalid user login | Negative |
| TC-04 | Administrator login | Authentication |
| TC-05 | Create support ticket | CRUD – Create |
| TC-06 | View support ticket | CRUD – Read |
| TC-07 | Edit support ticket | CRUD – Update |
| TC-08 | Delete support ticket | CRUD – Delete |
| TC-09 | Search and filter tickets | Functional |
| TC-10 | Restrict unauthorised admin access | Authorisation |
| TC-11 | Logout and session validation | Functional |

## Project map

| Location | Contents |
|---|---|
| docs/ | Twelve HTML pages, local styling, browser modules and .nojekyll |
| cypress/ | Five JavaScript specifications, fixture, commands and logged CLI runner |
| selenium-tests/ | Six Java TestNG cases, page objects, screenshot listener, Maven project |
| Jenkinsfile and jenkins/ | Sequential CI pipeline, temporary static target and setup guide |
| documentation/ | Project PDF, test workbook, execution summary and recorded evidence |
| screenshots/website/ | Actual website captures |

The 500-user JMeter exercise is reserved for separate execution against an authorised target. HTTP load tests measure document and asset delivery. The browser executes the login and localStorage workflows.
