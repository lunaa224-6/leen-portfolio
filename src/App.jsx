import React from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Download,
  Sparkles,
  Brain,
  Code2,
  Database,
  BookOpen,
  Cpu,
  ArrowRight,
} from "lucide-react";

const projects = [
  {
    title: "Legends Restaurant System",
    type: "Full-Stack Web",
    description:
      "A Django-based restaurant management system with customer, staff, and manager modules for orders, menu control, users, and dashboards.",
    tech: ["Django", "Python", "HTML", "CSS", "Git"],
    highlight: "Role-based restaurant platform",
  },
  {
    title: "Mental Health Risk Prediction",
    type: "Machine Learning",
    description:
      "A machine learning project that analyzes lifestyle and survey data to predict mental health risk using interpretable models.",
    tech: ["Python", "Pandas", "NumPy", "scikit-learn", "ML"],
    highlight: "Data cleaning + model evaluation",
  },
  {
    title: "Road Network Algorithm Comparison",
    type: "Algorithms",
    description:
      "A shortest-path comparison project using Dijkstra and Bellman-Ford on a real road network dataset.",
    tech: ["Python", "NetworkX", "Algorithms", "Matplotlib"],
    highlight: "Theory + experimental analysis",
  },
  {
    title: "Sentiment Analysis of Mobile Reviews",
    type: "NLP",
    description:
      "An NLP analytics project focused on understanding customer opinions from Amazon unlocked mobile reviews.",
    tech: ["Python", "NLP", "Data Analysis", "Visualization"],
    highlight: "Text-based insight extraction",
  },
  {
    title: "Hotel System",
    type: "OOP Project",
    description:
      "A Java-based hotel management system developed as an object-oriented programming project.",
    tech: ["Java", "OOP", "NetBeans"],
    highlight: "Structured OOP design",
  },
];

const skills = [
  {
    group: "AI & Data",
    items: ["Python", "Pandas", "NumPy", "scikit-learn", "Data Visualization", "Model Evaluation"],
  },
  {
    group: "Web Development",
    items: ["Django", "HTML", "CSS", "React", "Tailwind CSS", "Git/GitHub"],
  },
  {
    group: "Core Strengths",
    items: ["Problem Solving", "Teamwork", "Working Under Pressure", "Analytical Thinking", "Research"],
  },
];

const exploring = [
  "Machine Learning Projects",
  "Full-Stack Development",
  "Data Visualization",
  "Human-Centered AI",
  "Creative Problem Solving",
];

const certificates = [
  "AI for Everyone — Coursera",
  "Advanced AI Concepts and Applications — SDAIA",
  "Women Elevate Training",
];

const links = {
  github: "https://github.com/lunaa224-6",
  linkedin: "https://www.linkedin.com/in/leen-hadari-9aa435373/",
  email: "mailto:lynhdry@gmail.com",
  legendsRepo: "https://github.com/lunaa224-6/Legends_Restaurant.git",
  mentalHealthRepo: "https://github.com/lunaa224-6/Mental-Health-Risk-Prediction.git",
  roadNetworkRepo: "https://github.com/lunaa224-6/Road-Network-Algorithm-Comparison.git",
  sentimentRepo: "https://github.com/lunaa224-6/Amazon-Sentiment-Analysis.git",
  hotelRepo: "https://github.com/lunaa224-6/Hotel-Management-System.git",
};

const legendsFeatures = [
  "Customer registration and login",
  "Menu browsing and item availability",
  "Cart, checkout, and payment simulation",
  "Order tracking with clear status updates",
  "Staff order management workflow",
  "Manager control for menu and users",
];

const legendsModules = [
  {
    title: "Customer Module",
    text: "Customers can create an account, browse available menu items, add items to the cart, checkout, and track their order status.",
  },
  {
    title: "Staff Module",
    text: "Staff members can view customer orders and update the order status such as pending, preparing, out for delivery, or delivered.",
  },
  {
    title: "Manager Module",
    text: "Managers can manage menu items, update availability, add new items, and manage users such as staff and managers.",
  },
];

const hotelFeatures = [
  "Login and account creation",
  "Customer and staff dashboards",
  "Apartment and villa booking",
  "Standard and premium booking types",
  "Booking price calculation",
  "Booking cancellation and availability update",
];

const hotelModules = [
  {
    title: "User Management",
    text: "The system supports customers and staff using a shared Person structure. Customers can create accounts, log in, update contact information, and manage their bookings.",
  },
  {
    title: "Building Management",
    text: "The project includes apartments and villas with different features such as elevators, security systems, gardens, swimming pools, and floor management.",
  },
  {
    title: "Booking Management",
    text: "Customers can create standard or premium bookings, choose booking dates, calculate total price, and cancel bookings when needed.",
  },
];

const mentalHealthFeatures = [
  "Dataset cleaning and preprocessing",
  "Exploratory data analysis",
  "Lifestyle and survey feature analysis",
  "Logistic Regression baseline model",
  "Random Forest comparison model",
  "Evaluation using accuracy, precision, recall, F1-score, and confusion matrix",
];

const mentalHealthModules = [
  {
    title: "Data Preparation",
    text: "The dataset was cleaned and prepared by handling missing values, reviewing feature types, and organizing the target variable for classification.",
  },
  {
    title: "Modeling Approach",
    text: "The project compared Logistic Regression as an interpretable baseline with Random Forest to capture non-linear relationships and feature importance.",
  },
  {
    title: "Evaluation",
    text: "The models were evaluated using classification metrics to understand prediction quality beyond accuracy, especially precision, recall, and F1-score.",
  },
];

const algorithmFeatures = [
  "Shortest path problem on road networks",
  "SNAP roadNet-CA dataset",
  "Dijkstra and Bellman-Ford comparison",
  "Same source-target pairs for fair testing",
  "Average runtime measured in milliseconds",
  "Theoretical and experimental analysis",
];

const algorithmModules = [
  {
    title: "Dataset & Graph Model",
    text: "The project used the SNAP roadNet-CA dataset, where nodes represent road intersections or endpoints and edges represent roads. Since the dataset is unweighted, each edge was treated as weight 1.",
  },
  {
    title: "Algorithm Comparison",
    text: "Dijkstra was selected for its efficiency with non-negative weights, while Bellman-Ford was used for comparison because it handles negative weights and repeated relaxation.",
  },
  {
    title: "Experimental Results",
    text: "The experiments showed that Dijkstra was consistently faster as input size increased, matching the theoretical difference between O((V + E) log V) and O(VE).",
  },
];

const sentimentFeatures = [
  "Text sentiment classification using TextBlob",
  "Polarity-based Positive, Neutral, and Negative labels",
  "Amazon mobile reviews dataset analysis",
  "Product-level review filtering",
  "Sentiment distribution visualization",
  "CSV export of analyzed review results",
];

const sentimentModules = [
  {
    title: "Sentiment Function",
    text: "The project defines a Python function that uses TextBlob polarity to classify each review as Positive, Neutral, or Negative based on clear threshold rules.",
  },
  {
    title: "Product Review Analysis",
    text: "The dataset is loaded with Pandas, filtered to one selected product with enough reviews, and analyzed using review length statistics and sentiment counts.",
  },
  {
    title: "Visualization & Export",
    text: "The project visualizes sentiment distribution, shows sample reviews with polarity values, and exports the final analyzed DataFrame to a CSV file.",
  },
];

function Badge({ children }) {
  return (
    <span className="rounded-full border border-[#C084FC]/30 bg-white/5 px-3 py-1 text-xs text-[#F3E8FF]">
      {children}
    </span>
  );
}

function Card({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

function CardContent({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] text-[#C084FC]">{eyebrow}</p>
      <h2 className="text-3xl font-semibold text-white md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base leading-7 text-white/65">{subtitle}</p>}
    </div>
  );
}

function PrimaryLink({ href, children }) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
      className="inline-flex items-center justify-center rounded-2xl bg-[#C084FC] px-6 py-4 font-medium text-[#12051F] transition hover:-translate-y-0.5 hover:bg-[#E9D5FF]"
    >
      {children}
    </a>
  );
}

function OutlineLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-6 py-4 font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/10"
    >
      {children}
    </a>
  );
}

function LegendsProjectSection() {
  return (
    <section id="legends" className="relative z-10 mx-auto max-w-7xl scroll-mt-10 px-6 py-20">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 shadow-2xl shadow-[#7C3AED]/20 backdrop-blur-xl md:p-10">
        <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge>Featured Full-Stack Project</Badge>

            <h2 className="mt-5 text-4xl font-semibold leading-tight text-white md:text-5xl">
              Legends Restaurant System
            </h2>

            <p className="mt-5 text-base leading-8 text-white/70">
              Legends Restaurant System is a full-stack Django web application designed to organize the restaurant ordering process through three main roles: customers, staff, and managers. The system supports menu browsing, cart checkout, order tracking, staff updates, and management tools in one practical platform.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">Problem</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  Manual restaurant workflows can make it difficult to organize orders, menu updates, customer requests, and staff responsibilities.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">Solution</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  The system connects customers, staff, and managers through a role-based platform that keeps ordering and management clearer.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">My Role</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  I worked on the customer side, including the interface, authentication pages, customer dashboard, and menu browsing experience.
                </p>
              </div>
            </div>

            <div className="mt-7">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-[#C084FC]">
                Key Features
              </p>
              <div className="flex flex-wrap gap-2">
                {legendsFeatures.map((feature) => (
                  <Badge key={feature}>{feature}</Badge>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={links.legendsRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-[#C084FC] px-6 py-4 font-medium text-[#12051F] transition hover:-translate-y-0.5 hover:bg-[#E9D5FF]"
              >
                GitHub Project <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#12051F]/80 shadow-2xl shadow-[#7C3AED]/20"
          >
            <div className="relative h-[330px]">
              <img
                src="/legends/shrimp-pasta.jpg"
                alt="Legends Restaurant menu preview"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0614] via-[#0B0614]/55 to-[#7C3AED]/10" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#E9D5FF]/80">System Preview</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Menu + Ordering Experience</h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-white/70">
                  A visual restaurant interface connected with real Django backend logic for users, menu items, carts, and orders.
                </p>
              </div>
            </div>
            <div className="border-t border-white/10 p-6 font-mono text-sm leading-8 text-[#F3E8FF]">
              <p><span className="text-[#C084FC]">&gt;</span> framework: Django</p>
              <p><span className="text-[#C084FC]">&gt;</span> roles: Customer / Staff / Manager</p>
              <p><span className="text-[#C084FC]">&gt;</span> features: Auth + Cart + Orders + Reports</p>
              <p><span className="text-[#C084FC]">&gt;</span> status: full_stack_system ✨</p>
            </div>
          </motion.div>
        </div>

        <div id="legends-details" className="mt-10 border-t border-white/10 pt-8">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#C084FC]">
            Project Details
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-white/10 bg-[#12051F]/70 p-7">
              <h3 className="text-xl font-semibold text-white">System Modules</h3>
              <p className="mt-4 text-sm leading-7 text-white/65">
                The project is structured around three main roles. Customers can register, log in, browse available menu items, add items to the cart, complete checkout, and track their orders. Staff members manage incoming orders and update their status through the preparation and delivery workflow. Managers control the menu, update item availability, add new items, and manage system users.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-[#12051F]/70 p-7">
              <h3 className="text-xl font-semibold text-white">Technical Summary</h3>
              <p className="mt-4 text-sm leading-7 text-white/65">
                Legends Restaurant System was built using Django, Python, HTML, CSS, SQLite, Git, and GitHub. The project improved my understanding of Django templates, authentication flow, role-based interfaces, cart and order logic, teamwork, and incremental full-stack development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HotelProjectSection() {
  return (
    <section id="hotel" className="relative z-10 mx-auto max-w-7xl scroll-mt-10 px-6 py-20">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 shadow-2xl shadow-[#7C3AED]/20 backdrop-blur-xl md:p-10">
        <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge>Featured OOP Project</Badge>

            <h2 className="mt-5 text-4xl font-semibold leading-tight text-white md:text-5xl">
              Hotel Booking System
            </h2>

            <p className="mt-5 text-base leading-8 text-white/70">
              Hotel Booking System is a Java-based desktop application built using Swing and MySQL. The system allows customers to create accounts, book apartments or villas, choose booking types, calculate prices, and manage reservations through an organized object-oriented structure.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">Problem</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  Managing bookings, customers, and building availability manually can lead to confusion and inefficient reservation handling.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">Solution</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  The system organizes hotel operations through structured booking logic, customer dashboards, and database-connected interfaces.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">My Role</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  I worked on applying object-oriented programming concepts, booking management logic, and GUI interactions using Java Swing.
                </p>
              </div>
            </div>

            <div className="mt-7">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-[#C084FC]">
                Key Features
              </p>
              <div className="flex flex-wrap gap-2">
                {hotelFeatures.map((feature) => (
                  <Badge key={feature}>{feature}</Badge>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={links.hotelRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-[#C084FC] px-6 py-4 font-medium text-[#12051F] transition hover:-translate-y-0.5 hover:bg-[#E9D5FF]"
              >
                GitHub Project <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#12051F]/80 shadow-2xl shadow-[#7C3AED]/20"
          >
            <div className="relative h-[330px]">
              <img
                src="/hotel/hotel-room.png"
                alt="Hotel booking system preview"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0614] via-[#0B0614]/55 to-[#7C3AED]/10" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#E9D5FF]/80">System Preview</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Booking + Property Management</h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-white/70">
                  A Java desktop system for managing customers, reservations, villas, apartments, and booking records.
                </p>
              </div>
            </div>
            <div className="border-t border-white/10 p-6 font-mono text-sm leading-8 text-[#F3E8FF]">
              <p><span className="text-[#C084FC]">&gt;</span> language: Java</p>
              <p><span className="text-[#C084FC]">&gt;</span> interface: Swing GUI</p>
              <p><span className="text-[#C084FC]">&gt;</span> database: MySQL</p>
              <p><span className="text-[#C084FC]">&gt;</span> concepts: OOP + Booking Logic</p>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#C084FC]">
            Project Details
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {hotelModules.map((module) => (
              <div key={module.title} className="rounded-[1.5rem] border border-white/10 bg-[#12051F]/70 p-7">
                <h3 className="text-xl font-semibold text-white">{module.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/65">{module.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MentalHealthProjectSection() {
  return (
    <section id="mental-health" className="relative z-10 mx-auto max-w-7xl scroll-mt-10 px-6 py-20">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 shadow-2xl shadow-[#7C3AED]/20 backdrop-blur-xl md:p-10">
        <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge>Featured Machine Learning Project</Badge>

            <h2 className="mt-5 text-4xl font-semibold leading-tight text-white md:text-5xl">
              Mental Health Risk Prediction
            </h2>

            <p className="mt-5 text-base leading-8 text-white/70">
              Mental Health Risk Prediction is a machine learning project that analyzes lifestyle and survey-based features to classify potential mental health risk. The project focuses on responsible data analysis, interpretable modeling, and comparing machine learning models using clear evaluation metrics.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">Problem</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  Mental health risk can be influenced by many lifestyle, academic, work, and social factors, making manual pattern detection difficult.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">Solution</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  The project applies machine learning models to discover patterns and compare prediction performance using structured metrics.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">My Role</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  I worked on data cleaning, exploratory analysis, model training, evaluation, and explaining results in a clear, non-clinical way.
                </p>
              </div>
            </div>

            <div className="mt-7">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-[#C084FC]">
                Key Features
              </p>
              <div className="flex flex-wrap gap-2">
                {mentalHealthFeatures.map((feature) => (
                  <Badge key={feature}>{feature}</Badge>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={links.mentalHealthRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-[#C084FC] px-6 py-4 font-medium text-[#12051F] transition hover:-translate-y-0.5 hover:bg-[#E9D5FF]"
              >
                GitHub Project <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[1.7rem] border border-white/10 bg-[#12051F]/80 p-6 font-mono text-sm leading-8 text-[#F3E8FF] shadow-2xl shadow-[#7C3AED]/20"
          >
            <p><span className="text-[#C084FC]">&gt;</span> project: Mental Health Risk Prediction</p>
            <p><span className="text-[#C084FC]">&gt;</span> language: Python</p>
            <p><span className="text-[#C084FC]">&gt;</span> libraries: Pandas + NumPy + scikit-learn</p>
            <p><span className="text-[#C084FC]">&gt;</span> models: Logistic Regression + Random Forest</p>
            <p><span className="text-[#C084FC]">&gt;</span> metrics: Accuracy + Precision + Recall + F1</p>
            <p><span className="text-[#C084FC]">&gt;</span> status: interpretable_ml_project ✨</p>
          </motion.div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#C084FC]">
            Project Details
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {mentalHealthModules.map((module) => (
              <div key={module.title} className="rounded-[1.5rem] border border-white/10 bg-[#12051F]/70 p-7">
                <h3 className="text-xl font-semibold text-white">{module.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/65">{module.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AlgorithmProjectSection() {
  return (
    <section id="road-network" className="relative z-10 mx-auto max-w-7xl scroll-mt-10 px-6 py-20">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 shadow-2xl shadow-[#7C3AED]/20 backdrop-blur-xl md:p-10">
        <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge>Featured Algorithm Analysis Project</Badge>

            <h2 className="mt-5 text-4xl font-semibold leading-tight text-white md:text-5xl">
              Road Network Algorithm Comparison
            </h2>

            <p className="mt-5 text-base leading-8 text-white/70">
              This project compares Dijkstra and Bellman-Ford algorithms for solving the shortest path problem on a real California road network dataset. The goal was to analyze both theoretical complexity and actual running time to determine which algorithm is more suitable for road-network routing.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">Problem</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  Road networks require efficient shortest-path algorithms because large graphs can contain millions of intersections and road segments.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">Solution</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  The project implemented and tested Dijkstra and Bellman-Ford on the same graph inputs for a fair performance comparison.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">My Role</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  I worked on dataset preparation, algorithm implementation, timing experiments, complexity comparison, and result interpretation.
                </p>
              </div>
            </div>

            <div className="mt-7">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-[#C084FC]">
                Key Features
              </p>
              <div className="flex flex-wrap gap-2">
                {algorithmFeatures.map((feature) => (
                  <Badge key={feature}>{feature}</Badge>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={links.roadNetworkRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-[#C084FC] px-6 py-4 font-medium text-[#12051F] transition hover:-translate-y-0.5 hover:bg-[#E9D5FF]"
              >
                GitHub Project <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[1.7rem] border border-white/10 bg-[#12051F]/80 p-6 font-mono text-sm leading-8 text-[#F3E8FF] shadow-2xl shadow-[#7C3AED]/20"
          >
            <p><span className="text-[#C084FC]">&gt;</span> dataset: SNAP roadNet-CA</p>
            <p><span className="text-[#C084FC]">&gt;</span> graph: 1,965,206 nodes + 2,766,607 edges</p>
            <p><span className="text-[#C084FC]">&gt;</span> algorithms: Dijkstra + Bellman-Ford</p>
            <p><span className="text-[#C084FC]">&gt;</span> language: Python</p>
            <p><span className="text-[#C084FC]">&gt;</span> libraries: NetworkX + Matplotlib</p>
            <p><span className="text-[#C084FC]">&gt;</span> result: Dijkstra was faster overall</p>
          </motion.div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#C084FC]">
            Project Details
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {algorithmModules.map((module) => (
              <div key={module.title} className="rounded-[1.5rem] border border-white/10 bg-[#12051F]/70 p-7">
                <h3 className="text-xl font-semibold text-white">{module.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/65">{module.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SentimentProjectSection() {
  return (
    <section id="sentiment" className="relative z-10 mx-auto max-w-7xl scroll-mt-10 px-6 py-20">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 shadow-2xl shadow-[#7C3AED]/20 backdrop-blur-xl md:p-10">
        <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge>Featured NLP Project</Badge>

            <h2 className="mt-5 text-4xl font-semibold leading-tight text-white md:text-5xl">
              Sentiment Analysis of Mobile Reviews
            </h2>

            <p className="mt-5 text-base leading-8 text-white/70">
              This project builds a basic sentiment analyzer using Python and TextBlob to classify Amazon mobile product reviews into Positive, Neutral, or Negative sentiment. It combines text processing, product-level filtering, visualization, and CSV export.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">Problem</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  Sellers need a practical way to understand customer opinions from large numbers of text reviews.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">Solution</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  The project uses TextBlob polarity scores to classify reviews and summarize sentiment patterns visually.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#12051F]/70 p-5">
                <p className="text-sm font-semibold text-[#E9D5FF]">My Role</p>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  I implemented the analyzer function, processed review data, created visualizations, and exported the final results.
                </p>
              </div>
            </div>

            <div className="mt-7">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-[#C084FC]">
                Key Features
              </p>
              <div className="flex flex-wrap gap-2">
                {sentimentFeatures.map((feature) => (
                  <Badge key={feature}>{feature}</Badge>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={links.sentimentRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-[#C084FC] px-6 py-4 font-medium text-[#12051F] transition hover:-translate-y-0.5 hover:bg-[#E9D5FF]"
              >
                GitHub Project <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[1.7rem] border border-white/10 bg-[#12051F]/80 p-6 font-mono text-sm leading-8 text-[#F3E8FF] shadow-2xl shadow-[#7C3AED]/20"
          >
            <p><span className="text-[#C084FC]">&gt;</span> project: Sentiment Analysis</p>
            <p><span className="text-[#C084FC]">&gt;</span> language: Python</p>
            <p><span className="text-[#C084FC]">&gt;</span> library: TextBlob</p>
            <p><span className="text-[#C084FC]">&gt;</span> data: Amazon_Unlocked_Mobile.csv</p>
            <p><span className="text-[#C084FC]">&gt;</span> output: product_sentiment_analysis.csv</p>
            <p><span className="text-[#C084FC]">&gt;</span> status: nlp_review_analyzer ✨</p>
          </motion.div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#C084FC]">
            Project Details
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {sentimentModules.map((module) => (
              <div key={module.title} className="rounded-[1.5rem] border border-white/10 bg-[#12051F]/70 p-7">
                <h3 className="text-xl font-semibold text-white">{module.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/65">{module.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LeenAIPortfolio() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0B0614] text-white">
      <div className="pointer-events-none fixed inset-0 opacity-80">
        <div className="absolute left-[-10%] top-[-10%] h-80 w-80 rounded-full bg-[#7C3AED]/35 blur-3xl" />
        <div className="absolute right-[-12%] top-[18%] h-96 w-96 rounded-full bg-[#C084FC]/25 blur-3xl" />
        <div className="absolute bottom-[-15%] left-[28%] h-96 w-96 rounded-full bg-[#E9D5FF]/10 blur-3xl" />
      </div>

      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2 font-semibold tracking-wide">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#C084FC]/20 shadow-lg shadow-[#7C3AED]/30">
            <Sparkles className="h-4 w-4 text-[#E9D5FF]" />
          </div>
          <span>Leen.dev</span>
        </div>
        <div className="hidden items-center gap-6 text-sm text-white/70 md:flex">
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#skills" className="hover:text-white">Skills</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </nav>

      <section className="relative z-10 mx-auto grid min-h-[82vh] max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <Badge>Artificial Intelligence Student</Badge>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            Leen Abdulrahman Hadari
          </h1>
          <div className="mt-5 flex flex-wrap gap-3 text-sm text-white/70">
            <Badge>Imam Abdulrahman Bin Faisal University</Badge>
            <Badge>AI • Data • Web Projects</Badge>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            I enjoy exploring new ideas and turning them into practical projects through hands-on learning, experimentation, and creative problem solving.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-2xl bg-[#C084FC] px-6 py-4 font-medium text-[#12051F] transition hover:-translate-y-0.5 hover:bg-[#E9D5FF]"
            >
              View Projects <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-6 py-4 font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              GitHub Profile
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <Card className="rounded-[2rem] border border-white/10 bg-white/[0.06] shadow-2xl shadow-[#7C3AED]/25 backdrop-blur-xl">
            <CardContent className="p-6 md:p-8">
              <div className="mb-5 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#E9D5FF]" />
                <span className="h-3 w-3 rounded-full bg-[#C084FC]" />
                <span className="h-3 w-3 rounded-full bg-[#7C3AED]" />
              </div>
              <div className="rounded-3xl bg-[#12051F]/80 p-6 font-mono text-sm leading-8 text-[#F3E8FF]">
                <p><span className="text-[#C084FC]">&gt;</span> loading_leen_profile()</p>
                <p><span className="text-[#C084FC]">&gt;</span> university: IAU</p>
                <p><span className="text-[#C084FC]">&gt;</span> focus: AI + Web + Data</p>
                <p><span className="text-[#C084FC]">&gt;</span> status: building_portfolio ✨</p>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-3xl bg-white/5 p-4">
                  <p className="text-2xl font-semibold">5+</p>
                  <p className="text-xs text-white/55">Projects</p>
                </div>
                <div className="rounded-3xl bg-white/5 p-4">
                  <p className="text-2xl font-semibold">AI</p>
                  <p className="text-xs text-white/55">Major</p>
                </div>
                <div className="rounded-3xl bg-white/5 p-4">
                  <p className="text-2xl font-semibold">ML</p>
                  <p className="text-xs text-white/55">Focus</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-12">
        <Card className="rounded-[2rem] border border-white/10 bg-white/[0.055]">
          <CardContent className="p-7 md:p-9">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] text-[#C084FC]">About</p>
            <h2 className="text-2xl font-semibold text-white md:text-3xl">Built through curiosity and hands-on work</h2>
            <p className="mt-4 max-w-4xl text-base leading-8 text-white/65">
              This portfolio is one of the projects I created to showcase my work, skills, and passion for building meaningful technical solutions.
            </p>
          </CardContent>
        </Card>
      </section>

      <section id="projects" className="relative z-10 mx-auto max-w-7xl scroll-mt-10 px-6 py-20">
        <SectionTitle
          eyebrow="Selected Work"
          title="Projects that show how I think and build"
          subtitle="Each project reflects a different side of my skills: AI, data analysis, algorithms, full-stack development, and structured problem solving."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.05 }}>
              <Card className="group flex h-full min-h-[470px] rounded-[1.75rem] border border-white/10 bg-white/[0.055] transition duration-300 hover:-translate-y-1 hover:bg-white/[0.085] hover:shadow-xl hover:shadow-[#7C3AED]/20">
                <CardContent className="flex h-full w-full flex-col p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <Badge>{project.type}</Badge>
                    {project.title === "Legends Restaurant System" ? (
                      <a href="#legends" aria-label="View Legends Restaurant project details">
                        <ExternalLink className="h-4 w-4 text-white/45 transition group-hover:text-[#E9D5FF]" />
                      </a>
                    ) : project.title === "Hotel System" ? (
                      <a href="#hotel" aria-label="View Hotel System project details">
                        <ExternalLink className="h-4 w-4 text-white/45 transition group-hover:text-[#E9D5FF]" />
                      </a>
                    ) : project.title === "Mental Health Risk Prediction" ? (
                      <a href="#mental-health" aria-label="View Mental Health Risk Prediction project details">
                        <ExternalLink className="h-4 w-4 text-white/45 transition group-hover:text-[#E9D5FF]" />
                      </a>
                    ) : project.title === "Road Network Algorithm Comparison" ? (
                      <a href="#road-network" aria-label="View Road Network Algorithm Comparison project details">
                        <ExternalLink className="h-4 w-4 text-white/45 transition group-hover:text-[#E9D5FF]" />
                      </a>
                    ) : project.title === "Sentiment Analysis of Mobile Reviews" ? (
                      <a href="#sentiment" aria-label="View Sentiment Analysis project details">
                        <ExternalLink className="h-4 w-4 text-white/45 transition group-hover:text-[#E9D5FF]" />
                      </a>
                    ) : (
                      <ExternalLink className="h-4 w-4 text-white/45 transition group-hover:text-[#E9D5FF]" />
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-white/65">{project.description}</p>
                  <div className="mt-auto flex min-h-[190px] flex-col justify-between rounded-3xl border border-white/10 bg-[#12051F]/55 p-4">
                    <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C084FC]">Focus</p>
                    <p className="mt-2 text-sm leading-6 text-white/75">{project.highlight}</p>
                    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {project.tech.map((tech) => (
                        <span key={tech} className="flex items-center justify-center rounded-xl bg-white/5 px-3 py-2 text-center text-xs text-[#F3E8FF]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <LegendsProjectSection />

      <MentalHealthProjectSection />

      <AlgorithmProjectSection />

      <SentimentProjectSection />

      <HotelProjectSection />

      <section id="skills" className="relative z-10 mx-auto max-w-7xl scroll-mt-10 px-6 py-20">
        <SectionTitle
          eyebrow="Skill Set"
          title="A practical mix of AI, data, and development"
          subtitle="My skill set is built around creating projects that are useful, understandable, and well-structured."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {skills.map((skill) => (
            <Card key={skill.group} className="rounded-[1.75rem] border border-white/10 bg-white/[0.055]">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C084FC]/15">
                  {skill.group.includes("AI") ? <Brain className="h-5 w-5 text-[#E9D5FF]" /> : skill.group.includes("Web") ? <Code2 className="h-5 w-5 text-[#E9D5FF]" /> : <Cpu className="h-5 w-5 text-[#E9D5FF]" />}
                </div>
                <h3 className="text-xl font-semibold">{skill.group}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {skill.items.map((item) => <Badge key={item}>{item}</Badge>)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-5 px-6 py-20 md:grid-cols-2">
        <Card className="rounded-[1.75rem] border border-white/10 bg-white/[0.055]">
          <CardContent className="p-7">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7C3AED]/20">
              <Database className="h-5 w-5 text-[#E9D5FF]" />
            </div>
            <h2 className="text-2xl font-semibold">Currently Exploring</h2>
            <p className="mt-3 text-sm leading-7 text-white/65">Topics I am actively interested in as I grow in AI and software development.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {exploring.map((item) => <Badge key={item}>{item}</Badge>)}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-[1.75rem] border border-white/10 bg-white/[0.055]">
          <CardContent className="p-7">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7C3AED]/20">
              <BookOpen className="h-5 w-5 text-[#E9D5FF]" />
            </div>
            <h2 className="text-2xl font-semibold">Beyond Coding</h2>
            <p className="mt-3 text-sm leading-7 text-white/65">
              I enjoy analyzing psychology and crime books, connecting patterns, and using curiosity to approach problems from different angles.
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-20">
        <SectionTitle eyebrow="Certificates" title="Learning beyond the classroom" />
        <div className="grid gap-4 md:grid-cols-3">
          {certificates.map((cert) => (
            <div key={cert} className="rounded-3xl border border-white/10 bg-white/[0.055] p-5 text-center text-sm text-white/75">
              {cert}
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="relative z-10 mx-auto max-w-5xl scroll-mt-10 px-6 py-24 text-center">
        <Badge>Contact Me</Badge>
        <h2 className="mt-5 text-4xl font-semibold md:text-5xl">Let’s connect</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/65">
          I am open to AI training opportunities, collaborative projects, and learning experiences where I can keep building and improving.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <PrimaryLink href={links.email}>Email Me</PrimaryLink>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-2xl bg-[#C084FC] px-6 py-4 font-medium text-[#12051F] transition hover:-translate-y-0.5 hover:bg-[#E9D5FF]"
          >
            LinkedIn
          </a>
          <a
            href="https://wa.me/966556730307"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-2xl bg-[#C084FC] px-6 py-4 font-medium text-[#12051F] transition hover:-translate-y-0.5 hover:bg-[#E9D5FF]"
          >
            0556730307
          </a>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-6 py-8 text-center text-sm text-white/45">
        © 2026 Leen Abdulrahman Hadari — AI Portfolio
      </footer>
    </main>
  );
}
