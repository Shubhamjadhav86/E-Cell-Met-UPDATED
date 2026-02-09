# 🚀 E-Cell MET - The Official Website

Welcome! This is the codebase for the **Entrepreneurship Cell (E-Cell)** at MET Institute of Engineering, Nashik.

Think of this project as a **bridge** between students and the startup world. It allows students to register for events, startups to apply for incubation, and admins to manage everything.

---

## 🏗️ What is inside this project? (Project Structure)

If you are new here, this is your map to understand where everything is located.

### 1. `src/app/` (The Pages)
This folder controls what you see on the screen. Each folder inside it is a "route" (a URL).
*   **`page.tsx`**: The Homepage (Main landing page).
*   **`events/`**: Validates up-to-date events.
*   **`tec/`**: The "The Entrepreneurship Community" page.
*   **`startups/`**: Page for startup information.
*   **`admin/`**: The **Secret Admin Panel**. Only for team members to manage applications.

### 2. `src/components/` (The Building Blocks)
These are the small parts that make up the website. We re-use them to save time.
*   **`Navbar.tsx`**: The top navigation bar.
*   **`Footer.tsx`**: The bottom section with links (credits, social media).
*   **`StartupRegistration.tsx`**: The form for startups to register.
*   **`HorizontalEvents.tsx`**: (Coming soon) The cool sideways scrolling section for events.
*   **`admin/`**: Special components just for the Admin Dashboard (Tables, Charts, Login).

### 3. `src/app/api/` (The Brain / Backend)
This is where the logic happens. These files talk to the database.
*   **`api/startup/route.ts`**: Saves startup registration forms.
*   **`api/tec-community/route.ts`**: Saves student community applications.
*   **`api/admin/`**: Fetches data for the admin dashboard.

### 4. `src/models/` (The Blueprints)
These files tell the Database *how* to save data.
*   **`StartupForm.ts`**: Rules for saving startup details.
*   **`TECCommunity.ts`**: Rules for saving student details.
*   **`Milestone.ts`**: Rules for saving timeline events.

### 5. `src/lib/` (The Tools)
Helper tools that do heavy lifting.
*   **`db.ts`**: The magic code that connects this website to **MongoDB** (the database).

---

## 🛠️ How to Run this Project?

Follow these steps to get the website running on your laptop.

### Step 1: Download the Code
```bash
git clone https://github.com/YourUsername/ecell-met-nextjs.git
cd ecell-met-nextjs
```

### Step 2: Install the Tools
You need to install the dependencies (libraries we used).
```bash
npm install
```

### Step 3: Connect the Database
Create a file named `.env.local` in the main folder and add your MongoDB connection string:
```
MONGODB_URI=your_mongodb_connection_string_here
```

### Step 4: Start the Website
```bash
npm run dev
```
Now, open your browser and go to **[http://localhost:3000](http://localhost:3000)**.

---

## 🔥 Key Features

1.  **Modern Design**: It looks cool! We use **Tailwind CSS** and **Framer Motion** for smooth animations.
2.  **Admin Panel**: A special dashboard (`/admin`) where the E-Cell team can:
    *   See how many people registered.
    *   Approve or Reject applications.
    *   View colorful charts and stats.
3.  **Smart Forms**: The forms check if you typed a valid email or phone number before sending.
4.  **Mobile Friendly**: Works perfectly on your phone.

---

## 🔗 Connect with Us

*   **Website**: [ecell-met.tech](https://ecell-met.tech/)
*   **Instagram**: [@ecell.met](https://www.instagram.com/ecell.met/)
*   **LinkedIn**: [E-Cell MET](https://www.linkedin.com/company/ecell-met/posts/?feedView=all)
*   **Email**: support@ecellmet.tech

---

### 👨‍💻 Developed By
The Technical Team of E-Cell MET.
*(SHUBHAM JADHAV)*
