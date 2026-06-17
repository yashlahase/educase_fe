# PopX - Mobile Web Application Mockup

A pixel-perfect, responsive React.js web application built with **Vite** and styled using **Vanilla CSS**, based on the Adobe XD design specifications. The application features a centered mobile device container mockup on desktop viewports and transitions to a native full-screen mobile app layout on smaller screens.

## Features

- **React Router Navigation**: Seamless client-side routing between Welcome, Login, Signup, and Profile pages.
- **Dynamic Profile Context**: Active state/context management so that registering or logging in dynamically updates the settings/profile screen with user credentials. Defaults to the mockup values (`Marry Doe`, `Marry@Gmail.com`) if accessed directly.
- **Floating Labels (Border Inset)**: Outline text fields with labels placed directly on the border line using a masking layout.
- **Micro-Animations**:
  - The Login button transitions dynamically from disabled (light gray) to active (vibrant purple) only when fields are filled.
  - Interactive Custom Radio buttons for agency selection.
  - Custom camera overlay picture badge on hover.
- **Responsive Layout**: Auto-centers in an iPhone mockup card with soft shadows on desktop, and behaves as a full-screen mobile page on mobile devices.

---

## Folder Structure

The project follows a clean, standardized folder hierarchy:

```
src/
├── assets/
│   └── avatar.png          # High-resolution generated avatar asset
├── components/
│   ├── Button.jsx          # Reusable button component (primary/secondary)
│   ├── FloatingLabelInput.jsx # Custom outline text field with border label
│   ├── RadioButton.jsx     # Custom styled radio button selection
│   └── MobileFrame.jsx     # Centered smartphone card container
├── pages/
│   ├── WelcomePage.jsx     # Home screen with action links
│   ├── LoginPage.jsx       # Login form with field verification
│   ├── SignupPage.jsx      # Multi-field registration form
│   └── ProfilePage.jsx     # Settings panel with user details
├── routes/
│   └── AppRoutes.jsx       # Route configuration mapping path components
├── styles/
│   ├── variables.css       # HSL/HEX design tokens, sizes, shadows
│   ├── global.css          # Viewport setups, resets, Google fonts
│   ├── components.css      # Reusable components CSS styling
│   └── pages.css           # Screen-specific layouts (Welcome, Profile, etc.)
├── App.jsx                 # Top-level state wrapper and framework layout
└── main.jsx                # React DOM render target
```

---

## Step-by-Step Instructions

### 1. Running Locally

Make sure you have [Node.js](https://nodejs.org/) installed.

1. Clone or navigate to the repository directory:
   ```bash
   cd /path/to/educase_fe
   ```
2. Install the project dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the displayed local address (usually `http://localhost:5173/`) in your browser.

### 2. Building for Production

To compile and optimize your project for production:

1. Run the build script:
   ```bash
   npm run build
   ```
2. The optimized static files will be generated in the `dist/` directory.
3. (Optional) You can preview the production build locally:
   ```bash
   npm run preview
   ```

### 3. Deploying to Vercel

You can deploy this project using either the Vercel CLI or via GitHub integration.

#### Option A: Vercel CLI
1. Install the Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Run the deployment command in the project root:
   ```bash
   vercel
   ```
3. Follow the prompts to log in and configure. Use default settings (Vite is auto-detected).
4. Run the production deploy:
   ```bash
   vercel --prod
   ```

#### Option B: Vercel Dashboard (Git Integration)
1. Push your code to a GitHub/GitLab repository.
2. Go to [vercel.com](https://vercel.com/) and import the repository.
3. Vercel will auto-detect Vite. Click **Deploy**.

---

### 4. Deploying to Netlify

#### Option A: Netlify CLI
1. Install Netlify CLI globally:
   ```bash
   npm install -g netlify-cli
   ```
2. Run the build command locally:
   ```bash
   npm run build
   ```
3. Deploy the build directory:
   ```bash
   netlify deploy --dir=dist
   ```
4. To deploy to production:
   ```bash
   netlify deploy --prod --dir=dist
   ```

#### Option B: Netlify Dashboard (Git Integration)
1. Push your code to a GitHub repository.
2. Log into [netlify.com](https://www.netlify.com/) and click **Add new site** -> **Import an existing project**.
3. Select your repository.
4. Set **Build command** to `npm run build` and **Publish directory** to `dist`.
5. Click **Deploy site**.

> [!NOTE]
> **Vite Routing Configuration for Netlify & Vercel**
> To support client-side routing on hard refreshes (React Router), make sure to include redirect configurations:
> - **Netlify**: Create a `_redirects` file in the `public/` directory containing `/* /index.html 200`.
> - **Vercel**: In the root, add a `vercel.json` file containing:
>   ```json
>   {
>     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
>   }
>   ```
