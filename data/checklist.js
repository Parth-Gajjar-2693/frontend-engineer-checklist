const checklistData = [
  //  checklist - 1
  {
    category: "Project Foundation",
    items: [
      {
        title: "Requirements understood",
        description:
          "Understand business goals, user flow, acceptance criteria, edge cases, and expected outcomes.",
      },
      {
        title: "Technical design discussed",
        description:
          "Review implementation approach with team before development starts.",
      },
      {
        title: "Project architecture understood",
        description:
          "Understand overall frontend architecture, data flow, routing, authentication, and integrations.",
      },
      {
        title: "Folder structure finalized",
        description: "Follow feature-based structure for scalability.",
      },
      {
        title: "Naming conventions defined",
        description:
          "Establish standards for files, components, hooks, constants, and APIs.",
      },

      {
        title: "Coding standards documented",
        description:
          "ESLint, Prettier, TypeScript rules, and team coding guidelines.",
      },

      {
        title: "Environment strategy planned",
        description:
          "Development, staging, production, and environment variables setup.",
      },

      {
        title: "README created",
        description: "Project overview, setup steps, and useful commands.",
      },

      {
        title: "Project setup guide created",
        description: "New developers should be able to run the project easily.",
      },

      {
        title: "Dependencies reviewed",
        description:
          "Understand major libraries, versions, and reasons for their usage.",
      },

      {
        title: "UI design reviewed",
        description:
          "Review Figma, design system, responsive behavior, and edge cases.",
      },

      {
        title: "API contracts reviewed",
        description:
          "Understand request/response structures before integration.",
      },

      {
        title: "Role & permission matrix reviewed",
        description: "Understand user roles and feature access restrictions.",
      },

      {
        title: "Reusable component strategy defined",
        description: "Identify reusable UI components before implementation.",
      },

      {
        title: "State management strategy decided",
        description: "Decide what belongs in local state, context, or Redux.",
      },
      {
        title: "Error handling strategy defined",
        description:
          "Standardize API errors, validation errors, and fallback screens.",
      },

      {
        title: "Loading state strategy defined",
        description: "Standardize skeletons, loaders, and progress indicators.",
      },

      {
        title: "Responsive strategy reviewed",
        description: "Define supported screen sizes and responsive behavior.",
      },
    ],
  },
  //  checklist - 2
  {
    category: "Git & Version Control",
    items: [
      {
        title: "Git basics understood",
        description:
          "Clone, commit, push, pull, fetch, merge, rebase and resolve conflicts.",
      },

      {
        title: "Repository structure understood",
        description:
          "Understand main branches, release branches and deployment flow.",
      },

      {
        title: "Branch naming convention",
        description:
          "Follow team standards for feature, bugfix, hotfix and release branches.",
      },

      {
        title: "Feature branch workflow",
        description: "Develop features in isolated branches before merging.",
      },

      {
        title: "Pull Request process",
        description:
          "Create PRs with proper descriptions, screenshots and testing notes.",
      },

      {
        title: "Code review process",
        description:
          "Review code quality, readability, performance and edge cases.",
      },

      {
        title: "Conventional commits",
        description:
          "Use consistent commit messages such as feat, fix, refactor and chore.",
      },

      {
        title: "Meaningful commit messages",
        description:
          "Write commits that clearly explain the purpose of changes.",
      },

      {
        title: "Protected branches",
        description: "Prevent direct pushes to important branches.",
      },

      {
        title: "Git hooks",
        description:
          "Use Husky and lint-staged to automate checks before commits.",
      },

      {
        title: "Rollback strategy",
        description: "Know how to safely revert problematic changes.",
      },
    ],
  },
  //  checklist - 3
  {
    category: "React Core Concepts",
    items: [
      {
        title: "JSX",
        description:
          "Understand JSX syntax, expressions, fragments and rendering logic.",
      },

      {
        title: "Functional Components",
        description: "Build reusable UI using functional components.",
      },

      {
        title: "Props",
        description:
          "Pass data and callbacks between parent and child components.",
      },

      {
        title: "Component Composition",
        description:
          "Compose multiple reusable components to build larger features.",
      },
      {
        title: "Event Handling",
        description:
          "Handle user interactions such as clicks, form changes and keyboard events.",
      },
      {
        title: "Context API",
        description: "Share state across components without prop drilling.",
      },
      {
        title: "React.memo",
        description: "Prevent unnecessary component re-renders.",
      },

      {
        title: "Component Lifecycle Understanding",
        description:
          "Understand mount, update, unmount and effect lifecycle behavior.",
      },
    ],
  },
  //  checklist - 4
  {
    category: "React Advanced Patterns",
    items: [
      {
        title: "Custom Hooks Design",
        description:
          "Create reusable and maintainable hooks for business logic.",
      },

      {
        title: "Children Composition",
        description:
          "Create reusable layouts and wrapper components using children.",
      },

      {
        title: "Portal Usage",
        description:
          "Render content outside the DOM hierarchy for modals and overlays.",
      },

      {
        title: "Error Boundaries",
        description:
          "Gracefully handle component failures and unexpected errors.",
      },

      {
        title: "Lazy Loading",
        description: "Load components only when needed.",
      },

      {
        title: "Code Splitting",
        description: "Reduce bundle size by splitting application code.",
      },

      {
        title: "Suspense",
        description: "Handle asynchronous component loading and fallback UI.",
      },

      {
        title: "Reusable Component Architecture",
        description: "Design scalable and configurable component systems.",
      },
    ],
  },
  //  checklist - 5
  {
    category: "API Integration & Data Fetching",
    items: [
      {
        title: "API Contract Understanding",
        description:
          "Understand request payloads, responses, status codes and error structures.",
      },

      {
        title: "Fetch API",
        description: "Understand native browser APIs for making HTTP requests.",
      },

      {
        title: "Axios Setup",
        description: "Configure a reusable API client for the application.",
      },

      {
        title: "API Service Layer",
        description: "Separate API logic from components using service files.",
      },

      {
        title: "Request Interceptors",
        description:
          "Inject tokens, headers and common request transformations.",
      },

      {
        title: "Response Interceptors",
        description: "Handle global response transformations and errors.",
      },

      {
        title: "Authentication Headers",
        description: "Send and manage authorization tokens securely.",
      },

      {
        title: "Token Management",
        description: "Store, retrieve and invalidate access tokens safely.",
      },

      {
        title: "Refresh Token Flow",
        description: "Automatically refresh expired access tokens.",
      },

      {
        title: "Global Error Handling",
        description: "Handle API failures consistently across the application.",
      },
      {
        title: "API Retry Logic",
        description: "Retry failed requests when appropriate.",
      },
      {
        title: "API Caching",
        description: "Reduce unnecessary requests and improve performance.",
      },
    ],
  },
  //  checklist - 6
  {
    category: "UI States",
    items: [
      {
        title: "Loading States",
        description:
          "Provide visual feedback while data is being fetched or processed to prevent user confusion.",
      },
      {
        title: "Skeleton Screens",
        description:
          "Display placeholder layouts that mimic content structure while data is loading.",
      },
      {
        title: "Error States",
        description:
          "Show meaningful messages and recovery actions when operations fail.",
      },
      {
        title: "Success States",
        description:
          "Provide confirmation after successful actions such as form submissions, updates or deletions.",
      },
      {
        title: "Offline States",
        description:
          "Handle network connectivity issues gracefully and inform users when functionality is limited.",
      },
      {
        title: "Unauthorized States",
        description:
          "Handle authentication failures and expired sessions with proper user guidance.",
      },
      {
        title: "Maintenance States",
        description:
          "Inform users when systems or services are temporarily unavailable.",
      },
    ],
  },
  //  checklist - 7
  {
    category: "State Management",
    items: [
      {
        title: "Choose Appropriate State Solution",
        description:
          "Evaluate whether useState, Context, Redux, Zustand or React Query is the correct solution before introducing state.",
      },
    ],
  },
  //  checklist - 8
  {
    category: "Forms",
    items: [
      {
        title: "Form Architecture",
        description: "Design reusable and maintainable form structures.",
      },

      {
        title: "Formik",
        description:
          "Manage form state, validation and submissions using Formik.",
      },

      {
        title: "React Hook Form",
        description: "Build performant forms with minimal re-renders.",
      },

      {
        title: "Validation Strategy",
        description:
          "Define client-side and server-side validation requirements.",
      },

      {
        title: "Yup Validation",
        description: "Create reusable validation schemas using Yup.",
      },
      {
        title: "Multi Step Forms",
        description: "Break complex forms into manageable steps.",
      },
      {
        title: "API Error Mapping",
        description:
          "Display backend validation errors at the correct form fields.",
      },

      {
        title: "Loading & Submit States",
        description: "Provide clear feedback during form submission.",
      },

      {
        title: "Reset Strategy",
        description: "Handle form reset and post-submit state consistently.",
      },

      {
        title: "Draft Saving",
        description: "Persist partially completed forms to avoid data loss.",
      },

      {
        title: "Unsaved Changes Protection",
        description: "Warn users before leaving pages with unsaved changes.",
      },
      {
        title: "File Validation",
        description: "Validate file size, type and upload restrictions.",
      },
      {
        title: "Prefill Data Strategy",
        description:
          "Populate forms from APIs while handling edit and create modes.",
      },

      {
        title: "Dependent Dropdowns",
        description: "Load options dynamically based on previous selections.",
      },

      {
        title: "Auto Save Forms",
        description:
          "Automatically save progress at intervals or field changes.",
      },
      {
        title: "Edit vs Create Mode Handling",
        description:
          "Design forms to support both creating new records and editing existing records.",
      },
    ],
  },
  //  checklist - 9
  {
    category: "Authentication & Security",
    items: [
      {
        title: "Authentication Flow Understanding",
        description:
          "Understand login, logout, registration, password reset and session lifecycle.",
      },

      {
        title: "JWT Authentication",
        description:
          "Understand access tokens, token validation and authentication workflows.",
      },

      {
        title: "Refresh Token Flow",
        description:
          "Handle expired access tokens without interrupting the user experience.",
      },

      {
        title: "Session Management",
        description:
          "Manage user sessions, token expiration and automatic logout.",
      },

      {
        title: "Protected Routes",
        description: "Restrict access to authenticated users only.",
      },

      {
        title: "Role Based Access Control (RBAC)",
        description:
          "Control access based on user roles such as Admin, Manager and User.",
      },

      {
        title: "Permission Based UI",
        description:
          "Show or hide UI elements based on permissions rather than roles alone.",
      },

      {
        title: "Authentication Guards",
        description:
          "Prevent unauthorized access to routes, pages and features.",
      },
      {
        title: "Secure Token Storage",
        description:
          "Understand localStorage, sessionStorage and cookie-based authentication tradeoffs.",
      },
      {
        title: "Input Validation",
        description:
          "Validate user input before sending requests to the backend.",
      },
    ],
  },
  //  checklist - 10
  {
    category: "UI Components",
    items: [
      {
        title: "Component Reusability",
        description:
          "Build configurable and reusable components instead of feature-specific implementations.",
      },
      {
        title: "Loading Components",
        description: "Build loaders, spinners and skeleton components.",
      },

      {
        title: "Empty State Components",
        description: "Provide meaningful feedback when no data is available.",
      },
      {
        title: "Toast / Notification Components",
        description: "Provide consistent user feedback across the application.",
      },
      {
        title: "Reusable Tables",
        description: "Display structured data consistently.",
      },

      {
        title: "Data Grid Components",
        description: "Support sorting, filtering, pagination and row actions.",
      },

      {
        title: "Server Side Pagination",
        description: "Handle large datasets efficiently.",
      },

      {
        title: "Infinite Scroll",
        description: "Load additional data as users scroll.",
      },

      {
        title: "Virtualized Lists",
        description: "Render large datasets with high performance.",
      },
    ],
  },
  //  checklist - 11
  {
    category: "Design Systems",
    items: [
      {
        title: "Design Tokens",
        description:
          "Centralize colors, spacing, typography, shadows and border radius values.",
      },

      {
        title: "Color System",
        description:
          "Define primary, secondary, success, warning, error and neutral color palettes.",
      },

      {
        title: "Typography System",
        description:
          "Standardize font sizes, weights, line heights and text hierarchy.",
      },

      {
        title: "Spacing System",
        description:
          "Create a consistent spacing scale for layouts and components.",
      },

      {
        title: "Sizing System",
        description:
          "Define standard widths, heights and responsive sizing rules.",
      },

      {
        title: "Icon System",
        description: "Standardize icon usage, sizing and accessibility.",
      },
      {
        title: "Theme Support",
        description: "Support light mode, dark mode and custom themes.",
      },

      {
        title: "Responsive Design Standards",
        description:
          "Define breakpoints and responsive behavior across devices.",
      },

      {
        title: "Design System Documentation",
        description:
          "Document component usage, props, examples and design guidelines.",
      },

      {
        title: "Storybook Integration",
        description: "Build, document and test components in isolation.",
      },

      {
        title: "Design-to-Code Consistency",
        description: "Ensure implementation matches approved Figma designs.",
      },
    ],
  },
  //  checklist - 12
  {
    category: "Performance Optimization",
    items: [
      {
        title: "Code Splitting",
        description:
          "Split application code into smaller chunks for faster loading.",
      },

      {
        title: "Lazy Loading",
        description: "Load components, routes and resources only when needed.",
      },

      {
        title: "Image Optimization",
        description:
          "Optimize image formats, dimensions and loading strategies.",
      },

      {
        title: "Bundle Analysis",
        description: "Identify large dependencies and optimize bundle size.",
      },

      {
        title: "Tree Shaking",
        description: "Remove unused code from production bundles.",
      },

      {
        title: "Virtualized Lists",
        description: "Render large datasets efficiently using virtualization.",
      },

      {
        title: "Infinite Scroll Optimization",
        description: "Efficiently load and render large scrolling datasets.",
      },

      {
        title: "Debounce & Throttle",
        description: "Control execution frequency of expensive operations.",
      },

      {
        title: "Lighthouse Audits",
        description:
          "Measure and improve frontend performance using Lighthouse.",
      },
    ],
  },
  //  checklist - 13
  {
    category: "Testing",
    items: [
      {
        title: "Testing Strategy",
        description:
          "Define what should be tested, when it should be tested and the appropriate testing level.",
      },

      {
        title: "Unit Testing",
        description:
          "Test individual functions, utilities, hooks and isolated business logic.",
      },

      {
        title: "Component Testing",
        description:
          "Verify component rendering, interactions and expected behavior.",
      },

      {
        title: "End-to-End (E2E) Testing",
        description: "Validate complete user journeys from start to finish.",
      },

      {
        title: "Critical Flow Testing",
        description:
          "Test the most important business workflows before releases.",
      },

      {
        title: "Regression Testing",
        description: "Ensure new changes do not break existing functionality.",
      },

      {
        title: "Accessibility Testing",
        description: "Verify keyboard navigation.",
      },
    ],
  },

  //  checklist - 14
  {
    category: "Documentation",
    items: [
      {
        title: "README",
        description:
          "Provide project overview, setup instructions, scripts and key information.",
      },

      {
        title: "Project Setup Documentation",
        description:
          "Document installation, environment configuration and local development setup.",
      },

      {
        title: "Environment Documentation",
        description:
          "Document required environment variables and their purpose.",
      },

      {
        title: "Folder Structure Documentation",
        description: "Explain application structure and feature organization.",
      },
      {
        title: "API Documentation",
        description:
          "Document API endpoints, payloads, responses and error handling.",
      },
      {
        title: "Authentication Flow Documentation",
        description:
          "Document login, logout, refresh token and authorization workflows.",
      },

      {
        title: "Component Documentation",
        description:
          "Explain reusable components, props, usage examples and limitations.",
      },
      {
        title: "Coding Standards Documentation",
        description:
          "Define conventions for naming, structure and development practices.",
      },

      {
        title: "Release Notes",
        description: "Track new features, fixes and breaking changes.",
      },

    ],
  },
];
