# CampusConnect — Consolidated UX Case Study

**Project:** CampusConnect — Centralized Student Support & Academic Information Portal  
**Primary user group:** College students (undergraduate and postgraduate students across departments and semesters)  
**Platform:** Responsive web application  
**Document type:** UX design documentation  
**Research status:** Initial, hypothesis-based design; not yet validated through student interviews.

## Table of contents

1. [Project context](#1-project-context)
2. [User persona](#2-user-persona)
3. [Empathy mapping](#3-empathy-mapping)
4. [Information architecture (IA)](#4-information-architecture-ia)
5. [Detailed user flow diagrams](#5-detailed-user-flow-diagrams)
6. [Screen inventory](#6-screen-inventory)
7. [Design requirements and validation](#7-design-requirements-and-validation)

> **Viewing the diagrams:** Open this Markdown file in GitHub or another Markdown viewer with Mermaid support to see the flowcharts rendered visually. The diagrams are editable Mermaid source code.

---

## 1. Project context

### Problem statement

College students often struggle to access essential academic information and administrative services because information is scattered across college offices, physical notice boards, departmental communication channels and informal messaging groups. Students may need to retrieve lost academic records, marksheets or certificates, request payment information, access semester timetables, find examination halls and assigned seats, obtain study materials and identify the right faculty member for academic assistance.

Unclear departmental responsibilities, faculty availability and delayed communication lead to repeated office visits, uncertainty, missed information and unnecessary stress. Contacting faculty through personal phone numbers also raises privacy concerns.

There is a need for a centralized, accessible digital platform that helps students access their own academic information, download officially available documents, submit requests to the appropriate incharges, receive timely examination updates, access department-specific learning materials and communicate with faculty privately through text.

### Target users

| User group | Role |
|---|---|
| College students | Primary users; access information, documents, requests, resources and text-based faculty support |
| Faculty | Supporting users; maintain subject information and availability, upload resources, respond to messages |
| Administrative staff and departmental incharges | Supporting users; manage authorized records, requests, payments, examinations and announcements |

### Scope

- Personal and academic information.
- College-issued digital copies of student details, marksheets and certificates, when available.
- Document requests, including missing or replacement records, routed to relevant incharges.
- Fee records, payment receipts and requests for payment details.
- Semester timetables, examination schedules, hall allotments and seating arrangements.
- Department- and subject-wise notes, PDFs and authorized digital reference books.
- Faculty names, departments, subjects handled and text availability during and outside college hours.
- Private internal text messaging without displaying personal phone numbers or offering calls.
- Notifications and request status tracking.

---

## 2. User persona

### Arun Kumar — Primary student persona

> "I don't want to visit different departments or search through multiple WhatsApp groups just to find one important college update. I need everything in one place."

| Attribute | Description |
|---|---|
| Name | Arun Kumar (fictional) |
| Age | 20 years |
| Occupation | Undergraduate college student |
| Course | B.Sc. Computer Science, 2nd year |
| Location | Chennai, Tamil Nadu |
| Devices | Android smartphone and laptop |
| Digital familiarity | Comfortable with WhatsApp, browsers, PDFs and Google Drive |
| Primary motivation | Find reliable college information and complete academic tasks quickly and independently |

### Background

Arun regularly depends on faculty, departments and administrative offices for academic information. He checks announcements on his smartphone, obtains study materials from classmates and uses messaging apps for academic communication. However, college information is distributed across multiple sources. When he needs an important document, payment detail or examination update, he may not know where to find it or which incharge to approach.

### Goals and motivations

- View personal and academic details in one place.
- Download available marksheets, certificates and student documents, especially if physical copies are lost.
- Request missing documents from the correct incharge and track their progress.
- Access fee details, payment history, receipts and pending dues.
- View semester timetables and examination schedules.
- Know his examination hall and assigned seat at least 30 minutes before the exam begins.
- Find organized study materials, PDFs, notes and reference books for his subjects.
- Identify the relevant faculty member and understand their availability.
- Clarify academic doubts privately through text without exchanging personal numbers.

### Pain points and frustrations

| Pain point | Student experience |
|---|---|
| Scattered information | Repeatedly searches messaging groups, notice boards and departments. |
| Document accessibility | Visits offices to obtain missing or replacement documents. |
| Unclear responsibilities | Does not always know which incharge can process a request. |
| Payment details | Has difficulty obtaining complete fee records or receipts. |
| Examination uncertainty | Worries about receiving hall and seating information late. |
| Learning resources | Cannot consistently find relevant, subject-specific materials. |
| Faculty discovery | Does not know which member of staff handles a particular subject. |
| Availability | Is unsure when faculty can respond to queries. |
| Privacy | Wants academic communication without sharing personal phone numbers. |
| Request tracking | Cannot easily see whether a request has been received or processed. |

### Behaviours and technology preferences

- Frequently checks WhatsApp and classmates' messages for college updates.
- Visits college offices when online information is unavailable.
- Uses Google Drive, PDF readers and browsers to access study materials.
- Checks exam-related information close to examination dates.
- Prefers mobile-friendly pages, clear labels, simple navigation and timely notifications.

### Core user needs

1. One reliable platform for academic and administrative information.
2. Secure access to personal records and downloadable documents.
3. Clear request routing, progress updates and confirmation messages.
4. Timely timetable, hall and seating notifications.
5. Searchable department-wise study materials and faculty information.
6. Private, respectful and availability-aware text communication.

### Current user journey

| Stage | Action | Likely emotion | Opportunity |
|---|---|---|---|
| Identify need | Needs a marksheet, receipt, timetable or study resource | Uncertain | Clear service categories |
| Search | Checks groups, classmates and notice boards | Confused | Centralized search and navigation |
| Seek help | Visits office or contacts faculty | Frustrated | Route to relevant incharge or faculty |
| Wait | Waits without clear status information | Anxious | Request tracking and notifications |
| Receive | Obtains information or support | Relieved | Reliable records and downloads |

**Research note:** This is a proto-persona based on the project brief, not an interview participant. The profile, quote, behaviours and emotions are assumptions to validate.

---

## 3. Empathy mapping

**Target:** College students represented by Arun Kumar.

### Empathy map canvas

| THINKS | FEELS |
|---|---|
| Where can I download my marksheet? | Frustrated by delays and repeat office visits. |
| Who is responsible for my document or payment request? | Confused by scattered information. |
| Will I receive my hall and seat details on time? | Anxious before examinations. |
| Which faculty member handles my subject? | Worried about losing important documents. |
| When can I text my faculty to clarify a doubt? | Relieved when information is easy to access. |

| SEES | HEARS |
|---|---|
| Multiple WhatsApp groups and departmental notices. | "Ask your department incharge." |
| Physical notice boards and separate offices. | "Check the WhatsApp group." |
| Notes and PDFs shared across different sources. | "Visit the examination cell." |
| Other students asking the same questions. | "Contact the subject-handling staff." |
| Different staff schedules. | "The timetable has been updated." |

| SAYS | DOES |
|---|---|
| "I need all my college details in one place." | Searches messaging groups for updates. |
| "Why do I have to visit the office for every document?" | Requests information from classmates. |
| "I don't know when my faculty is available." | Visits administrative offices or departments. |
| "I need the correct study material for my subject." | Contacts faculty for academic doubts. |
| "Where is my exam hall?" | Checks notices before examinations. |

| PAINS | GAINS |
|---|---|
| Scattered or outdated information | One reliable digital platform |
| Repeated administrative visits | Convenient document downloads and requests |
| Lack of request-status transparency | Trackable requests and updates |
| Late exam and seating information | Timely official exam alerts |
| Disorganized study materials | Subject-wise resource library |
| Unclear staff roles and availability | Searchable faculty directory and schedules |
| Exposure of personal contact details | Private text-only messaging |

### Design opportunities

| User insight | Potential solution |
|---|---|
| Students repeatedly search multiple sources | Centralized student dashboard and search |
| Students struggle to retrieve records | Authorized document centre and replacement requests |
| Students are uncertain about fee details | Payment information and payment-detail request service |
| Students worry about finding exam halls | Official hall and seat notifications with clear release status |
| Students cannot find the right notes | Department → Semester → Subject resource hierarchy |
| Students cannot identify the right staff | Faculty directory organized by department and subject |
| Students do not know when faculty can respond | College-hour and outside-college-hour text availability |
| Students and staff need privacy | In-platform text messaging without personal numbers |

### Core insight

College students may not lack access to information entirely; they lack a single organized, reliable and convenient way to find information and request assistance.

**How might we** help college students access official academic records, administrative services, examination information, learning resources and relevant faculty support through one accessible, privacy-conscious platform?

---

## 4. Information architecture (IA)

Information architecture defines how content and pages are organized. Unlike user flows, which describe actions and decisions over time, the IA describes the structure of the platform.

### 4.1 Platform-level sitemap

```mermaid
flowchart TD
    A["CampusConnect"] --> B["Authentication"]
    A --> C["Student Portal"]
    A --> D["Faculty Portal"]
    A --> E["Administration Portal"]
    B --> B1["Login"]
    B --> B2["Forgot Password"]
    B --> B3["Password Recovery"]
    C --> C1["Dashboard"]
    C --> C2["My Profile"]
    C --> C3["Document Centre"]
    C --> C4["Payment Details"]
    C --> C5["Timetable & Exams"]
    C --> C6["Study Materials"]
    C --> C7["Faculty Directory"]
    C --> C8["Messages"]
    C --> C9["Notifications"]
    C --> C10["Help & Support"]
    C --> C11["Settings"]
    D --> D1["Faculty Dashboard"]
    D --> D2["Profile & Assigned Subjects"]
    D --> D3["Availability Settings"]
    D --> D4["Student Messages & Requests"]
    D --> D5["Manage Study Materials"]
    E --> E1["Admin Dashboard"]
    E --> E2["Student & Faculty Records"]
    E --> E3["Document Requests"]
    E --> E4["Payment Records & Requests"]
    E --> E5["Timetable & Exam Management"]
    E --> E6["Announcements & Resources"]
    E --> E7["Reports & Settings"]
```

The student portal is the main design scope. Faculty and administration portals are proposed supporting interfaces to enable real workflows, rather than confirmed requirements for the initial prototype.

### 4.2 Detailed student portal sitemap

```mermaid
flowchart TD
    A["Student Portal"] --> B["Dashboard"]
    A --> C["My Profile"]
    A --> D["Document Centre"]
    A --> E["Payment Details"]
    A --> F["Timetable & Exams"]
    A --> G["Study Materials"]
    A --> H["Faculty Directory"]
    A --> I["Messages"]
    A --> J["Notifications"]
    A --> K["Help & Support"]
    A --> L["Settings"]

    B --> B1["Student Summary"]
    B --> B2["Upcoming Exams & Timetable"]
    B --> B3["Recent Requests & Updates"]

    C --> C1["Personal Details"]
    C --> C2["Academic Details"]

    D --> D1["Marksheets"]
    D --> D2["Certificates"]
    D --> D3["Student & Other Records"]
    D --> D4["New / Replacement Request"]
    D --> D5["Request Tracking"]

    E --> E1["Fee Breakdown & Dues"]
    E --> E2["Payment History"]
    E --> E3["Receipts"]
    E --> E4["Request Payment Details"]

    F --> F1["Semester Timetable"]
    F --> F2["Exam Schedule"]
    F --> F3["Hall Allotment & Seating"]

    G --> G1["Browse Department"]
    G1 --> G2["Semester"]
    G2 --> G3["Subject"]
    G3 --> G4["Notes & PDFs"]
    G3 --> G5["Digital Reference Books"]

    H --> H1["Browse by Department / Subject"]
    H1 --> H2["Faculty Profile"]
    H2 --> H3["Subjects Handled"]
    H2 --> H4["Text Availability"]
    H2 --> H5["Start Conversation"]

    I --> I1["Conversations"]
    I --> I2["New Message"]
    I --> I3["Subject Help Requests"]
    J --> J1["Exam & Timetable Updates"]
    J --> J2["Document & Payment Requests"]
    J --> J3["Announcements & Faculty Replies"]
    K --> K1["FAQs"]
    K --> K2["Report an Issue"]
    L --> L1["Account & Notification Settings"]
```

### 4.3 Content and page inventory

| Module | Page / content | Available actions |
|---|---|---|
| Dashboard | Student summary, next exam, announcements, recent requests, shortcuts | Open relevant service |
| My Profile | Name, register number, course, department, academic year, semester | View own information; request correction if needed |
| Document Centre | Student records, marksheets, certificates, other approved documents | Preview, download, submit request, track request |
| Payments | Fee breakdown, dues, transaction history, receipts | Filter by semester, download receipt, request missing details |
| Timetable & Exams | Semester timetable, exam dates, timings, hall, building, seat | View, download published schedules, receive alerts |
| Study Materials | Department, semester, subject, lecture notes, PDFs, digital reference books | Search, filter, preview, read or download permitted resources |
| Faculty Directory | Faculty name, designation, department, subjects handled, availability | Search, filter, view profile, initiate text message |
| Messages | Conversation list, new message, conversation history, academic doubt/help requests | Send text, read replies, continue conversation |
| Notifications | Exams, timetables, document/payment requests, announcements, faculty replies | Read, filter, mark as read, open relevant page |
| Help & Support | FAQ, technical support, report issue, administrative guidance | Request support |
| Settings | Account settings, notification preferences, security settings | Manage preferences and sign out |

### 4.4 Recommended navigation hierarchy

```text
CampusConnect
├── Main
│   ├── Dashboard
│   ├── My Profile
│   ├── Documents
│   └── Payments
├── Academics
│   ├── Timetable & Exams
│   └── Study Materials
├── Communication
│   ├── Faculty Directory
│   ├── Messages
│   └── Notifications
└── Account & Support
    ├── Help & Support
    ├── Settings
    └── Logout
```

**Desktop:** Persistent grouped left sidebar with a header containing search, notifications and account access.

**Mobile:** Compact navigation for frequently used destinations with an accessible menu for remaining services.

**Cross-links:** Notifications open the affected record, request, examination or conversation. My Profile links to the Document Centre. Faculty profiles link directly to private conversations. Study resources and faculty discovery share consistent department and subject classifications.

### 4.5 Content relationships and access

| Area | Recommended structure |
|---|---|
| Academic documents | Document type → Semester / year → Document details |
| Requests | Request type → Assigned incharge → Status / response |
| Payments | Academic year → Semester → Fee category → Receipt |
| Learning resources | Department → Semester → Subject → Resource |
| Faculty discovery | Department → Subject → Faculty → Availability |
| Exams | Semester → Exam → Hall and seat assignment |
| Messaging | Faculty profile → Conversation → Individual messages |
| Notifications | Category → Event → Related page |

Students should access only their own authorized personal records, examination assignments and private conversations. Faculty should manage assigned subjects and their own availability. Administrative functions should be limited to authorized roles and responsibilities.

---

## 5. Detailed user flow diagrams

### Diagram legend

| Mermaid symbol | Meaning |
|---|---|
| Rounded node | Start / end |
| Rectangle | Screen, action or process |
| Diamond | Decision or condition |
| Arrow | User journey or system transition |
| Yes / No labels | Decision outcomes |

### 5.1 Master application user flow

**Goal:** Authenticate, choose a service, complete a task, return to the dashboard or log out.

```mermaid
flowchart TD
    A(["Open CampusConnect"]) --> B["Login"]
    B --> C["Enter register number and password"]
    C --> D{"Credentials valid?"}
    D -->|No| E["Show login error"]
    E --> F{"Forgot password?"}
    F -->|Yes| G["Recover password using authorized method"]
    G --> B
    F -->|No| B
    D -->|Yes| H["Student Dashboard"]

    H --> I{"Choose service"}
    I --> P["My Profile"]
    I --> DOC["Document Centre"]
    I --> PAY["Payment Details"]
    I --> EX["Timetable & Exams"]
    I --> ST["Study Materials"]
    I --> FAC["Faculty Directory"]
    I --> MSG["Messages"]
    I --> NOT["Notifications"]
    I --> SUP["Help & Support"]

    P --> P1["View personal and academic records"]
    DOC --> DOC1["Download document or submit request"]
    PAY --> PAY1["View or request fee information"]
    EX --> EX1["View timetable, hall and seat"]
    ST --> ST1["Find and access resources"]
    FAC --> FAC1["Find faculty and check availability"]
    FAC1 --> MSG
    MSG --> MSG1["Send private text or read replies"]
    NOT --> NOT1["Read update and open related page"]
    SUP --> SUP1["Find help or submit issue"]

    P1 --> RET["Return to Dashboard"]
    DOC1 --> RET
    PAY1 --> RET
    EX1 --> RET
    ST1 --> RET
    MSG1 --> RET
    NOT1 --> RET
    SUP1 --> RET
    RET --> CONT{"Continue?"}
    CONT -->|Yes| H
    CONT -->|No| END(["Logout"])
```

### 5.2 Student profile

**Scenario:** A student wants to check their personal and academic information.

```mermaid
flowchart TD
    A(["Student Dashboard"]) --> B["Open My Profile"]
    B --> C["View personal and academic details"]
    C --> D{"What does the student need?"}
    D -->|View information| E["Confirm required details"]
    D -->|Download academic record| F["Open Document Centre"]
    D -->|Report incorrect information| G["Submit correction request to authorized incharge"]
    G --> H["Receive acknowledgement and track status"]
    E --> Z(["Return to Dashboard"])
    F --> Z
    H --> Z
```

### 5.3 Document access and replacement requests

**Scenario:** A student needs to download an authorized digital copy or request a document after losing the physical original.

```mermaid
flowchart TD
    A(["Student Dashboard"]) --> B["Open Document Centre"]
    B --> C["Select record, marksheet, certificate or other document"]
    C --> D{"Official digital copy available?"}
    D -->|Yes| E["Preview document details"]
    E --> F{"Download or request another copy?"}
    F -->|Download| G["Download authorized document"]
    G --> Z(["Task complete"])
    F -->|Request| H["Open document request form"]
    D -->|No| H
    H --> I["Select document, semester and request reason"]
    I --> J["Provide required information and proof if needed"]
    J --> K{"Required details complete?"}
    K -->|No| L["Highlight missing fields"]
    L --> J
    K -->|Yes| M["Submit to relevant document incharge"]
    M --> N["Receive acknowledgement and request reference"]
    N --> O["Open request tracking"]
    O --> P{"Review status"}
    P -->|Pending| Q["Wait for official update"]
    Q --> O
    P -->|More information required| R["Provide requested information"]
    R --> O
    P -->|Rejected| S["View reason and guidance"]
    S --> T{"Resubmit?"}
    T -->|Yes| H
    T -->|No| Z
    P -->|Approved| U{"Digital copy released?"}
    U -->|Yes| V["Download approved copy"]
    U -->|No| W["View official collection instructions"]
    V --> Z
    W --> Z
```

**Expected states:** Available, unavailable, submitted, pending, more information required, approved, rejected and download ready. The platform provides official copies only when authorized by the college; downloading a copy is not a guarantee that a physical original can be replaced.

### 5.4 Payment details and requests

**Scenario:** A student checks fees, previous payments, receipts and requests missing payment information.

```mermaid
flowchart TD
    A(["Dashboard"]) --> B["Open Payment Details"]
    B --> C["Select academic year and semester"]
    C --> D["View fee breakdown and current status"]
    D --> E{"Choose action"}
    E -->|Payment history| F["View transactions"]
    E -->|Pending dues| G["View outstanding amount and due date"]
    E -->|Receipt| H{"Receipt available?"}
    H -->|Yes| I["Preview and download receipt"]
    H -->|No| J["Open payment-detail request"]
    E -->|Missing or incorrect details| J
    J --> K["Enter semester, issue and reference if applicable"]
    K --> L["Submit request to accounts incharge"]
    L --> M["Receive confirmation"]
    M --> N["Track request status"]
    N --> O{"Response received?"}
    O -->|No| P["Await update"]
    P --> N
    O -->|Yes| Q["View response, corrected details or receipt"]
    F --> Z(["Task complete"])
    G --> Z
    I --> Z
    Q --> Z
```

**Scope:** View and request payment information. Online payment processing is not assumed.

### 5.5 Semester timetable, examination hall and seating

**Scenario:** A student checks schedules and finds their examination seat ahead of the exam.

```mermaid
flowchart TD
    A(["Dashboard"]) --> B["Open Timetable & Exams"]
    B --> C{"Select information"}
    C -->|Semester timetable| D["Select semester and view published timetable"]
    D --> E["View or download timetable"]
    C -->|Exam schedule| F["Select examination"]
    F --> G["View exam subject, date and time"]
    C -->|Hall and seating| H["Select upcoming examination"]
    H --> I{"Official seating information published?"}
    I -->|Yes| J["View assigned hall, building and room"]
    J --> K["View own register number and seat number"]
    K --> L["View or download assignment details"]
    I -->|No| M["Show not yet published status"]
    M --> N["Receive official update when released"]
    N --> I
    E --> Z(["Task complete"])
    G --> Z
    L --> Z
```

**Timing requirement:** The examination cell should publish the official assignment and the system should notify the student at least 30 minutes before the exam starts. If the deadline is missed, show that information is not yet published and direct students to verified examination support. Never fabricate allocations or imply that details are available before official publication.

### 5.6 Department learning resources

**Scenario:** A student finds subject-specific notes, PDFs or authorized digital reference books.

```mermaid
flowchart TD
    A(["Dashboard"]) --> B["Open Study Materials"]
    B --> C["Select department"]
    C --> D["Select semester"]
    D --> E["Select subject"]
    E --> F["Search or browse resources"]
    F --> G{"Results available?"}
    G -->|No| H["Show empty state and adjust filters"]
    H --> F
    G -->|Yes| I{"Choose resource type"}
    I -->|Lecture notes| J["Open selected resource"]
    I -->|PDF materials| J
    I -->|Reference books| J
    J --> K{"Resource accessible?"}
    K -->|No| L["Show unavailable or restricted message"]
    L --> F
    K -->|Yes| M["Preview or read resource"]
    M --> N{"Download permitted and requested?"}
    N -->|Yes| O["Download resource"]
    N -->|No| P["Continue reading or return to list"]
    O --> Z(["Task complete"])
    P --> Z
```

**Requirement:** Provide only institution-approved resources and books with appropriate access or distribution permissions.

### 5.7 Faculty directory and private messaging

**Scenario:** A student identifies the correct subject-handling faculty member, checks when they accept texts and sends a doubt or help request.

```mermaid
flowchart TD
    A(["Dashboard"]) --> B["Open Faculty Directory"]
    B --> C["Choose department"]
    C --> D["Choose subject or search staff name"]
    D --> E["View matching faculty profiles"]
    E --> F["Open faculty profile"]
    F --> G["View name, department, designation and handled subjects"]
    G --> H["Check college-hour and outside-college-hour text availability"]
    H --> I{"Text available now?"}
    I -->|Yes| J["Open private conversation"]
    I -->|No| K["Show next available window or response expectations"]
    K --> L{"Send for later response?"}
    L -->|Yes| J
    L -->|No| Z(["Return to directory"])
    J --> M["Enter subject, doubt or help request"]
    M --> N{"Message ready?"}
    N -->|No| M
    N -->|Yes| O["Send text inside CampusConnect"]
    O --> P["Show sent / delivery status"]
    P --> Q["Faculty reviews when available"]
    Q --> R{"Reply status"}
    R -->|Awaiting reply| S["Show pending response"]
    S --> Q
    R -->|Reply received| T["Notify student and open conversation"]
    R -->|Cannot assist| U["Show faculty response or referral"]
    T --> V{"Further clarification needed?"}
    V -->|Yes| M
    V -->|No| Z
    U --> Z
```

**Privacy and availability rules:**

- No faculty personal phone numbers are displayed.
- No direct calls or external calling shortcuts are provided.
- Students and faculty communicate through internal text messages.
- Faculty manage their college-hour and outside-college-hour availability independently.
- Availability indicates preferred response windows, not a promise of immediate replies.
- If the institution supports asynchronous messages outside available hours, explain that they will be reviewed later. Otherwise disable sending until the next permitted window.

### 5.8 Notifications and updates

**Scenario:** A student opens an exam, payment, document or faculty update.

```mermaid
flowchart TD
    A(["Dashboard or received alert"]) --> B["Notification Centre"]
    B --> C{"Notification category"}
    C -->|Exam / timetable| D["Open relevant examination or timetable"]
    C -->|Document request| E["Open document request status"]
    C -->|Payment update| F["Open payment information or request"]
    C -->|Department announcement| G["Read announcement"]
    C -->|Faculty reply| H["Open private conversation"]
    D --> I["Read information and mark notification as read"]
    E --> I
    F --> I
    G --> I
    H --> I
    I --> J{"Further action needed?"}
    J -->|Yes| K["Complete action in related module"]
    J -->|No| Z(["Return to Dashboard"])
    K --> Z
```

### 5.9 Supporting workflow — relevant incharge

**Scenario:** A document or payment-detail request must be reviewed by the right authorized staff member.

```mermaid
flowchart TD
    A(["Student submits request"]) --> B["Route based on request type and assigned responsibility"]
    B --> C["Authorized incharge receives queue item"]
    C --> D["Review request and college records"]
    D --> E{"Can request be fulfilled?"}
    E -->|More details needed| F["Request additional information"]
    F --> G["Notify student and receive response"]
    G --> D
    E -->|Yes| H["Approve and release official information or collection instructions"]
    E -->|No| I["Record rejection reason and next steps"]
    H --> J["Update request status and notify student"]
    I --> J
    J --> K(["Student accesses response"])
```

This supporting flow clarifies the operational dependency for student requests; it is not a full administration portal design.

---

## 6. Screen inventory

| Screen | Module | Priority |
|---|---|---|
| Login | Authentication | High |
| Forgot Password / Recovery | Authentication | High |
| Student Dashboard | Main | High |
| Student Profile | Profile | High |
| Documents List | Documents | High |
| Document Preview | Documents | High |
| Document Request Form | Documents | High |
| Request Status / Details | Documents and Payments | High |
| Payments Dashboard | Payments | High |
| Payment Detail Request | Payments | High |
| Semester Timetable | Academics | High |
| Exam Schedule | Academics | High |
| Hall & Seating Details | Academics | High |
| Study Materials Library | Academics | High |
| Resource Preview | Academics | Medium |
| Faculty Directory | Communication | High |
| Faculty Profile & Availability | Communication | High |
| Text Messages / Conversations | Communication | High |
| Notification Centre | Communication | High |
| Help & Support | Support | Medium |
| Account Settings | Account | Medium |

### Recommended design order

1. Authentication, dashboard and student profile.
2. Document centre, requests and tracking.
3. Payments, timetables and examinations.
4. Study materials and faculty directory.
5. Private messaging and notifications.
6. Responsive and accessible layouts, loading states, empty states, errors and support pages.

---

## 7. Design requirements and validation

### Critical design requirements

| Requirement | Application behaviour |
|---|---|
| Official data | Records and documents originate from authorized college systems. |
| Student privacy | Students see only their own protected personal records and private conversations. |
| Document accessibility | Provide secure authorized downloads or request/collection instructions if a copy is unavailable. |
| Request routing | Send document and payment queries to the correct assigned incharge and track outcomes. |
| Exam timing | Target publication and alert delivery at least 30 minutes before the exam. Handle late publication clearly. |
| Faculty privacy | Text only; no displayed personal phone number or calling feature. |
| Faculty boundaries | Display availability in and outside college hours without guaranteeing a reply. |
| Learning access | Organize notes, PDFs and licensed resources by department, semester and subject. |
| Responsive UX | Ensure readable, usable mobile and desktop layouts. |
| Feedback | Show loading, empty, unavailable, validation, confirmation and error states. |

### User research validation plan

Before finalizing the UX design, interview approximately 5–8 college students across departments and semesters as an initial qualitative study. Involve faculty and administrative incharges to verify whether the proposed operational processes are feasible.

Suggested student interview questions:

1. How do you currently obtain marksheets, certificates or replacement documents?
2. How do you determine which incharge is responsible for a document or payment request?
3. What do you do if payment details or receipts are unavailable?
4. Where do you find semester timetables, exam hall allocations and seating information?
5. How early do you normally receive examination seating details?
6. Where do you obtain subject notes, PDFs and reference books?
7. How do you identify and contact the faculty member who handles a particular subject?
8. How do you know when faculty are available for text-based support?
9. Which academic or administrative task causes the most inconvenience?
10. What would make you trust an official student portal?

### Suggested usability testing tasks

- Find and download a semester marksheet or submit a replacement request.
- Request missing payment details and locate the request status.
- Find an upcoming exam, hall and assigned seat.
- Locate a PDF for a specific department, semester and subject.
- Identify an appropriate faculty member and check their availability before messaging.
- Read a notification and navigate to the relevant page.

Evaluate task completion, navigation confusion, time taken, errors and student feedback. These are proposed measures, not collected results.

### Assumptions and limitations

- The persona, empathy map and representative quote are hypothetical and require research validation.
- The IA uses one centralized portal with optional role-based faculty and administrative interfaces; the exact institutional scope must be confirmed.
- Register-number login, password recovery, account settings, support pages, correction requests and asynchronous messaging are recommended design decisions, not independently confirmed requirements.
- The exact document approval process, faculty response windows, payment request procedures and exam publication policies depend on college authorization.
- The project initially describes a design/prototype. Live downloads, payments records, exam allocations, messaging and official notifications need authorized data integrations and proper security controls.

**Next deliverable:** Low-fidelity wireframes for login, student dashboard and the primary academic document request flow.

---

*End of consolidated UX case study.*

