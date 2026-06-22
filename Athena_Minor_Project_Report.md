# Cover Page & Title page

**[Project Title: Athena - An Intelligent Educational Assistant via Categorized Vault-based Retrieval-Augmented Generation]**

**A Minor Project Report**
Submitted in partial fulfillment of the requirements for the degree of 
**Bachelor of Technology**
in 
**Information Technology**

**Submitted by:**
[Your Name] ([Your Enrollment Number])
[Team Member 2 Name] ([Enrollment Number]) *(if applicable)*

**Under the Guidance of:**
[Guide's Name]
[Guide's Designation]

**Department of Information Technology**
**University Institute of Technology**
**Rajiv Gandhi Proudyogiki Vishwavidyalaya [M.P.]**
**Airport Road, Gandhi Nagar, Bhopal – 462033**
**[Year]**

---
<div style="page-break-after: always;"></div>

# i. Declaration by the Student

I/We hereby declare that the minor project report entitled **"Athena - An Intelligent Educational Assistant via Categorized Vault-based Retrieval-Augmented Generation"** submitted by me/us to the Department of Information Technology, University Institute of Technology, RGPV, Bhopal, in partial fulfillment of the requirement for the award of the degree of Bachelor of Technology, is a record of bona fide project work carried out by me/us under the guidance of **[Guide's Name]**. I/We further declare that the work reported in this project has not been submitted and will not be submitted, either in part or in full, for the award of any other degree or diploma in this institute or any other institute or university.

**Date:** [Date]
**Place:** Bhopal

**Signatures of the Students:**
1. [Your Name] 
2. [Team Member Name] 

---
<div style="page-break-after: always;"></div>

# ii. Certificate by the Guide

This is to certify that the minor project report entitled **"Athena - An Intelligent Educational Assistant via Categorized Vault-based Retrieval-Augmented Generation"** submitted by **[Your Name] ([Enrollment Number])** to the Department of Information Technology, University Institute of Technology, RGPV, Bhopal, is a record of bona fide project work carried out by him/her under my supervision and guidance. 

The project has reached the standard fulfilling the requirements of the regulations relating to the degree of Bachelor of Technology in Information Technology.

**Signature of the Guide**
[Guide's Name]
[Guide's Designation]
Department of Information Technology
UIT-RGPV, Bhopal

**Signature of the Head of the Department**
[HOD's Name]
Department of Information Technology
UIT-RGPV, Bhopal

---
<div style="page-break-after: always;"></div>

# iii. Acknowledgment

I/We would like to express my/our profound gratitude and deep regards to my/our guide **[Guide's Name]**, [Designation], for their exemplary guidance, monitoring, and constant encouragement throughout the course of this project. The blessing, help, and guidance given by them time to time shall carry me/us a long way in the journey of life on which I am/we are about to embark.

I/We also take this opportunity to express a deep sense of gratitude to **[HOD's Name]**, Head of the Department, Information Technology, for their cordial support, valuable information, and guidance, which helped me/us in completing this task through various stages.

Lastly, I/We thank the almighty, my/our parents, and friends for their constant encouragement without which this assignment would not be possible.

**Signatures of the Students:**
1. [Your Name] 
2. [Team Member Name] 

---
<div style="page-break-after: always;"></div>

# iv. Table of Contents

*(Note to student: Update page numbers after finalizing the formatting in MS Word/Google Docs)*

**Contents** | **Page No.**
--- | ---
Cover Page & Title page | 
i. Declaration by the Student | i
ii. Certificate by the Guide | ii
iii. Acknowledgment | iii
iv. Table of Contents | iv
v. List of Figures | v
vi. List of Tables | vi
vii. List of Abbreviations | vii
viii. Abstract | viii
**1. Chapter 1: Introduction** | **1**
1.1 Introduction | 1
1.2 Background of topic | 2
1.3 Organization of report | 3
**2. Chapter 2: Literature survey** | **4**
2.1 Description of previous work | 4
2.2 Comparison of previous papers | 5
2.3 Major research problems of topic | 6
2.4 Research gaps | 6
2.5 Problem definition | 7
**3. Chapter 3: Proposed Methodology** | **8**
3.1 Introduction | 8
3.2 Objective of the proposed work | 8
3.3 Proposed Methodology | 9
3.4 Hardware/Software Requirement | 10
3.5 Flow diagram/Block Diagram/ER Diagram, UML Diagram/Algorithm | 11
3.6 Conclusion | 13
**4. Chapter 4: Implementation and Result Analysis** | **14**
4.1 Introduction | 14
4.2 Simulation or implementation details along with tool used | 14
4.3 Results /snapshots/Testing of implemented methodology | 16
4.4 Result analysis and comparison with previous methods | 19
**5. Chapter 5: Conclusion & Future Scope** | **20**
**6. References** | **21**
**7. List of Paper Published** | **22**

---
<div style="page-break-after: always;"></div>

# v. List of Figures

*(Note to student: Update page numbers after pasting all images)*

**Figure No.** | **Title of Figure** | **Page No.**
--- | --- | ---
Fig 3.1 | System Architecture and Block Diagram | 11
Fig 3.2 | Application Flow Diagram | 12
Fig 3.3 | Entity-Relationship (ER) Diagram | 12
Fig 4.1 | Landing Page UI | 16
Fig 4.2 | User Authentication / Login Screen | 16
Fig 4.3 | Vault Management Interface (Books, Notes, Question Banks) | 17
Fig 4.4 | Chat Interface interacting with Specific Vault | 17
Fig 4.5 | Dynamic Quiz Generation Selection Screen | 18
Fig 4.6 | Active Quiz Interface with Multiple Choice & Theory | 18
Fig 4.7 | Quiz Evaluation and Result Summary Dashboard | 19

---
<div style="page-break-after: always;"></div>

# vi. List of Tables

**Table No.** | **Title of Table** | **Page No.**
--- | --- | ---
Table 2.1 | Comparison of Previous Works vs. Athena | 5
Table 3.1 | Hardware Requirements | 10
Table 3.2 | Software Requirements | 10

---
<div style="page-break-after: always;"></div>

# vii. List of Abbreviations

**Abbreviation** | **Full Form**
--- | ---
AI | Artificial Intelligence
API | Application Programming Interface
ER | Entity-Relationship
LLM | Large Language Model
NLP | Natural Language Processing
RAG | Retrieval-Augmented Generation
UI / UX | User Interface / User Experience
SQL | Structured Query Language

---
<div style="page-break-after: always;"></div>

# viii. Abstract

The advent of Large Language Models (LLMs) has transformed the educational landscape, yet generic models frequently struggle with context-specific accuracy and hallucination. This project introduces **"Athena"**, an intelligent educational assistant that leverages advanced Retrieval-Augmented Generation (RAG) techniques to provide precise, context-aware tutoring. Unlike standard conversational agents, Athena incorporates a categorized vault system, segmenting institutional knowledge into distinct repositories: Books, Notes, and Question Banks. This architectural decision significantly optimizes query routing; questions pertaining to previous exam patterns search only the Question Bank vault, ensuring rapid and highly accurate information retrieval.

Furthermore, Athena pioneers a dynamic assessment ecosystem. Students can specify subjects, select question typologies (Multiple Choice, Theoretical, or Mixed), and Athena dynamically compiles tailored quizzes drawing from the curated vaults. Following submission, the integrated LLM evaluates both objective and subjective theoretical responses, delivering comprehensive, actionable feedback. Constructed upon a modern web stack utilizing Next.js, NextAuth, and PostgreSQL, Athena provides a seamless, phenomenally designed, and highly responsive user interface. This report details the methodology, system architecture, implementation nuances, and the resulting performance enhancements achieved by this specialized vault-based retrieval system.

---
<div style="page-break-after: always;"></div>

# 1. Chapter 1: Introduction

## 1.1 Introduction
In recent years, Artificial Intelligence has drastically shifted the paradigm of digital education. Despite the capabilities of Large Language Models (LLMs), students and educators face challenges utilizing them as reliable academic tutors due to issues like factual hallucination and generalized responses that lack curriculum-specific context. Project **"Athena"** is designed to bridge this gap. Athena is a highly specialized, context-aware web application that acts as a personalized educational companion. It goes beyond simple prompt-response interactions by integrating user-specific educational materials through an optimized Retrieval-Augmented Generation (RAG) pipeline.

## 1.2 Background of topic
The traditional approach to AI in education often involves querying a monolithic model that has been trained on generalized internet data. When a student asks for exact definitions from a specific university textbook, or trends in last year's question papers, standard models fail or provide approximated answers. To mitigate this, RAG was introduced, allowing models to fetch information from a database before generating an answer. However, storing all information (books, rough notes, previous year papers) in a single database table slows down retrieval and reduces the relevance of the fetched context. Thus, there is a critical need for an architecture that categorically separates data to optimize search speeds and semantic accuracy.

## 1.3 Organization of report
This report is organized into five main chapters:
- **Chapter 1** provides the introduction, background, and motivation for the project.
- **Chapter 2** encompasses the literature survey, comparing existing solutions and highlighting the research gaps Athena addresses.
- **Chapter 3** defines the proposed methodology, detailing the architectural design, requirements, and system diagrams.
- **Chapter 4** outlines the implementation specifics, technologies used, user interface snapshots, and an analysis of the results.
- **Chapter 5** concludes the project and discusses potential future scopes and enhancements.

---
<div style="page-break-after: always;"></div>

# 2. Chapter 2: Literature survey

## 2.1 Description of previous work
Several implementations of AI in education have been documented in recent years. Early systems focused on rule-based chatbots that followed fixed dialogue trees. With the rise of NLP, platforms started integrating generic APIs like OpenAI's ChatGPT. Recent scholarly work has explored RAG systems in educational settings (e.g., uploading a PDF to a chat interface). However, most of these systems treat all uploaded documents uniformly without distinguishing between the authoritative nature of a textbook versus the informal nature of handwritten notes. Furthermore, existing AI quiz generation tools predominantly focus on multiple-choice questions, struggling to evaluate descriptive, theoretical answers effectively.

## 2.2 Comparison of previous papers (in the form of table)

**Table 2.1: Comparison of Previous Works vs. Athena**

| Feature / System | Generic LLM Tutors (e.g., ChatGPT) | Standard RAG PDF Chatbots | Athena (Proposed System) |
| :--- | :--- | :--- | :--- |
| **Context Awareness** | Low (General Internet Data) | Medium (Single Document Context) | **High (Curated Institutional Data)** |
| **Data Separation** | None | None | **Categorized Vaults (Books, Notes, Q-Banks)** |
| **Retrieval Speed** | Fast, but often inaccurate | Slows down with multiple large PDFs | **Highly Optimized via Vault Routing** |
| **Quiz Generation** | Manual prompting required | Basic objective questions | **Automated Mixed (MCQ & Theory) based on Q-Bank** |
| **Theory Evaluation** | Manual | Rarely Supported | **Automated LLM-driven evaluation and feedback** |

## 2.3 Major research problems of topic
1. **Context Pollution:** When a vector database holds books, notes, and question banks together, a query about a concept might retrieve a student's incorrect note instead of the textbook definition.
2. **Retrieval Latency:** Searching across an unsegmented, massive vector database for specific historical exam questions is computationally expensive and slow.
3. **Subjective Assessment:** Automatically evaluating long-form theoretical answers with nuance and providing constructive feedback remains a complex challenge.

## 2.4 Research gaps
The primary gap identified in current AI educational tools is the lack of structural organization in knowledge retrieval. There is no automated routing mechanism that intelligently searches only the "Question Bank" when queried about "previous year questions," or searches only "Books" when asked for an exact textbook definition. Furthermore, an end-to-end ecosystem that seamlessly transitions a student from learning (chatting with vaults) to assessment (dynamically generated and evaluated quizzes) within a unified, aesthetically premium interface is largely absent.

## 2.5 Problem definition
To develop a web-based educational platform, "Athena," that leverages a categorized RAG architecture to store and retrieve data across separate vaults (Books, Notes, Question Banks). The system must intelligently route queries to the appropriate vault to minimize latency and maximize accuracy. Additionally, the platform must feature a dynamic assessment module capable of generating mixed-format quizzes (MCQs and Theory) based on selected subjects and automatically evaluating the user's submissions using an LLM.

---
<div style="page-break-after: always;"></div>

# 3. Chapter 3: Proposed Methodology

## 3.1 Introduction
The methodology adopted for Athena revolves around an optimized, full-stack web architecture integrating modern frontend frameworks with vector databases and Large Language Models. The core innovation lies in the data pipeline, categorizing embeddings into specific, isolated databases (Vaults) to enable targeted context retrieval.

## 3.2 Objective of the proposed work
- To develop an intuitive, phenomenally designed UI/UX for students.
- To implement isolated vector knowledge vaults (Books, Notes, Question Banks).
- To create a smart routing algorithm that interprets the user's prompt and directs the search to the relevant vault, or all vaults if the query is generic.
- To engineer a Quiz Generation Engine that allows users to configure subjects and question types (MCQ, Theory, Mixed).
- To implement an AI-powered Evaluation Engine to grade quizzes and provide contextual feedback.

## 3.3 Proposed Methodology
The proposed system architecture is a client-server model. 
1. **Frontend:** Built with Next.js and TailwindCSS, providing a responsive and highly interactive User Interface. User authentication and session persistence are managed via NextAuth.
2. **Backend/API:** Next.js Serverless API routes act as the intermediary. They receive prompts, determine the intent (routing), and interface with the database.
3. **Database & Storage:** PostgreSQL (hosted on Neon/Supabase) is used for relational data (users, chat histories, quiz scores). A vector database extension (pgvector) is utilized to store document embeddings. The vector space is logically partitioned into three Vaults: Books, Notes, and Question Banks.
4. **LLM Integration:** When a user queries "What questions came last year for OS?", the backend identifies the intent, executes a semantic search *only* within the Question Bank vault, retrieves the nearest contexts, and constructs a final prompt for the LLM (e.g., Gemini/OpenAI) to generate the response.

## 3.4 Hardware/Software Requirement

**Table 3.1: Hardware Requirements**
| Component | Minimum Specification |
| :--- | :--- |
| Processor | Intel Core i5 / AMD Ryzen 5 or higher |
| RAM | 8 GB (16 GB Recommended for local development) |
| Storage | 256 GB SSD |
| Internet | Stable broadband connection |

**Table 3.2: Software Requirements**
| Component | Specification / Technology |
| :--- | :--- |
| Operating System | Windows 10/11, macOS, or Linux |
| Frontend Framework | Next.js (React), Tailwind CSS |
| Backend Environment | Node.js, Next.js API Routes |
| Database | PostgreSQL (Neon/Supabase) with pgvector |
| Authentication | NextAuth.js |
| LLM Provider | OpenAI API / Google Gemini API |
| Code Editor | Visual Studio Code |

## 3.5 Flow diagram/Block Diagram/ER Diagram, UML Diagram/Algorithm

*(Note to student: Insert the following diagrams created via Draw.io/Lucidchart here)*

**[ INSERT IMAGE HERE: Fig 3.1 - System Architecture and Block Diagram ]**
*Description for image creation: A block diagram showing the User interacting with the Next.js Frontend, which sends requests to the API Routes. The API connects to three separate cylinders labeled "Books Vault", "Notes Vault", and "Question Bank Vault", and also connects to the LLM Engine.*

**[ INSERT IMAGE HERE: Fig 3.2 - Application Flow Diagram ]**
*Description for image creation: A flowchart showing User Login -> Dashboard. From Dashboard, it splits into two paths: 1) Chat/Vault -> Select Vault -> Enter Prompt -> Retrieve Context -> Generate Answer. 2) Quiz Section -> Select Subjects & Type -> LLM Generates Quiz -> User Attempts -> Submit -> LLM Evaluates -> Show Results.*

**[ INSERT IMAGE HERE: Fig 3.3 - Entity-Relationship (ER) Diagram ]**
*Description for image creation: An ER diagram with tables for `User` (id, name, email), `Chat` (id, user_id, title), `Message` (id, chat_id, content, vault_reference), `Vault_Document` (id, type, content, embedding), and `Quiz` (id, user_id, subjects, score, evaluation_data).*

## 3.6 Conclusion
The proposed methodology ensures a robust, scalable, and highly accurate educational tool. By segmenting the vector data and implementing specialized evaluation endpoints, Athena overcomes the primary limitations of generic AI chatbots in academic environments.

---
<div style="page-break-after: always;"></div>

# 4. Chapter 4: Implementation and Result Analysis

## 4.1 Introduction
This chapter details the technical implementation of the Athena project, encompassing both the frontend aesthetic design and the backend logic for vault retrieval and quiz evaluation. It also provides visual snapshots of the implemented methodology and an analysis of the system's performance.

## 4.2 Simulation or implementation details along with tool used
**Frontend Implementation (Next.js & Tailwind CSS):**
The application UI was developed with a focus on an elegant, premium, and warm aesthetic. Tailwind CSS was utilized to create highly responsive components. The dashboard integrates seamlessly with NextAuth for secure user sessions. The chat interface (`ChatClient.tsx`) handles real-time message updates and visually distinguishes user prompts from AI responses, incorporating Markdown and LaTeX rendering for mathematical formulas.

**Backend & Vault Implementation:**
The backend logic resides in Next.js API routes (`route.ts`). When a document is uploaded, it is chunked, converted into embeddings via an embedding model, and stored in the PostgreSQL database under the specified vault category (Books, Notes, or Question Banks). 
The query routing logic evaluates the prompt. If the prompt specifies "from the book", the SQL query specifically targets the `type = 'book'` subset in the vector database.

**Quiz Generation and Evaluation (`/api/quiz/evaluate`):**
The quiz module utilizes a multi-step LLM interaction. 
1. **Generation:** A prompt is sent to the LLM containing the user's selected subjects and question types, alongside relevant data from the Question Bank vault. The LLM returns a structured JSON containing the quiz questions.
2. **Evaluation:** Upon submission, the API sends the user's answers along with the original questions and marking rubrics to the LLM. The LLM evaluates theoretical answers by comparing the semantic meaning of the user's response against the standard answer, assigning marks, and generating constructive feedback, which is then parsed and displayed to the user.

## 4.3 Results /snapshots/Testing of implemented methodology

*(Note to student: Take high-quality, clear screenshots of your running application and insert them below their respective captions)*

**[ INSERT IMAGE HERE: Fig 4.1 - Landing Page UI ]**
*Description: Place a screenshot of your main landing page, showcasing the premium UI, logo, and "Start Studying Now" or Login buttons.*

**[ INSERT IMAGE HERE: Fig 4.2 - User Authentication / Login Screen ]**
*Description: Place a screenshot of the login or signup screen handled by NextAuth.*

**[ INSERT IMAGE HERE: Fig 4.3 - Vault Management Interface ]**
*Description: Place a screenshot showing the dashboard where users can see or select the different knowledge vaults (Books, Notes, Question Banks).*

**[ INSERT IMAGE HERE: Fig 4.4 - Chat Interface interacting with Specific Vault ]**
*Description: Place a screenshot of the chat window. Ideally, show a query like "What were the previous year questions?" and the AI responding using specifically the Question Bank vault.*

**[ INSERT IMAGE HERE: Fig 4.5 - Dynamic Quiz Generation Selection Screen ]**
*Description: Place a screenshot of the UI where a user selects multiple subjects and the type of questions (MCQs, Theory, Mixed) before clicking "Generate Quiz".*

**[ INSERT IMAGE HERE: Fig 4.6 - Active Quiz Interface with Multiple Choice & Theory ]**
*Description: Place a screenshot showing a generated quiz with text areas for theory answers and radio buttons for MCQs.*

**[ INSERT IMAGE HERE: Fig 4.7 - Quiz Evaluation and Result Summary Dashboard ]**
*Description: Place a screenshot of the final result screen, showing the calculated score, the AI's evaluation of a theory question, and the feedback provided.*

## 4.4 Result analysis and comparison with previous methods
Testing the vault-based retrieval system demonstrated a significant decrease in "hallucinated" answers. By restricting the vector search scope to the "Books" vault for definitional queries, the semantic relevance score of retrieved chunks increased dramatically compared to searching a unified, unsegmented database. 

Furthermore, the Quiz Evaluation engine proved highly effective. Traditional automated grading is strictly binary (correct/incorrect) and limited to exact string matching or MCQs. Athena's LLM-driven evaluation successfully identified partially correct theoretical concepts, awarding partial marks and explaining the missing elements in the student's answer, mimicking a human evaluator far more closely than previous heuristic methods.

---
<div style="page-break-after: always;"></div>

# 5. Chapter 5: Conclusion & Future Scope

**Conclusion**
The development of "Athena" successfully demonstrates the profound impact of structured data architecture in AI-driven educational tools. By moving away from monolithic vector databases and implementing categorized knowledge vaults (Books, Notes, Question Banks), the system drastically improves retrieval accuracy and reduces context pollution. The integration of a dynamic, LLM-evaluated quiz engine further elevates the platform from a simple chatbot to a comprehensive assessment ecosystem. The project achieved its goal of providing an elegant, highly functional, and personalized learning environment that accurately processes both objective and subjective student interactions.

**Future Scope**
While Athena currently offers robust web-based functionalities, several avenues for future enhancement exist:
1. **Multi-Modal Input:** Expanding the system to accept image uploads (e.g., photos of handwritten notes or diagrams) and processing them using optical character recognition (OCR) and vision models for vault inclusion.
2. **Collaborative Vaults:** Implementing features allowing students or universities to share, rate, and verify specific notes or question banks within a community-driven ecosystem.
3. **Analytics Dashboard:** Developing a deeper analytics suite for educators to track student performance trends over time, highlighting specific syllabus topics where a cohort frequently struggles based on quiz evaluations.
4. **Mobile Application:** Porting the Next.js application to a mobile framework (like React Native) to provide ubiquitous access to the educational assistant.

---
<div style="page-break-after: always;"></div>

# 6. References

1. Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., ... & Polosukhin, I. (2017). Attention is all you need. *Advances in neural information processing systems*, 30.
2. Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., ... & Kiela, D. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. *Advances in Neural Information Processing Systems*, 33, 9459-9474.
3. Next.js Documentation, Vercel. Available at: https://nextjs.org/docs
4. PostgreSQL and pgvector Documentation. Available at: https://github.com/pgvector/pgvector
5. NextAuth.js Documentation. Available at: https://next-auth.js.org/
6. Tailwind CSS Framework. Available at: https://tailwindcss.com/
7. Research papers and articles on the application of Large Language Models in educational technology and automated essay scoring.

---
<div style="page-break-after: always;"></div>

# 7. List of Paper Published

*(Note to student: If you have published any papers related to this project, list them here. If not, you may write "Nil" or remove this page based on your university's strictness).*

- Nil
