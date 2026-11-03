# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/f7f5b037-edfc-4997-a1f8-543269e051f3

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/f7f5b037-edfc-4997-a1f8-543269e051f3) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/f7f5b037-edfc-4997-a1f8-543269e051f3) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

## Deploying to cPanel

This project includes a React frontend and a PHP backend for the admin gallery. To deploy to a cPanel hosting environment, follow these steps:

### 1. Build the React App

First, you need to create a production build of the React application. This compiles all the necessary static files into a `dist` folder.

```sh
npm run build
```

### 2. Prepare Files for Upload

After the build is complete, you will need to upload the following files and folders to your server:

- **The `dist` folder:** Contains the compiled React app.
- **The `admin` folder:** Contains all the PHP scripts for the gallery and authentication.
- **The `.htaccess` file:** Located in the root of the `GBI website` directory, this file is crucial for enabling client-side routing.

### 3. Upload to cPanel

1.  Log in to your cPanel account and open the **File Manager**.
2.  Navigate to the `public_html` directory.
3.  Upload the contents of the `GBI website` folder (the `dist` and `admin` folders, and the `.htaccess` file) into `public_html`.

**Note:** Ensure you upload the *contents* of the `GBI website` folder, not the folder itself.

### 4. Set Folder Permissions

The PHP scripts need permission to upload files to the `uploads` directory.

1.  In the cPanel File Manager, go to `public_html/admin/`.
2.  Right-click on the `uploads` folder and select **"Change Permissions"**.
3.  Set the permissions to **755**.

### 5. Test Your Deployment

Your website should now be live. You can test the different parts of the site:

- **Homepage:** `yourdomain.com`
- **Gallery:** `yourdomain.com/gallery`
- **Admin Login:** `yourdomain.com/login`

You can log in with the credentials you've set in the `admin/.htpasswd` file to test the image upload and delete functionality.

## Deploying to a Free Server (Vercel)

Vercel offers a generous free tier for hosting frontend applications. Here’s how you can deploy the React frontend to Vercel.

**Note:** Vercel does not support PHP, so the `admin` backend cannot be deployed here. You will need a separate hosting service with PHP support for the admin panel.

### 1. Push Your Code to a Git Repository

Vercel deploys directly from a Git repository (GitHub, GitLab, or Bitbucket). If you haven't already, push your project to one of these providers.

### 2. Sign Up for Vercel

1.  Go to [vercel.com](https://vercel.com) and sign up using your Git provider account.
2.  Authorize Vercel to access your repositories.

### 3. Import and Deploy Your Project

1.  From your Vercel dashboard, click **"Add New..."** and select **"Project"**.
2.  Import the Git repository for this project.
3.  Vercel will automatically detect that you're using Vite and configure the build settings. The default settings should work correctly:
    - **Framework Preset:** Vite
    - **Build Command:** `npm run build`
    - **Output Directory:** `dist`
4.  Click **"Deploy"**. Vercel will build and deploy your site, giving you a unique URL.

## Connecting Your Custom Domain

After deploying, you can connect a custom domain you own. The process is similar across most hosting providers like Vercel or Netlify.

### 1. Add Your Domain in Vercel

1.  Open your project in the Vercel dashboard.
2.  Go to the **"Settings"** tab and select **"Domains"**.
3.  Enter your custom domain (e.g., `yourdomain.com`) and click **"Add"**.

### 2. Configure Your DNS Records

Vercel will provide you with DNS records (usually an **A record** or a **CNAME record**) that you need to add to your domain registrar's settings.

1.  Log in to your domain registrar (e.g., GoDaddy, Namecheap, Google Domains).
2.  Find the DNS management or nameserver settings for your domain.
3.  Add the new DNS record provided by Vercel.
    - If adding an **A record**, you'll point your domain to a specific IP address.
    - If adding a **CNAME record**, you'll point a subdomain (like `www`) to the Vercel URL.

It may take a few hours for the DNS changes to propagate. Once complete, your website will be accessible via your custom domain with free SSL provided by Vercel.
