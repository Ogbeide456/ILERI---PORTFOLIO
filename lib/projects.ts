export interface Project {
  slug: string;
  title: string;
  description: string;
  image: string;
  summary: string;
  problem: string;
  built: string;
  lessons: string[];
  tags: string[];
  link: string;
  sourceCode?: string;
}

export const projects: Project[] = [
  {
    slug: 'property-plug',
    title: 'Property Plug Project',
    description:
      'A real-estate platform for landlords, tenants, and general users to buy, sell, or rent properties.',
    image: '/property-plug.jfif',
    summary:
      'Property Plug brings property-buying, selling, and rental use cases together for landlords, tenants, and general users.',
    problem:
      'People exploring real estate need a clear way to find property opportunities that fit whether they are buying, selling, renting, or managing a property.',
    built:
      'I built a property platform centred on buying, selling, and renting, for landlords, tenants, and general users.',
    lessons: [
      'A product serving different roles needs to make each audience and its relevant actions easy to understand.',
      'Property listings benefit from clear presentation so people can evaluate opportunities before taking the next step.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://psychological-bronze-mqy1naebp2.edgeone.app/landingpageregistereduser.html',
    sourceCode: 'https://github.com/Ogbeide456/PROPERTY-PLUG-PROJECT',
  },
  {
    slug: 'academic-performance-predictor',
    title: 'Academic Performance Predictor Web App',
    description:
      'A machine-learning web app that estimates students’ GPA from academic, behavioural, and lifestyle factors.',
    image: '/screenshot-1788785589556.png',
    summary:
      'The Academic Performance Predictor explores how academic, behavioural, and lifestyle factors can be used to estimate a student’s GPA.',
    problem:
      'Students and educators may want a more considered view of academic performance than a single input can provide. This project brings several types of factors into one prediction experience.',
    built:
      'I built a machine-learning-driven web app that estimates GPA from key academic, behavioural, and lifestyle factors.',
    lessons: [
      'A prediction should be communicated as an estimate based on its inputs, not as a guaranteed outcome.',
      'Combining several kinds of information makes it important to present the prediction experience clearly.',
    ],
    tags: [
      'Python',
      'Flask',
      'Scikit-Learn',
      'NumPy',
      'Pandas',
      'Joblib',
      'Plotly',
      'Streamlit',
      'HTML',
      'CSS',
    ],
    link: 'https://academic-performance-predictor2026.streamlit.app/',
    sourceCode: 'https://github.com/Ogbeide456/ACADEMIC-PERFORMANCE-PREDICTOR',
  },
  {
    slug: 'emotion-detector',
    title: 'Emotion Detector Web App',
    description:
      'A deep-learning web app that predicts an emotion category from an uploaded facial image.',
    image: '/emotion-detector.jfif',
    summary:
      'The Emotion Detector analyses an uploaded facial image and predicts the most likely emotion from a set of standard categories.',
    problem:
      'Reading facial expressions is subjective. This project explores a machine-learning approach to classifying an image into a consistent set of emotion labels.',
    built:
      'I built an application that accepts a facial image, processes it with a trained deep-learning model, and predicts one of seven categories: Angry, Disgust, Fear, Happy, Sad, Surprise, or Neutral.',
    lessons: [
      'Image-based prediction tools need to make the upload process and the meaning of their output clear.',
      'A predicted category should be presented as a model result rather than a definitive statement about a person.',
    ],
    tags: [
      'Python',
      'Flask',
      'Scikit-Learn',
      'NumPy',
      'Pandas',
      'Joblib',
      'Plotly',
      'Streamlit',
      'HTML',
      'CSS',
    ],
    link: 'https://emotion-detector-ogbeide-samuel-22cd032172-qxyfzhp8x2tujwqg64n.streamlit.app/',
    sourceCode:
      'https://github.com/Ogbeide456/EMOTION-DETECTOR-OGBEIDE-SAMUEL-22CD032172',
  },

  {
    slug: 'breast-cancer-predictor',
    title: 'Breast Cancer Prediction System Web App',
    description:
      'An interactive Streamlit machine learning application that classifies breast tumors as Benign or Malignant using five mean tumor measurements and Logistic Regression.',

    image: '/Breast_cancer.png',

    summary:
      'The Breast Cancer Prediction System uses Logistic Regression trained on Scikit-learn’s Wisconsin Breast Cancer dataset to classify tumors as Benign or Malignant. Users can enter five tumor measurements: mean radius, mean perimeter, mean area, mean smoothness, and mean concavity. The application displays the predicted classification alongside the model’s estimated probabilities for both classes.',

    problem:
      'Distinguishing benign from malignant breast tumors is an important part of breast cancer assessment. This project demonstrates how machine learning can use measurements extracted from tumor samples to support educational exploration of tumor classification. It provides an interactive interface for entering tumor measurements and viewing a model-generated prediction, while emphasizing that the output is not a substitute for professional medical diagnosis.',

    built:
      'I developed a Streamlit-based breast cancer prediction application using Python and Scikit-learn. I trained a Logistic Regression classifier on the Wisconsin Breast Cancer dataset, selected five mean tumor features, and integrated StandardScaler into a preprocessing and classification pipeline. I evaluated the model using accuracy, precision, recall, F1-score, and a classification report, then saved the trained pipeline with Joblib for reuse. The web interface accepts tumor measurements, predicts whether the sample is Benign or Malignant, and displays the estimated probabilities for both classes.',

    lessons: [
      'Feature selection allows a machine learning model to focus on specific tumor measurements, but using only five features may limit its predictive performance compared with a model trained on a broader set of diagnostic measurements.',
      'Integrating StandardScaler and Logistic Regression into a single pipeline ensures that input features receive the same preprocessing during training and prediction.',
      'Evaluating a classification model with precision, recall, F1-score, and accuracy provides a more informative assessment than accuracy alone, particularly for medical classification tasks.',
      'Displaying class probabilities alongside predictions helps communicate model uncertainty, but these probabilities should not be interpreted as a patient’s clinical probability of having cancer without appropriate validation and calibration.',
      'Saving the trained pipeline with Joblib makes it possible to reuse the model in the deployed application without retraining it every time the app runs.',
    ],

    tags: [
      'Python',
      'Streamlit',
      'Machine Learning',
      'Scikit-Learn',
      'Logistic Regression',
      'NumPy',
      'Pandas',
      'Joblib',
      'Data Preprocessing',
      'Classification',
    ],

    link:
      'https://breastcancerprojectogbeidesamuel22cd032172-qilve9xa56n8epdne9f.streamlit.app/',

    sourceCode:
      'https://github.com/Ogbeide456/BreastCancer_Project_OgbeideSamuel_22CD032172',
  },
  {
    slug: 'leonida-gta',
    title: 'Leonida GTA',
    description:
      'An unofficial, highly responsive Grand Theft Auto VI fan web application featuring interactive character profiles, trailer showcases, soundtrack playback, and a character-match quiz.',
    image: '/leonida-gta.jpg',
    summary:
      'Leonida GTA is an unofficial, responsive Grand Theft Auto VI fan platform that delivers an immersive exploration of the fictional state of Leonida and Vice City. The web application brings together official YouTube trailer showcases, an interactive character rail with trait profiles, a Spotify-powered soundtrack experience with preview playback, and an eight-question character-match quiz. The quiz normalizes user scores across six personality traits, compares them against character profiles, generates downloadable result cards, and saves quiz history locally in the browser.',
    problem:
      'Grand Theft Auto VI fans looking to explore the setting, lore, characters, trailers, and soundtrack often encounter fragmented sources across the web. This project unifies those multimedia experiences into a single, cohesive, high-performance web application. It addresses the technical challenge of building a rich client-side experience with seamless offline resilience—providing CSS fallbacks when external Rockstar media endpoints fail, maintaining Spotify playback even without API keys, and persisting quiz history locally without requiring user accounts or external databases.',
    built:
      'I built a full-stack web application leveraging a React, TypeScript, and Vite single-page application on the frontend paired with an Express service on the backend. The interface is styled with Tailwind CSS, animated using GSAP and ScrollTrigger, and utilizes Lucide React icons. I engineered an 8-question quiz engine that normalizes responses across six core traits (Loyalty, Ambition, Risk, Charm, Caution, Hustle) to determine personality matches and runner-ups, with PNG card export via html-to-image and local history storage. On the backend, I built Express endpoints to interface with the Spotify Web API using OAuth client-credentials token caching for track previews, while integrating Vercel Speed Insights and Vitest test suites.',
    lessons: [
      'Designing for graceful degradation ensures a robust user experience: character cards maintain local CSS gradient fallbacks when third-party CDN images fail, and soundtrack playback remains accessible via iframe embeds even when Spotify API credentials or preview clips are unavailable.',
      'Client-side privacy and persistence can be effectively achieved using browser localStorage, but robust schema validation and error-handling are essential so corrupted or outdated entries do not crash the application.',
      'Normalizing multi-dimensional trait weights (scoring across six distinct attributes) allows for nuanced character similarity matching and dynamic runner-up calculations entirely on the client side.',
      'Securing third-party credentials on an Express proxy service with in-memory OAuth token caching prevents sensitive credential leaks and minimizes external API rate-limiting.',
      'Designing media-heavy interfaces requires careful attention to browser autoplay policies, providing clear fallback controls when audible autoplay is blocked by the browser.',
    ],
    tags: [
      'React',
      'TypeScript',
      'Vite',
      'Express',
      'Tailwind CSS',
      'GSAP',
      'Spotify Web API',
      'Node.js',
      'REST API',
      'Vitest',
    ],
    link: 'https://leonida-gta.vercel.app/',
    sourceCode: 'https://github.com/Ogbeide456/LEONIDA---GTA',
  },
  {
    slug: 'budgetizerr',
    title: 'Budgetizerr',
    description:
      'A monthly budgeting app for tracking income, expenses, category limits, and spending pace, with a built-in money coach.',
    image: '/budgetizerr-cover.png',
    summary:
      'Budgetizerr keeps one month of money in a single dashboard. It tracks income sources and expenses, shows what remains to spend, and compares category spending with set limits. Monthly spending charts and a day-by-day and week-by-week plan help users see how their remaining balance can last through the month.',
    problem:
      'It is difficult to make day-to-day spending decisions when income, purchases, and category budgets are scattered. Budgetizerr brings those numbers together so people can see what has come in, what has gone out, and what is left for the rest of the month.',
    built:
      'I created a monthly budgeting experience with a month selector, income entries with optional notes, and expense entries with categories, dates, notes, and optional receipt photos. Users can set category limits, show or hide categories, review category totals and spending pace, and see suggested daily and weekly amounts for the rest of the month. A separate money-coach experience offers practical budgeting guidance through chat, suggested questions, voice input, and read-aloud answers.',
    lessons: [
      'Showing income and spending together makes a running monthly balance easier to understand and act on.',
      'Category limits, spending charts, and remaining-month estimates give users different ways to spot where their money is going.',
      'Budgeting guidance should be practical and clearly positioned as general information rather than licensed financial advice.',
    ],
    tags: [
      'HTML',
      'CSS',
      'JavaScript',
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
    ],
    link: 'https://budgetizerr.trypallo.com/',
  },
  {
    slug: 'budgetwise-ai',
    title: 'BudgetWise AI',
    description:
      'A deterministic persona-based budget planner, expense tracker, and AI financial advisor built with Next.js App Router and PostgreSQL.',
    image: '/budgetwise-ai.png',
    summary:
      'BudgetWise AI is an intelligent financial planning and expense-tracking platform. It automatically generates personalized, persona-tailored budgets (student, 9-to-5 worker, freelancer, custom) whose category allocations sum exactly to total income using the largest-remainder method. It features a four-step onboarding wizard, full transaction tracking with planned vs. actual analytics, safe-to-spend estimations, and an AI financial advisor with structured business planning capabilities.',
    problem:
      'Managing personal finances across varied income structures often results in rounding errors, unbalanced budget distributions, and a lack of actionable daily spending guidance. Users need deterministic budget allocations that guarantee exact sum parity, alongside intuitive spending velocity metrics and reliable, tool-driven AI financial advisory without risky arithmetic hallucinations.',
    built:
      'I engineered a full-stack Next.js App Router application with React 19, styled with Tailwind CSS and Radix UI primitives. The backend utilizes Drizzle ORM paired with Neon Serverless Postgres for schema-validated data access, Clerk for multi-tenant authentication and webhook sync, and TanStack React Query for state management. I developed a pure, zero-float deterministic budgeting engine operating strictly in integer minor units with largest-remainder rounding, interactive Recharts visualizations for category breakdown and spending velocity, and integrated Vercel AI SDK with structured Zod tool definitions.',
    lessons: [
      'Representing monetary amounts exclusively as minor integer units avoids floating-point inaccuracies and ensures zero-discrepancy budget reconciliation.',
      'Using the largest-remainder algorithm guarantees that proportional category allocations sum perfectly to total income without rounding loss.',
      'Separating AI LLM generation from numeric computation by using deterministic server tools prevents arithmetic hallucinations and ensures reliable financial insights.',
      'Multi-tenant database queries strictly scoped by verified authentication identities prevent cross-user resource leakage and maintain data isolation.',
    ],
    tags: [
      'Next.js',
      'React',
      'JavaScript',
      'Tailwind CSS',
      'Drizzle ORM',
      'PostgreSQL',
      'Clerk',
      'Zod',
      'TanStack Query',
      'Recharts',
      'Vercel AI SDK',
      'Vitest',
    ],
    link: 'http://localhost:3000',
    sourceCode: 'https://github.com/Ogbeide456/BUDGET-PLANNER',
  },
];
