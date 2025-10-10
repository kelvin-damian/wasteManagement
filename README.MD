# ♻️clean city Recycling tracker

> “Small actions, when multiplied by millions of people, can transform the world.” 🌍  

Welcome to **CleanCity+**, an interactive **Recycling Tracker** designed to help users **log their recycling efforts**, **track eco-points**, and **visualize their environmental impact** in a simple and beautiful interface.

![Recycling Tracker Dashboard](./screenshot/tracker_dashboard.png)  
*(A clean, nature-inspired dashboard that motivates sustainable habits 🌿)*

---

## 🌟 Project Overview 

The **Recycling Tracker** is part of the **CleanCity+ initiative**, built to encourage users to adopt eco-friendly habits while tracking their positive impact.

Users can:  
- 🏆 Track earned **eco points**  
- 🔄 Log recycling **activities**  
- 🧩 View **total entries**  
- 📅 Sort or search through records  

This project was implemented using only **HTML**, **CSS(Bootstrap)**, and **JavaScript**, making it an excellent beginner-level project for understanding real-world UI design and logic building.

---

## 🧰 Tech Stack  

| Tool | Purpose |
|------|----------|
| **HTML5** | Page structure and layout |
| **CSS3 / Flexbox / Grid** | Styling and responsive design |
| **Vanilla JavaScript (ES6)** | Interactivity and DOM manipulation |
| **PrimeIcons / FontAwesome** | Icons and visual cues |
| **Google Fonts** | Clean, modern typography |

---

## 🧩 Implementation Process  

This project was built step-by-step with a focus on structure, reusability, and simplicity.

### 1️⃣ Folder Setup

Created an organized folder layout for scalability:

📁 CleanCity+
┣ 📁 assets/
┣ 📁 css/
┣ 📁 js/
┣ 📁 pages/
┗ index.html


### 2️⃣ Header & Navigation  
A clean and accessible navbar allows users to move between sections (`Home`, `Contact`, `Categories`, `Tracker`, `Pledges`).  
The active page is highlighted with a soft color and hover transition for a friendly UI feel.

### 3️⃣ Dashboard Cards  
Each metric (Eco Points, Items Recycled, Total Entries) is represented with **responsive cards** and **PrimeIcons**:
```html
<div class="card">
  <i class="pi pi-trophy"></i>
  <h3>0</h3>
  <p>Eco Points Earned</p>
</div>

4️⃣ Search & Sort Features

Implemented a live search bar using input event listeners

Dropdown sorting allows the user to reorder recycling logs dynamically

5️⃣ Add Entry Modal

Built a custom modal that lets users add new entries (item name, date, quantity).
Each submission updates the Recycling Log and the dashboard metrics in real-time.

6️⃣ Optional Persistence

For realism, entries can be saved to Local Storage:
```html
localStorage.setItem('recyclingData', JSON.stringify(entries));

>

🎬 Demo Preview and 🌿 Dashboard Overview.

## 📊 Recycling Tracker Dashboards

### Facts and Categories
![Facts and Categories](./screenshot/fact_categories.png)

### Recycling Pledge Dashboard
![Recycling Pledge Dashboard](./screenshot/pledge.png)

### Recycling Tracker Dashboard
![Recycling Tracker Dashboard](./screenshot/tracker_dashboard.png)

--

Visit 👉 https://kelvin-damian.github.io/wasteManagement/




🧠 Lessons Learned

Through this project, I gained hands-on experience with:

Structuring clean and modular HTML layouts

Responsive design using CSS Grid and Flexbox

DOM event handling and data filtering in JavaScript

Enhancing UX with icons, animations, and accessibility best practices

🚀 Future Enhancements

🌐 Backend integration with Node.js + MongoDB for user data persistence

📊 Add chart visualizations for eco progress

🔔 Notifications for milestones (e.g., 100 items recycled)

🌱 User profile system to store achievements and ranks

👨‍💻 Author

Kelvin Nkwor
Software Developer | Passionate about clean design & impactful technology
